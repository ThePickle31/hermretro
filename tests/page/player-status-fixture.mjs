import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

export const statusRpc = 'plugin.hermretro.status'
export const playerRpc = 'plugin.hermretro.player'
const buildRpc = 'plugin.hermretro.game_build_status'
const gamesRpc = 'plugin.hermretro.games'
export const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, webExport: true, imageVersion: null, web: { sha256: 'first' } }
export const routeA = { profile: 'hermretro', connectionId: 'A' }
const routeB = { profile: 'hermretro', connectionId: 'B' }

export function startPlayer({ answered, doctor, dom, render, scenario }) {
  const cache = new Map()
  const opens = []
  const player = () => scenario.queries.findLast(query => query.key === 'player')
  const frame = () => dom.window.document.querySelector('.cs-rp-stage iframe')
  const open = connection => {
    opens.push(connection)
    return { url: `http://127.0.0.1:4567/${connection}/index.html` }
  }
  scenario.connectionId = 'A'
  scenario.doctor = answered(doctor([]))
  scenario.player = key => cache.get(JSON.stringify(key))
  scenario.byMethod[playerRpc] = () => open('ambient')
  const fetchPlayer = async () => {
    const key = JSON.stringify(player().queryKey)
    if (player().enabled && !cache.has(key)) {
      cache.set(key, answered(await scenario.fns.player()))
      await render()
    }
  }
  return { opens, player, frame, open, fetchPlayer }
}

export async function checkStatusConfirmation(surface) {
  await runScenario(async env => {
    const { act, answered, buildScenario, check, click, complete, doctor, dom, emit, notLoaded, render, scenario, tab } = env
    buildScenario({ selected: game.id })
    if (surface === 'Emulator') Object.assign(scenario.storage, { page: 'emulator', emulatorGame: game.id })
    const { opens, player, frame, open, fetchPlayer } = startPlayer(env)
    const shelf = { ok: true, games: [game] }
    scenario.routes = [routeA]
    scenario.byMethod[statusRpc] = () => ({
      ...complete, profile: { ...complete.profile, is_studio: false, studio: { installed: true } }
    })
    scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 1, presentations: [] }
    const reading = []
    const fallback = Promise.withResolvers()
    const followUp = Promise.withResolvers()
    let rediscover = false
    let readsOnB = 0
    scenario.requestProfileHook = (route, method, params) => {
      if (method === statusRpc) {
        if (rediscover && route === routeA) throw notLoaded.error
        if (route === routeB && params.sync !== false && ++readsOnB > 1) {
          followUp.resolve()
          return fallback.promise
        }
        return complete
      }
      if (method === 'plugin.hermretro.doctor') return doctor([])
      if (method === playerRpc) return open(route.connectionId)
      if (method === buildRpc || method === gamesRpc) {
        reading.push([route.connectionId, method])
        return method === buildRpc ? { ok: true, game } : shelf
      }
    }
    scenario.gameBuildStatus = { ...answered({ ok: true, game }), refetch: async () => answered(await scenario.fns.gameBuildStatus()) }
    scenario.games = { ...answered(shelf), refetch: async () => answered(await scenario.fns.games()) }
    await render()
    const healthy = await scenario.fns.status()
    assert.equal(healthy.doctorTarget.route.connectionId, 'A')
    scenario.status = answered(healthy)
    await render()
    if (surface === 'Build') await click('Play')
    await fetchPlayer()
    const original = frame()
    const loadedKey = player().queryKey
    const outgoing = scenario.fns.player
    assert.ok(original)
    assert.deepEqual(opens, ['A'])
    const backendControl = () => dom.window.document.querySelector(surface === 'Build'
      ? 'button[aria-label^="Screenshot"]' : 'button[aria-label="Captures"]')
    globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
    await act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', {
      source: original.contentWindow, data: { cs: 'state', ready: true }
    })))
    assert.ok(backendControl() && !backendControl().disabled)

    rediscover = true
    scenario.routes = [routeB]
    scenario.byMethod[statusRpc] = () => { throw notLoaded.error }
    const refetch = async () => {
      scenario.status = { ...answered(healthy), isFetching: true }
      const next = await scenario.fns.status()
      scenario.status = { ...answered(next), isSuccess: true }
      return scenario.status
    }
    let refreshed
    if (surface === 'Emulator') {
      scenario.status = { ...scenario.status, refetch: () => { refreshed = refetch(); return refreshed } }
      await tab('Games')
      await render()
      await click('Check studio connection')
    } else {
      refreshed = refetch()
    }
    assert.ok(refreshed, 'status refetch started')
    await Promise.race([followUp.promise, refreshed.then(() => assert.fail('status settled without holding B'))])
    const forcedOpen = async queryFn => {
      const cancelled = []
      const queryKey = player().queryKey
      const data = await queryFn({ queryKey, client: { cancelQueries: query => { cancelled.push(query) } }, signal: new AbortController().signal })
      assert.equal(data, null)
      assert.deepEqual(cancelled, [{ queryKey, exact: true }])
    }
    check(`${surface} holds cached A status while B has only passed a probe`, () => {
      assert.equal(scenario.status.data.doctorTarget.route.connectionId, 'A')
      assert.equal(scenario.status.isFetching, true)
    })
    if (surface === 'Emulator') await tab('Emulator')
    await render()
    check(`${surface} keeps A's iframe and disables new player queries while B is provisional`, () => {
      assert.ok(frame() === original)
      assert.deepEqual(player().queryKey, loadedKey)
      assert.equal(player().enabled, false)
    })
    const messages = []
    original.contentWindow.postMessage = message => messages.push(message)
    await act(async () => backendControl().click())
    if (surface === 'Emulator') assert.ok(backendControl().disabled)
    else assert.ok(!messages.some(message => message.type === 'press' && message.action === 'screenshot'))
    await forcedOpen(outgoing)
    await forcedOpen(scenario.fns.player)
    await fetchPlayer()
    await act(async () => emit({ type: 'plugin.hermretro.job', payload: {
      id: 'delete-awaiting-confirmation', game: game.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' }
    } }))
    check(`${surface} cancels even a stale player callback and revalidates removal only on A`, () => {
      assert.deepEqual(opens, ['A'])
      assert.deepEqual(reading, [['A', surface === 'Build' ? gamesRpc : buildRpc]])
      assert.ok(frame() === original)
    })

    await act(async () => { fallback.resolve(complete); await refreshed })
    await render()
    await fetchPlayer()
    check(`${surface} opens B exactly once once B confirms`, () => {
      assert.ok(frame() && frame() !== original)
      assert.deepEqual(opens, ['A', 'B'])
    })
    delete globalThis.getComputedStyle
  })
}
