import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { FIRST_RUN, IMAGES, later, PLAN, PROVIDERS, SETTINGS, STUDIO, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

  const first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  const sent = []
  const held = {}
  const decisions = {}
  let resetGate = null
  let signIn = 'ok'
  scenario.byMethod[FIRST_RUN] = async (params = {}) => {
    const here = scenario.connectionId ?? 'local'
    if (params.action) sent.push(here === 'local' ? params.action : `${here}:${params.action}`)
    if (held[params.action]) await held[params.action].promise
    if (params.action === 'manage_providers') decisions[here] = 'pending'
    if (params.action === 'skip_providers') decisions[here] = 'skipped'
    switch (params.action) {
      case undefined: return { ...first, provider_decision: decisions[here] ?? 'legacy' }
      case 'import_providers': throw Object.assign(new Error('Sign in first'), { code: 'SIGN_IN_REQUIRED', browser: true, source: 'o1' })
      case 'provider_sign_in':
        if (signIn !== 'ok') throw new Error(signIn)
        decisions[here] = 'done'
        return first
      case 'image_options': return { ok: true, selected: { provider: 'fal', model: 'klein' }, providers: IMAGES }
      case 'image_models': return { ok: true, default: 'klein', models: [{ id: 'klein', label: 'Default', price: '' }] }
      case 'discover_providers': return { ok: true, model_revision: 'r1', providers: PROVIDERS }
      default: return first
    }
  }
  scenario.byMethod['plugin.hermretro.remove_tools'] = { ok: true, removed_bytes: 5e6 }
  scenario.requestProfileHook = async (route, method) => {
    if (method === 'plugin.hermretro.status') return { ok: true, plugin: { version: '9.9.9', installed_in: null }, profile: { is_studio: true } }
    if (method === 'plugin.hermretro.reset_plan') return PLAN
    if (method === 'plugin.hermretro.reset') {
      await resetGate?.promise
      return { ok: true, removed_bytes: 1e6 }
    }
    if (method === 'session.active_list') return { sessions: [] }
    throw new Error(`unexpected ${method}`)
  }
  scenario.routes = [STUDIO]
  await render()

  const { doc, box, title, rows, dialog, press, point, open, enter, studioTab } = studioMenu({ act, dom, click, settle })
  const removals = () => scenario.calls.filter(call => call[1] === 'plugin.hermretro.remove_tools').length
  const buttons = () => [...dialog().querySelectorAll('button')]

  await studioTab()
  await enter('Remove downloaded tools')
  check('the menu behind an open dialog is inert', () => {
    assert.ok(dialog(), 'a dialog')
    assert.ok(box().querySelector('.cs-opt-main').hasAttribute('inert'))
    assert.ok(box().querySelector('.cs-opt-tabs').closest('[inert]'), 'the tabs are inert')
  })
  await press('Tab', buttons().at(-1))
  check('Tab from the last button goes round to the first', () => assert.ok(doc.activeElement === buttons()[0], 'focus on the first button'))
  await press('Tab', buttons()[0], { shiftKey: true })
  check('Shift+Tab from the first button goes round to the last', () => assert.ok(doc.activeElement === buttons().at(-1), 'focus on the last button'))
  await press('Escape', buttons()[0])
  check('closing the dialog wakes the menu', () => assert.ok(!box().querySelector('.cs-opt-main').hasAttribute('inert')))

  await open('Factory reset')
  await settle(60)
  await enter('Reset')
  await typeInto(dialog().querySelector('input'), 'reset')
  await act(async () => { box().querySelector('button[aria-label="Next Games"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('changing a part after typing reset clears the word', () => {
    assert.equal(rows()[0], 'Games: Delete')
    assert.equal(dialog().querySelector('input').value, '')
    assert.equal(buttons().find(node => node.textContent === 'Reset').disabled, true)
  })

  resetGate = later()
  await typeInto(dialog().querySelector('input'), 'reset')
  await click('Reset', dialog())
  await settle(40)
  await press('Escape')
  await press('Escape')
  check('closing the menu mid-reset keeps its progress up', () => {
    assert.ok(!box(), 'the menu is closed')
    assert.match(doc.body.textContent, /Resetting hermretro/)
  })
  resetGate.done()
  await settle(120)
  check('the reset ends in its result', () => assert.match(doc.body.textContent, /hermretro is reset/))
  await click('Close', doc.querySelector('.cs-rst-dlg'))
  await settle(40)

  held.manage_providers = later()
  await studioTab()
  await open('Model providers')
  await press('Escape')
  held.manage_providers.done()
  delete held.manage_providers
  await settle(60)
  check('leaving while the providers open skips once they have opened', () => {
    assert.deepEqual(sent.slice(sent.lastIndexOf('manage_providers')).filter(action => action.endsWith('_providers')), ['manage_providers', 'skip_providers'])
  })

  held.import_providers = later()
  await open('Model providers')
  await settle(40)
  await press('Enter')
  await enter('Import 1 provider')
  await press('Escape')
  await open('Image generation')
  held.import_providers.done()
  delete held.import_providers
  await settle(60)
  check('an import that ends after leaving keeps the screen open since then', () => assert.equal(title(), 'Options › Images'))
  await press('Escape')

  const providerCalls = since => sent.slice(since).filter(action => action.includes('provider') && !action.includes(':'))
  held.provider_sign_in = later()
  signIn = 'The browser sign-in failed'
  await open('Model providers')
  await settle(40)
  await press('Enter')
  await enter('Import 1 provider')
  await enter('Sign in')
  held.skip_providers = later()
  await press('Escape')
  await open('Model providers')
  await settle(60)
  check('the next visit waits for the last one to be skipped', () => {
    assert.deepEqual(providerCalls(sent.lastIndexOf('provider_sign_in')), ['provider_sign_in', 'skip_providers'])
  })
  held.skip_providers.done()
  delete held.skip_providers
  await settle(60)
  held.provider_sign_in.done()
  delete held.provider_sign_in
  await settle(60)
  check('leaving mid sign-in skips at once, and the next visit opens after that skip', () => {
    assert.deepEqual(providerCalls(sent.lastIndexOf('provider_sign_in')), ['provider_sign_in', 'skip_providers', 'manage_providers', 'discover_providers'])
  })
  check('the old sign-in ending late leaves the new visit open', () => {
    assert.equal(title(), 'Options › Providers')
    assert.ok(rows().some(text => text.startsWith('Anthropic')), 'the providers are listed')
    assert.equal(decisions.local, 'pending')
  })

  await act(async () => { scenario.connectionId = 'other' })
  await settle(60)
  await act(async () => { scenario.connectionId = null })
  await settle(60)
  const back = sent.length
  await studioTab()
  await settle(60)
  check('coming back to a studio left mid-visit skips its provider step once', () => {
    assert.deepEqual(providerCalls(back), ['skip_providers'])
    assert.equal(decisions.local, 'skipped')
  })

  await enter('Remove downloaded tools')
  const before = removals()
  await act(async () => {
    scenario.connectionId = 'other'
    scenario.connectionId = null
  })
  await settle(60)
  check('switching the connection away and back at once drops the question and removes nothing', () => {
    assert.ok(!dialog(), 'no dialog')
    assert.equal(removals(), before)
  })
})
