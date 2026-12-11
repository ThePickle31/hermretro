import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { FIRST_RUN, IMAGES, later, PROVIDERS, SETTINGS, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

  const first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  const backend = { visit: null, opened: 0, imports: [], restart: false, released: false }
  const reopened = { ok: false, code: 'PROVIDERS_REOPENED', error: 'Model providers were opened again. Refresh to continue.' }
  const held = {}
  const failing = new Set()
  const sent = []
  scenario.byMethod[FIRST_RUN] = async (params = {}) => {
    const here = scenario.connectionId ?? 'local'
    if (params.action) sent.push({ ...params, here })
    if (failing.delete(params.action)) return { ok: false, code: 'INVENTORY_UNAVAILABLE', error: 'Hermes could not read the provider list.' }
    const open = params.visit === backend.visit
    const commit = () => {
      backend.imports.push(params.visit)
      backend.visit = null
      return { ok: true, provider_decision: 'imported' }
    }
    switch (params.action) {
      case 'manage_providers':
        if (backend.released) return first
        backend.visit = `v${++backend.opened}`
        return { ...first, visit: backend.visit }
      case 'discover_providers': return open ? { ok: true, model_revision: 'r1', providers: PROVIDERS } : reopened
      case 'import_providers': {
        if (!open) return reopened
        if (params.sources.includes('o1')) return { ok: false, code: 'SIGN_IN_REQUIRED', browser: true, source: 'o1', error: 'Sign in to import this connection.' }
        const answer = commit()
        await held.import?.promise
        return answer
      }
      case 'provider_sign_in':
        if (!open) return reopened
        await held.signIn?.promise
        return params.visit === backend.visit ? commit() : reopened
      case 'skip_providers':
        if (!open) return reopened
        backend.visit = null
        return first
      case 'image_options': return { ok: true, selected: { provider: 'fal', model: 'klein' }, providers: IMAGES }
      case 'image_models': return { ok: true, default: 'klein', models: [{ id: 'klein', label: 'Default', price: '' }] }
      default: return first
    }
  }
  scenario.byMethod['plugin.hermretro.status'] = async () => {
    await held.status?.promise
    return { ok: true, restart_needed: backend.restart }
  }
  scenario.requestProfileHook = async (route, method) => {
    if (method === 'plugin.hermretro.status') return { ok: true, plugin: { version: '9.9.9', installed_in: null }, profile: { is_studio: true } }
    throw new Error(`unexpected ${method}`)
  }
  await render()

  const { box, title, row, rows, tone, press, point, open, enter, studioTab } = studioMenu({ act, dom, click, settle })
  const calls = action => sent.filter(params => params.action === action)
  const listed = ['Anthropic: Shared sign-in · default', 'OpenRouter: Browser sign-in · work', 'Import providers:']

  await studioTab()
  check('the Studio tab shows Model providers and opens no provider visit by itself', () => {
    assert.deepEqual(rows().slice(2, 4), ['Model providers:', 'Image generation: FAL'])
    assert.deepEqual([calls('manage_providers').length, calls('skip_providers').length], [0, 0])
  })

  await open('Model providers')
  check('Model providers opens a visit and lists each provider with its sign-in and source profile', () => {
    assert.equal(title(), 'Options › Providers')
    assert.deepEqual(rows(), listed)
    assert.equal(calls('discover_providers').at(-1).visit, 'v1')
    assert.match(box().querySelector('.cs-opt-foot').textContent, /Add or remove/)
  })
  await press('ArrowDown')
  await press('Enter')
  check('Enter adds a provider, shown Added with its source, and Import counts it', () => {
    assert.deepEqual(rows(), ['Anthropic: Added · Shared sign-in · default', 'OpenRouter: Browser sign-in · work', 'Default model: Choose a model', 'Import 1 provider:'])
    assert.equal(tone('Anthropic'), 'good')
  })
  await enter('Import 1 provider')
  check('Import sends the added source with its visit and goes back, with no skip after it', () => {
    assert.deepEqual(calls('import_providers').map(params => [params.visit, params.sources]), [['v1', ['a1']]])
    assert.deepEqual(backend.imports, ['v1'])
    assert.equal(title(), 'Options')
    assert.equal(calls('skip_providers').length, 0)
  })

  await open('Model providers')
  await press('Escape')
  await settle(40)
  check('leaving skips its own visit', () => {
    assert.deepEqual(calls('skip_providers').map(params => params.visit), ['v2'])
    assert.equal(backend.visit, null)
  })

  held.signIn = later()
  await open('Model providers')
  await point('OpenRouter')
  await enter('Import 1 provider')
  await enter('Sign in')
  check('the default model is locked while the sign-in runs', () => assert.ok(!row('Default model').querySelector('button'), 'no arrows'))
  await press('Escape')
  await settle(40)
  await open('Model providers')
  held.signIn.done()
  await settle(60)
  check('a sign-in that ends after leaving and reopening is refused, and the new visit stays open', () => {
    assert.deepEqual(calls('provider_sign_in').map(params => params.visit), ['v3'])
    assert.deepEqual(calls('skip_providers').map(params => params.visit), ['v2', 'v3'])
    assert.deepEqual(backend.imports, ['v1'])
    assert.equal(backend.visit, 'v4')
    assert.equal(title(), 'Options › Providers')
    assert.deepEqual(rows(), listed)
  })
  await press('ArrowDown')
  await press('Enter')
  await enter('Import 1 provider')
  check('the reopened visit imports its own choice', () => assert.deepEqual(backend.imports, ['v1', 'v4']))
  delete held.signIn

  await open('Model providers')
  backend.visit = 'elsewhere'
  const notices = scenario.notices.length
  await press('Escape')
  await settle(40)
  check('leaving leaves a picker opened since in another window untouched', () => {
    assert.equal(calls('skip_providers').at(-1).visit, 'v5')
    assert.equal(backend.visit, 'elsewhere')
    assert.equal(scenario.notices.length, notices)
  })

  await open('Model providers')
  backend.visit = 'elsewhere'
  await press('ArrowDown')
  await press('Enter')
  await enter('Import 1 provider')
  check('an import refused because Providers were opened again shows why and offers Refresh', () => {
    assert.equal(scenario.notices.at(-1).message, reopened.error)
    assert.equal(rows().at(-1), 'Refresh:')
  })
  await point('OpenRouter')
  check('changing the selection keeps the refusal and Refresh up', () => {
    assert.match(rows()[1], /^OpenRouter: Added/)
    assert.equal(rows().at(-1), 'Refresh:')
  })
  await enter('Refresh')
  check('Refresh opens a new visit and lists the providers afresh', () => {
    assert.equal(backend.visit, 'v7')
    assert.equal(calls('discover_providers').at(-1).visit, 'v7')
    assert.deepEqual(rows(), listed)
  })
  await press('Escape')
  await settle(40)

  failing.add('discover_providers')
  await open('Model providers')
  check('a failed provider search offers Refresh', () => assert.deepEqual(rows(), ['Refresh:']))
  await enter('Refresh')
  check('Refresh after a failed search opens a new visit and lists the providers', () => {
    assert.equal(calls('discover_providers').at(-1).visit, 'v9')
    assert.deepEqual(rows(), listed)
  })
  await press('Escape')
  await settle(40)

  held.import = later()
  await open('Model providers')
  await press('ArrowDown')
  await press('Enter')
  await enter('Import 1 provider')
  await press('Escape')
  await open('Image generation')
  await press('ArrowDown')
  const lit = box().querySelector('.cs-opt-row.on b')?.textContent
  held.import.done()
  await settle(60)
  check('an import whose reply comes after leaving stays imported and leaves the next screen open, its row still highlighted', () => {
    assert.deepEqual(backend.imports, ['v1', 'v4', 'v10'])
    assert.equal(calls('skip_providers').at(-1).visit, 'v10')
    assert.equal(title(), 'Options › Images')
    assert.ok(lit)
    assert.equal(box().querySelector('.cs-opt-row.on b')?.textContent, lit)
  })
  await press('Escape')

  await open('Model providers')
  await act(async () => { scenario.connectionId = 'other' })
  await settle(60)
  await act(async () => { scenario.connectionId = null })
  await settle(60)
  check('a gateway switch mid-visit sends nothing to the other gateway', () => {
    assert.ok(!sent.some(params => params.here === 'other' && params.action.endsWith('_providers')))
  })
  const opened = calls('manage_providers').length
  await studioTab()
  check('coming back opens no visit and skips nothing until Providers opens', () => {
    assert.equal(calls('manage_providers').length, opened)
    assert.equal(calls('skip_providers').at(-1).visit, 'v10')
  })
  await open('Model providers')
  check('Providers opened again on that gateway has a new visit', () => {
    assert.equal(calls('discover_providers').at(-1).visit, `v${opened + 1}`)
    assert.deepEqual(rows(), listed)
  })
  await press('Escape')
  await settle(40)

  backend.restart = true
  const managed = calls('manage_providers').length
  await open('Model providers')
  check('a gateway waiting for its restart opens no visit and says to restart Hermes', () => {
    assert.equal(calls('manage_providers').length, managed)
    assert.deepEqual(rows(), ['Refresh:'])
    assert.equal(scenario.notices.at(-1).message, 'Restart Hermes to load the updated plugin.')
  })
  await press('Escape')
  await settle(40)

  backend.restart = false
  backend.released = true
  const searches = calls('discover_providers').length
  const skips = calls('skip_providers').length
  await open('Model providers')
  check('a released gateway that answers without a visit gets the same answer, with no search', () => {
    assert.equal(calls('manage_providers').length, managed + 1)
    assert.equal(calls('discover_providers').length, searches)
    assert.deepEqual(rows(), ['Refresh:'])
  })
  await press('Escape')
  await settle(40)
  check('leaving it skips nothing', () => assert.equal(calls('skip_providers').length, skips))

  backend.released = false
  const checking = later()
  held.status = checking
  await open('Model providers')
  await press('Escape')
  await settle(40)
  delete held.status
  await open('Model providers')
  const visit = backend.visit
  checking.done()
  await settle(60)
  check('a picker left during its restart check opens no visit after the next one has', () => assert.equal(backend.visit, visit))
  await press('ArrowDown')
  await press('Enter')
  await enter('Import 1 provider')
  check('so the open picker still imports', () => assert.equal(backend.imports.at(-1), visit))
})
