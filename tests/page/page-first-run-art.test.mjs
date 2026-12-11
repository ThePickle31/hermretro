import assert from 'node:assert/strict'

import { artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'
const FIRST_RUN = 'plugin.hermretro.first_run'

await runScenario(async ({ act, check, dom, render, scenario, settle }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro' }
  let answer
  scenario.routes = [route]
  scenario.byMethod[FIRST_RUN] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
  scenario.requestProfileHook = (target, method, params = {}) => {
    assert.equal(target, route)
    if (method === PAGE_ART) return new Promise(resolve => { answer = resolve })
    if (method === 'plugin.hermretro.install') return { ok: true, install: { state: 'running', run_id: 'run', fraction: 0.5 } }
    if (params.action === 'image_options') {
      return { ok: true, selected: { provider: null, model: null }, providers: [{ id: 'nous', label: 'Nous Subscription', status: 'ready', keys: [] }] }
    }
    if (params.action === 'image_models') return { ok: true, default: 'flux', models: [{ id: 'flux', label: 'FLUX', price: '' }] }
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', installation: 'installation', completed: false, admitted: true,
      provider_decision: 'skipped', image_decision: 'pending', session: 'session', snapshot: 'snapshot', operation: 'run', manifest: { bytes: 1, disk_bytes: 1 } }
  }
  const asked = method => scenario.calls.filter(call => call.includes(method))
  const logo = () => dom.window.document.querySelector('.cs-fr-one .cs-fr-logo img')

  await render()
  await settle()
  check('a fresh install asks for the pictures on its setup route, with a letter until they arrive', () => {
    assert.deepEqual(asked(PAGE_ART), [['requestProfile', 'hermretro', PAGE_ART]])
    assert.ok(asked(FIRST_RUN).some(([kind, profile]) => kind === 'requestProfile' && profile === 'hermretro'))
    assert.ok(!logo(), 'no logo yet')
    assert.equal(dom.window.document.querySelector('.cs-fr-one > b')?.textContent, 'N')
  })
  await act(async () => { answer(pageArt()) })
  await settle()
  check('the image picker shows the provider logo once they arrive, asked once and with no status discovery', () => {
    assert.equal(logo()?.getAttribute('src'), artUrl('providers/nous.png'))
    assert.equal(asked(PAGE_ART).length, 1)
    assert.equal(asked('plugin.hermretro.status').length, 0)
  })
}, { liveQueries: ['page-art'] })
