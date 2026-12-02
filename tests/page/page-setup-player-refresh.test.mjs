import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, tab, click, settle, check, answered, complete, doctor, dom, notLoaded }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const playerRpc = 'plugin.hermretro.player'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  const ambientStatus = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
  scenario.byProfile.hermretro = doctor([])
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }

  // A refresh started on Setup may finish after the user has opened a player elsewhere.
  for (const switchGateway of [false, true]) {
    const rediscovery = Promise.withResolvers()
    scenario.status = { ...answered(complete), refetch: () => rediscovery.promise }
    scenario.doctor = answered(doctor([]))
    scenario.player = answered({ url: 'http://127.0.0.1:4567/game/index.html', buildId: 'current' })
    await render()
    await tab('Setup')
    await click('Check everything again')
    if (switchGateway) {
      scenario.connectionId = 'new-gateway'
      await render()
    }
    await tab('Emulator')
    const activePlayer = scenario.queries.findLast(query => query.key === 'player')
    assert.ok(activePlayer.enabled)
    const frame = dom.window.document.querySelector('.cs-rp-stage iframe')
    assert.ok(frame)
    const playerState = { ...activePlayer, state: { status: 'success', data: scenario.player.data } }
    const invalidated = []
    scenario.invalidateQueriesHook = ({ queryKey, predicate }) => {
      for (const query of [playerState, { key: 'games', queryKey: ['hermretro', 'games'] }]) {
        if (queryKey.every((part, index) => query.queryKey[index] === part) && (!predicate || predicate(query))) {
          invalidated.push(query.key)
        }
      }
    }
    const beforeReply = scenario.calls.length
    const doctorTarget = { route, profile: 'hermretro', connectionId: route.connectionId }
    rediscovery.resolve({ ...answered({ ...complete, doctorTarget }), isSuccess: true })
    await settle()
    await render()
    check(`finishing Setup refresh leaves playback open on the ${switchGateway ? 'new' : 'same'} gateway`, () => {
      assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe') === frame, 'Setup refresh replaced the open iframe')
      assert.deepEqual(invalidated, switchGateway ? [] : ['games'])
      const doctorCalls = scenario.calls.slice(beforeReply).filter(call => call.at(-1) === doctorRpc)
      assert.equal(doctorCalls.length, switchGateway ? 0 : 1)
    })
  }

  const playable = { url: 'http://127.0.0.1:4567/recovered/index.html' }
  const discovery = Promise.withResolvers()
  scenario.routes = [route]
  scenario.byMethod[statusRpc] = () => discovery.promise
  scenario.byMethod[playerRpc] = () => { throw notLoaded.error }
  scenario.requestProfileHook = (_route, method) => method === playerRpc ? playable : method === doctorRpc ? doctor([]) : complete
  scenario.status = { ...answered(complete), refetch: async () => {
    const data = await scenario.fns.status()
    scenario.status = { ...answered(data), isSuccess: true }
    return scenario.status
  } }
  scenario.invalidateQueriesHook = undefined
  await render()
  await tab('Setup')
  await click('Check everything again')
  await tab('Emulator')
  const playerRequest = scenario.fns.player
  await assert.rejects(playerRequest(), /unknown method/)
  scenario.player = notLoaded
  await render()
  const retryQuery = scenario.queries.findLast(query => query.key === 'player')
  assert.ok(retryQuery.enabled)
  assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe') === null, 'the failed player request has no iframe')
  scenario.invalidateQueriesHook = async ({ predicate }) => {
    if (predicate({ ...retryQuery, state: { status: 'error' } })) {
      scenario.player = answered(await playerRequest())
    }
  }
  discovery.resolve(ambientStatus)
  await settle()
  await render()
  check('a player that failed during rediscovery opens on the recovered studio route', () => {
    assert.equal(dom.window.document.querySelector('.cs-rp-stage iframe')?.src, playable.url)
    assert.ok(scenario.calls.some(call => call[0] === 'requestProfile' && call.at(-1) === playerRpc))
  })
})
