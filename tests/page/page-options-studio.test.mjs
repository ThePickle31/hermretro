import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const FIRST_RUN = 'plugin.hermretro.first_run'
const SETTING = 'plugin.hermretro.plugin_setting'
const SETTINGS = { auto_update: true, hardware_enabled: false, live_player: true, image_generation: true }
const STUDIO = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }

const IMAGES = [
  { id: 'fal', label: 'FAL', status: 'ready', keys: ['FAL_KEY'] },
  { id: 'openai', label: 'OpenAI', status: 'needs_key', keys: ['OPENAI_API_KEY'] },
  { id: 'xai', label: 'xAI', status: 'needs_sign_in', keys: [] }
]
const PROVIDERS = [
  { provider: 'anthropic', label: 'Anthropic', sources: [{ id: 'a1', kind: 'shared_oauth', profile: 'default', models: ['claude-opus'] }] },
  { provider: 'openrouter', label: 'OpenRouter', sources: [{ id: 'o1', kind: 'sign_in', profile: 'default', models: ['auto'] }] }
]
const PLAN = {
  ok: true,
  parts: { games: { bytes: 1e6, count: 2 }, history: { bytes: 1e6 }, chats: { count: 1 }, profile: { ours: true }, settings: {}, toolchain: { bytes: 1e9, custom: false }, logs: { bytes: 1e6 } }
}

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

  let first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  let images = IMAGES
  const sent = []
  const parts = []
  scenario.byMethod[FIRST_RUN] = (params = {}) => {
    if (params.action) sent.push(params)
    switch (params.action) {
      case 'image_options': return { ok: true, selected: { provider: 'fal', model: 'klein' }, providers: images }
      case 'image_models': return { ok: true, default: 'klein', models: [{ id: 'klein', label: 'Default', price: '' }, { id: 'pro', label: 'Pro', price: '' }] }
      case 'image_key':
        images = IMAGES.map(row => (row.id === 'openai' ? { ...row, status: 'ready' } : row))
        return { ok: true, providers: images }
      case 'discover_providers': return { ok: true, model_revision: 'r1', providers: PROVIDERS }
      case 'retry_install':
        first = { ...first, state: 'ready' }
        return first
      default: return first
    }
  }
  scenario.byMethod['plugin.hermretro.remove_tools'] = { ok: true, removed_bytes: 5e6 }
  scenario.requestProfileHook = (route, method, params) => {
    if (method === 'plugin.hermretro.status') return { ok: true, plugin: { version: '9.9.9', installed_in: null }, profile: { is_studio: true } }
    if (method === 'plugin.hermretro.reset_plan') return PLAN
    if (method === 'plugin.hermretro.reset') { parts.push(params.part); return { ok: true, removed_bytes: 1e6 } }
    if (method === 'session.active_list') return { sessions: [] }
    throw new Error(`unexpected ${method}`)
  }
  await render()
  first = { ...first, state: 'repair' }

  const doc = dom.window.document
  const box = () => doc.querySelector('.cs-opt-box')
  const title = () => box().querySelector('h2').textContent
  const rowNodes = () => [...doc.querySelectorAll('.cs-opt-row')]
  const rows = () => rowNodes().map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').replace(/\s+/g, ' ')}`.trim())
  const row = label => rowNodes().find(node => node.querySelector('b').textContent === label)
  const tone = label => row(label).querySelector('span').className.replace('cs-opt-', '')
  const sentActions = () => sent.map(params => params.action)
  const dialog = () => doc.querySelector('.cs-opt-dlg [role=dialog]')
  const press = async (name, target = box()) => {
    await act(async () => { target.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }
  const point = async label => {
    await act(async () => { row(label).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    box().focus()
  }
  const open = async label => {
    await act(async () => { row(label).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    await settle(40)
  }
  const enter = async label => {
    await point(label)
    await press('Enter')
    await settle(40)
  }
  const studioTab = async () => {
    await click('Studio', doc.querySelector('.cs-opt-tabs'))
    await settle(40)
  }

  await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await studioTab()
  check('the Studio tab comes after Look and before Labs', () => {
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-tabs button')].map(node => node.textContent).slice(-2), ['Studio', 'Labs'])
  })
  check('it lists the studio rows, with the game tools needing a repair in the warning colour', () => {
    assert.deepEqual(rows(), [
      'Auto update: On', 'Version: 9.9.9', 'Model providers:', 'Image generation: FAL', 'Game tools: Repair', 'Remove downloaded tools:', 'Factory reset:'
    ])
    assert.equal(tone('Game tools'), 'warn')
    assert.equal(tone('Factory reset'), 'danger')
    assert.ok(!row('Studio profile'), 'no Studio profile row')
  })

  scenario.byMethod[SETTING] = { ok: true, settings: { ...SETTINGS, auto_update: false } }
  await point('Auto update')
  await press('ArrowRight')
  check('Auto update writes auto_update', () => {
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'auto_update', value: false })
    assert.equal(rows()[0], 'Auto update: Off')
  })

  await enter('Game tools')
  check('Enter on Game tools runs the repair, and the tools read again are Ready in the good colour', () => {
    assert.equal(sentActions().at(-1), 'retry_install')
    assert.equal(rows()[4], 'Game tools: Ready')
    assert.equal(tone('Game tools'), 'good')
  })

  await enter('Game tools')
  check('once ready, Enter checks them again', () => assert.equal(sentActions().at(-1), 'verify'))

  first = { ...first, state: 'repair_profile' }
  await click('Labs', doc.querySelector('.cs-opt-tabs'))
  await studioTab()
  check('the Studio profile row shows only when the profile needs repair', () => {
    assert.equal(rows()[5], 'Studio profile: Repair')
    assert.equal(tone('Studio profile'), 'warn')
  })
  await enter('Studio profile')
  check('Enter on it runs the profile repair', () => assert.equal(sentActions().at(-1), 'repair_profile'))
  first = { ...first, state: 'ready' }
  await click('Labs', doc.querySelector('.cs-opt-tabs'))
  await studioTab()
  check('a repaired profile drops the row', () => assert.ok(!row('Studio profile'), 'no Studio profile row'))

  await enter('Remove downloaded tools')
  check('Remove downloaded tools asks first', () => {
    assert.match(dialog().textContent, /Delete the downloaded tools\?/)
    assert.ok(!scenario.calls.some(call => call[1] === 'plugin.hermretro.remove_tools'))
  })
  await press('Escape', dialog().querySelector('button'))
  check('Escape in the question cancels it and keeps the menu on Studio', () => {
    assert.ok(!dialog(), 'no dialog')
    assert.equal(title(), 'Options')
  })
  await enter('Remove downloaded tools')
  await click('Remove', dialog())
  await settle(40)
  check('Remove runs the existing removal', () => {
    assert.ok(scenario.calls.some(call => call[1] === 'plugin.hermretro.remove_tools'))
    assert.equal(scenario.notices.at(-1).kind, 'success')
    assert.ok(!dialog(), 'no dialog')
  })

  await open('Model providers')
  check('Model providers opens its screen, asks to manage providers and lists them with their sign-in', () => {
    assert.equal(title(), 'Options › Providers')
    assert.ok(sentActions().includes('manage_providers'))
    assert.deepEqual(rows(), ['Anthropic: Shared sign-in', 'OpenRouter: Browser sign-in', 'Import providers:'])
    assert.match(box().querySelector('.cs-opt-foot').textContent, /Add or remove/)
  })
  await press('Enter')
  check('Enter adds a provider and Import counts it', () => {
    assert.deepEqual(rows(), ['Anthropic: Added · Shared sign-in', 'OpenRouter: Browser sign-in', 'Default model: Choose a model', 'Import 1 provider:'])
    assert.equal(tone('Anthropic'), 'good')
  })
  await enter('Import 1 provider')
  check('Import runs the existing import with the added source, and goes back', () => {
    const imported = sent.find(params => params.action === 'import_providers')
    assert.deepEqual(imported.sources, ['a1'])
    assert.equal(title(), 'Options')
    assert.ok(!sentActions().includes('skip_providers'))
  })
  await open('Model providers')
  await press('Escape')
  check('leaving without an import skips, as Skip for now does', () => {
    assert.equal(title(), 'Options')
    assert.ok(sentActions().slice(sentActions().lastIndexOf('manage_providers')).includes('skip_providers'))
  })

  await open('Image generation')
  check('Image generation lists the provider in use, its model and the others', () => {
    assert.equal(title(), 'Options › Images')
    assert.deepEqual(rows(), ['FAL: ✓ Ready', 'Model: Default', 'OpenAI: Add key', 'xAI: Sign in'])
  })
  await point('Model')
  await press('ArrowRight')
  check('changing the model saves it', () => {
    const { provider, model } = sent.at(-1)
    assert.deepEqual({ action: sentActions().at(-1), provider, model }, { action: 'image_select', provider: 'fal', model: 'pro' })
    assert.equal(rows()[1], 'Model: Pro')
  })
  await enter('xAI')
  check('Sign in opens Hermes accounts', () => assert.equal(scenario.navigations.at(-1), '/settings?tab=providers'))
  await enter('OpenAI')
  const key = () => dialog().querySelector('input[type=password]')
  check('Add key opens the existing key form', () => {
    assert.equal(key().getAttribute('aria-label'), 'OPENAI_API_KEY')
  })
  await typeInto(key(), 'sk-test')
  await act(async () => { key().form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) })
  await settle(60)
  check('the key goes through the existing image_key call and the provider is then used', () => {
    const saved = sent.find(params => params.action === 'image_key')
    assert.deepEqual({ provider: saved.provider, name: saved.name, value: saved.value }, { provider: 'openai', name: 'OPENAI_API_KEY', value: 'sk-test' })
    const { provider, model } = sent.findLast(params => params.action === 'image_select')
    assert.deepEqual({ provider, model }, { provider: 'openai', model: 'klein' })
    assert.ok(!dialog(), 'no dialog')
  })
  await press('Escape')

  scenario.routes = [STUDIO]
  await open('Factory reset')
  await settle(60)
  check('Factory reset lists each part with its default', () => {
    assert.equal(title(), 'Options › Reset')
    assert.deepEqual(rows(), [
      'Games: Keep', 'Build history: Delete', 'Studio chats: Delete', 'Studio profile: Keep', 'Plugin settings: Delete',
      'Toolchain & engine: Delete', 'Logs & captures: Delete', 'Delete everything:', 'Reset:'
    ])
    assert.ok(!row('Studio profile').querySelector('button'), 'a locked part has no arrows')
  })
  await point('Games')
  await press('ArrowRight')
  check('the arrows change a part', () => assert.equal(rows()[0], 'Games: Delete'))
  await point('Games')
  await press('ArrowRight')
  await enter('Delete everything')
  check('Delete everything sets every part it may to Delete', () => {
    assert.deepEqual(rows().slice(0, 7), [
      'Games: Delete', 'Build history: Delete', 'Studio chats: Delete', 'Studio profile: Keep', 'Plugin settings: Delete',
      'Toolchain & engine: Delete', 'Logs & captures: Delete'
    ])
  })
  await enter('Reset')
  const typed = () => dialog().querySelector('input')
  const resetButton = () => [...dialog().querySelectorAll('button')].find(node => node.textContent === 'Reset')
  check('Reset asks to type reset first', () => {
    assert.equal(dialog().querySelector('h3').textContent, 'Type reset')
    assert.equal(resetButton().disabled, true)
  })
  await typeInto(typed(), 'rese')
  await act(async () => { typed().form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) })
  await settle()
  check('a part of the word resets nothing', () => {
    assert.equal(resetButton().disabled, true)
    assert.deepEqual(parts, [])
  })
  await press('Escape', typed())
  check('Escape goes back to the parts', () => {
    assert.ok(!dialog(), 'no dialog')
    assert.equal(title(), 'Options › Reset')
  })
  await enter('Reset')
  await typeInto(typed(), 'reset')
  check('the typed word allows Reset', () => assert.equal(resetButton().disabled, false))
  await click('Reset', dialog())
  await settle(120)
  check('Reset runs the existing reset with the parts chosen', () => {
    assert.deepEqual(parts, ['stop', 'history', 'logs', 'games', 'chats', 'settings', 'toolchain'])
    assert.match(doc.body.textContent, /hermretro is reset/)
  })
})
