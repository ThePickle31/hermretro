import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, notLoaded, render, scenario, settle, tab }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const playerRpc = 'plugin.hermretro.player'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-b' }
  const first = Promise.withResolvers()
  const rediscovery = Promise.withResolvers()
  const recovered = { url: 'http://127.0.0.1:4567/gateway-b/index.html' }
  const opens = []
  const ambient = { ...complete, profile: { ...complete.profile, is_studio: false } }
  scenario.connectionId = 'gateway-a'
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.doctor = answered(doctor([]))
  scenario.byMethod[statusRpc] = () => ({ ...complete, profile: null })
  scenario.byMethod[playerRpc] = ({ id }) => {
    opens.push(['gateway-a', id])
    return first.promise
  }
  scenario.requestProfileHook = (target, method, params) => {
    assert.equal(target, route)
    if (method === statusRpc) return complete
    if (method === doctorRpc) return doctor([])
    assert.equal(method, playerRpc)
    opens.push([target.connectionId, params.id])
    return recovered
  }

  await render()
  await settle()
  await tab('Emulator')
  assert.deepEqual(opens, [['gateway-a', 'demo']])
  const { queryKey } = scenario.queries.findLast(({ key }) => key === 'player')
  await tab('Games')
  scenario.routes = [route]
  scenario.byMethod[statusRpc] = () => rediscovery.promise
  await click('Check studio connection')
  await act(async () => first.reject(notLoaded.error))
  await settle()
  assert.equal(scenario.queryClient.getQueryState(queryKey).status, 'error')
  await act(async () => rediscovery.resolve(ambient))
  await settle()
  await tab('Emulator')

  check('switching to a different verified gateway opens only the replacement player', () => {
    assert.deepEqual(opens, [['gateway-a', 'demo'], ['gateway-b', 'demo']])
    assert.notDeepEqual(scenario.queries.findLast(({ key }) => key === 'player').queryKey, queryKey)
    assert.equal(dom.window.document.querySelector('.cs-rp-stage iframe')?.src, recovered.url)
  })
}, { liveQueries: ['status', 'player'] })
