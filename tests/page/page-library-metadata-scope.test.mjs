import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { runScenario } from './harness.mjs'
import { game, playerRpc, routeA, startPlayer, statusRpc } from './player-status-fixture.mjs'

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))

await runScenario(async env => {
  const { act, answered, button, check, click, complete, mount, notLoaded, page, scenario, tab } = env
  const routeC = { ...routeA, connectionId: 'C' }
  const buildRpc = 'plugin.hermretro.game_build_status'
  const gamesRpc = 'plugin.hermretro.games'
  const handoff = 'Open beside the chat'
  const warmGame = { ...game, title: 'The C library copy' }

  for (const missing of [true, false]) {
    let studio
    const render = () => studio.rerender()
    const { frame, open, opens, player, fetchPlayer } = startPlayer({ ...env, render })
    const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
    const options = (key, catalog = false) => {
      const query = scenario.queries.findLast(query => query.key === key && (query.queryKey.at(-1) === 'catalog') === catalog)
      return { ...query, queryFn: scenario.queryFns.get(JSON.stringify(query.queryKey)) }
    }
    const fetchStatus = () => client.fetchQuery({ ...options('status'), staleTime: 0 })
    const aBuild = Promise.withResolvers()
    const firstWorkspace = scenario.workspaces.length
    let adoptA = false
    scenario.queryClient = client
    scenario.connectionId = 'C'
    scenario.routes = [routeC]
    scenario.storage = { page: 'games', emulatorGame: game.id, setup: { hardwareSkipped: true, onboarded: true } }
    scenario.status = scenario.games = scenario.gameBuildStatus = queryKey => {
      const state = client.getQueryState(queryKey)
      return state && { ...answered(state.data), isFetching: state.fetchStatus === 'fetching' }
    }
    scenario.byMethod[statusRpc] = () => ({
      ...complete, profile: { ...complete.profile, is_studio: false, studio: { installed: adoptA || scenario.connectionId === 'C' } }
    })
    scenario.byMethod[buildRpc] = { ok: true, game }
    scenario.requestProfileHook = (route, method) => {
      if (method === statusRpc) {
        if (route === routeA && !adoptA) throw notLoaded.error
        return complete
      }
      if (method === playerRpc) return open(route.connectionId)
      if (method === buildRpc) return route === routeC ? { ok: true, game: warmGame } : aBuild.promise
      if (method === gamesRpc) return { ok: true, games: route === routeC ? [warmGame] : [] }
      throw new Error('Unexpected routed request: ' + method)
    }

    studio = await mount(page)
    assert.equal((await fetchStatus()).doctorTarget.route, routeC)
    await render()
    const cBuild = options('gameBuildStatus')
    const cShelf = options('games')
    const cCatalog = options('games', true)
    assert.equal((await client.fetchQuery(cBuild)).game.title, warmGame.title)
    assert.equal((await client.fetchQuery(cShelf)).games[0].title, warmGame.title)
    assert.equal((await client.fetchQuery(cCatalog)).games[0].title, warmGame.title)

    scenario.routes = [routeA]
    await act(async () => { scenario.connectionId = 'A' })
    await render()
    assert.equal((await fetchStatus()).doctorTarget.route, null)
    await render()
    await client.fetchQuery(options('gameBuildStatus'))
    await render()
    await tab('Emulator')
    await fetchPlayer()
    const original = frame()
    assert.ok(original)
    assert.deepEqual(opens, ['ambient'])

    adoptA = true
    assert.equal((await fetchStatus()).doctorTarget.route, routeA)
    await render()
    const studioBuild = options('gameBuildStatus')
    const studioShelf = options('games')
    const studioCatalog = options('games', true)
    const pending = client.fetchQuery(studioBuild)
    await render()
    await act(async () => button(handoff)?.click())
    check(`C's warm library data cannot authorize handoff while A ${missing ? 'checks if the game still exists' : 'loads matching metadata'}`, () => {
      assert.equal(scenario.workspaces.length, firstWorkspace)
      assert.ok(frame() === original)
      assert.deepEqual(opens, ['ambient'])
      assert.equal(client.getQueryData(studioBuild.queryKey), undefined)
      assert.equal(client.getQueryData(studioShelf.queryKey), undefined)
      assert.equal(client.getQueryData(studioCatalog.queryKey), undefined)
      assert.equal(client.getQueryState(studioBuild.queryKey).fetchStatus, 'fetching')
      assert.equal(scenario.storage.emulatorGame, game.id)
    })

    aBuild.resolve(missing ? { ok: false, code: 'NO_GAME', summary: true } : { ok: true, game })
    await pending
    await render()
    await fetchPlayer()
    if (missing) {
      check('A confirming NO_GAME clears the remembered selection and opens the demo once', () => {
        assert.equal(scenario.storage.emulatorGame, null)
        assert.equal(player().queryKey[2], 'demo')
        assert.ok(frame() && frame() !== original)
        assert.deepEqual(opens, ['ambient', 'A'])
      })
      scenario.routes = [routeC]
      await act(async () => { scenario.connectionId = 'C' })
      await render()
      check('returning to C reuses its verified warm shelf on the same backend', () => {
        assert.deepEqual(options('games').queryKey, cShelf.queryKey)
        assert.equal(client.getQueryData(cShelf.queryKey).games[0].title, warmGame.title)
        assert.deepEqual(options('games', true).queryKey, cCatalog.queryKey)
        assert.equal(client.getQueryData(cCatalog.queryKey).games[0].title, warmGame.title)
        assert.equal(client.getQueryData(cBuild.queryKey).game.title, warmGame.title)
      })
    } else {
      assert.ok(frame() === original)
      await click(handoff)
      const workspace = scenario.workspaces[firstWorkspace]
      assert.ok(workspace)
      const side = await mount(workspace.options)
      const sidePlayer = await scenario.fns.player()
      check('matching A metadata enables the normal handoff to A Studio', () => {
        assert.equal(sidePlayer.url, 'http://127.0.0.1:4567/A/index.html')
        assert.ok(frame() === null)
        assert.deepEqual(opens, ['ambient', 'A'])
      })
      await act(async () => workspace.close())
      await side.close()
    }
    await studio.close()
    client.clear()
  }
})
