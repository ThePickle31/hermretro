import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'
const STATUS = 'plugin.hermretro.status'
const DOCTOR = 'plugin.hermretro.doctor'
const PLAYER = 'plugin.hermretro.player'

await runScenario(async ({ check, dom, mount, page, scenario, settle, tab, answered, complete, doctor }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
  scenario.connectionId = route.connectionId
  scenario.storage = { setup: { onboarded: true }, page: 'games' }
  scenario.routes = [route]
  scenario.doctor = answered(doctor([]))
  scenario.games = answered({ games: [] })
  scenario.byMethod[STATUS] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })
  scenario.byMethod[PLAYER] = () => ({ ok: false, error: 'Not the studio.' })
  scenario.requestProfileHook = (target, method) => {
    if (method === STATUS) return complete
    if (method === DOCTOR) return doctor([])
    if (method === PLAYER) return { url: 'http://127.0.0.1:4567/studio/index.html' }
    throw Object.assign(new Error('unknown method'), { code: -32601 })
  }
  const asked = method => scenario.calls.filter(call => call.includes(method))
  const cart = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-cart')

  const view = await mount(page)
  await settle()
  const probes = scenario.calls.filter(([kind]) => kind === 'profileRoutes').length
  check('an older studio asked for the pictures once, on its own route', () => {
    assert.deepEqual(asked(PAGE_ART), [['requestProfile', 'hermretro', PAGE_ART]])
    assert.equal(cart(), '')
  })

  await view.close()
  await mount(page)
  await settle()
  await tab('Emulator')
  await settle()
  check('its missing method keeps the route: the demo opens on the studio, nothing is probed, the failure is not asked again', () => {
    assert.deepEqual(asked(PLAYER), [['requestProfile', 'hermretro', PLAYER]])
    assert.deepEqual(asked(PAGE_ART), [['requestProfile', 'hermretro', PAGE_ART]])
    assert.equal(scenario.calls.filter(([kind]) => kind === 'profileRoutes').length, probes)
  })
}, { liveQueries: ['status', 'player', 'page-art'] })
