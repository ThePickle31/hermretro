import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, scenario, render, tab, click, settle, check, answered, complete, doctor, dom }) => {
  const doctorRpc = 'plugin.hermretro.doctor'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  scenario.byProfile.hermretro = doctor([])
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }

  // A refresh started on Setup may finish after the user has opened a player elsewhere.
  for (const switchGateway of [false, true]) {
    const rediscovery = Promise.withResolvers()
    scenario.status = { ...answered(complete), refetch: () => rediscovery.promise }
    scenario.doctor = answered(doctor([]))
    scenario.player = answered({ url: 'http://127.0.0.1:4567/game/index.html', buildId: 'current' })
    await render()
    await tab('Games')
    await click('Check studio connection')
    if (switchGateway) {
      await act(async () => { scenario.connectionId = 'new-gateway' })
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
})
