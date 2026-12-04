import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { game, playerRpc, routeA, startPlayer, statusRpc } from './player-status-fixture.mjs'

await runScenario(async env => {
  const { act, answered, button, check, click, complete, emit, mount, render, scenario } = env
  const { opens, player, frame, open, fetchPlayer } = startPlayer(env)
  scenario.storage = { page: 'emulator', emulatorGame: game.id, setup: { hardwareSkipped: true, onboarded: true } }
  let installed = false
  let studioMetadata
  scenario.byMethod[statusRpc] = () => ({
    ...complete, profile: { ...complete.profile, is_studio: false, studio: { installed } }
  })
  scenario.requestProfileHook = (_route, method) => method === playerRpc ? open('studio') : complete
  scenario.gameBuildStatus = key => key[2] === 'hermretro'
    ? studioMetadata
    : answered({ ok: true, game })
  await render()
  scenario.status = answered(await scenario.fns.status())
  await render()
  await fetchPlayer()
  const original = frame()
  const loadedKey = player().queryKey
  assert.ok(original)
  original.contentWindow.progress = 123
  assert.deepEqual(opens, ['ambient'])

  installed = true
  scenario.routes = [routeA]
  scenario.status = answered(await scenario.fns.status())
  await render()
  await fetchPlayer()
  const handoff = 'Open beside the chat'
  await act(async () => button(handoff)?.click())
  check('studio adoption waits for cold library metadata with the live frame and no player transport', () => {
    assert.equal(scenario.status.data.via_profile, 'hermretro')
    assert.ok(frame() === original)
    assert.equal(frame().contentWindow.progress, 123)
    assert.deepEqual(player().queryKey, loadedKey)
    assert.equal(player().enabled, false)
    assert.deepEqual(opens, ['ambient'])
    assert.equal(scenario.workspaces.length, 0)
  })
  assert.equal(await scenario.fns.player(), null)
  studioMetadata = answered({ ok: true, game })
  await render()
  await fetchPlayer()
  check('matching library metadata reuses the loaded frame and player key', () => {
    assert.ok(frame() === original)
    assert.deepEqual(player().queryKey, loadedKey)
    assert.deepEqual(opens, ['ambient'])
  })
  await click(handoff)
  const workspace = scenario.workspaces[0]
  assert.ok(workspace)
  const side = await mount(workspace.options)
  const openSide = await scenario.fns.player()
  check('matching Studio metadata enables the usual side handoff', () => {
    assert.equal(scenario.workspaces.length, 1)
    assert.equal(openSide.url, 'http://127.0.0.1:4567/studio/index.html')
    assert.ok(frame() === null)
    assert.deepEqual(opens, ['ambient', 'studio'])
  })
  await act(async () => workspace.close())
  await side.close()
  await render()
  await fetchPlayer()
  const returned = frame()
  assert.ok(returned)

  studioMetadata = answered({ ok: false, code: 'NO_GAME', summary: true })
  await act(async () => emit({ type: 'plugin.hermretro.job', payload: {
    id: 'delete-after-adoption', game: game.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' }
  } }))
  await render()
  await fetchPlayer()
  check('confirmed removal after adoption clears the pick and opens only the demo', () => {
    assert.equal(scenario.storage.emulatorGame, null)
    assert.ok(frame() && frame() !== returned)
    assert.equal(player().queryKey[2], 'demo')
    assert.deepEqual(opens, ['ambient', 'studio', 'studio', 'studio'])
  })
})
