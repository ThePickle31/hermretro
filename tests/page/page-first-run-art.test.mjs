import assert from 'node:assert/strict'

import { artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'

await runScenario(async ({ act, check, dom, render, scenario, settle }) => {
  let answer
  scenario.byMethod[PAGE_ART] = () => new Promise(resolve => { answer = resolve })
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'image_options') {
      return { ok: true, selected: { provider: null, model: null }, providers: [{ id: 'nous', label: 'Nous Subscription', status: 'ready', keys: [] }] }
    }
    if (params.action === 'image_models') return { ok: true, default: 'flux', models: [{ id: 'flux', label: 'FLUX', price: '' }] }
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', installation: 'installation', completed: false, admitted: true,
      provider_decision: 'skipped', image_decision: 'pending', session: 'session', snapshot: 'snapshot', operation: 'run', manifest: { bytes: 1, disk_bytes: 1 } }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'running', run_id: 'run', fraction: 0.5 } })
  const asked = method => scenario.calls.filter(call => call.includes(method)).length
  const logo = () => dom.window.document.querySelector('.cs-fr-one .cs-fr-logo img')

  await render()
  await settle()
  check('a fresh install asks for the pictures through its own setup connection, with a letter until they arrive', () => {
    assert.equal(asked(PAGE_ART), 1)
    assert.ok(!logo(), 'no logo yet')
    assert.equal(dom.window.document.querySelector('.cs-fr-one > b')?.textContent, 'N')
  })
  await act(async () => { answer(pageArt()) })
  await settle()
  check('the image picker shows the provider logo once they arrive, asked once and with no status discovery', () => {
    assert.equal(logo()?.getAttribute('src'), artUrl('providers/nous.png'))
    assert.equal(asked(PAGE_ART), 1)
    assert.equal(asked('plugin.hermretro.status'), 0)
    assert.equal(asked('profileRoutes'), 0)
  })
}, { liveQueries: ['page-art'] })
