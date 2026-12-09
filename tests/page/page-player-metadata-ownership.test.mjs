import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { runScenario } from './harness.mjs'
import { game, playerRpc, routeA, startPlayer, statusRpc } from './player-status-fixture.mjs'

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))

await runScenario(async env => {
  const { act, answered, check, complete, emit, notLoaded, render, scenario } = env
  const { frame, open, opens, fetchPlayer } = startPlayer(env)
  const routeB = { ...routeA, connectionId: 'B' }
  const buildRpc = 'plugin.hermretro.game_build_status'
  const gamesRpc = 'plugin.hermretro.games'
  const { id, title, source, webExport, web } = game
  const build = { ok: true, game: { id, title, source, webExport, web } }
  const shelf = { ok: true, games: [game] }
  const removed = { ok: false, code: 'NO_GAME', summary: true }
  const emptyShelf = { ok: true, games: [] }
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
  const options = key => ({ ...scenario.queries.findLast(query => query.key === key), queryFn: scenario.fns[key] })
  const trackCache = key => {
    const data = client.getQueryData(key)
    return data && answered(data)
  }
  const readMethods = []
  const gateB = Promise.withResolvers()
  const followedB = Promise.withResolvers()
  let reprobe = false
  let bHasGame = false
  let readsOnB = 0
  let pendingA
  let pendingB
  scenario.queryClient = client
  scenario.status = scenario.games = scenario.gameBuildStatus = trackCache
  scenario.storage = { page: 'emulator', emulatorGame: id, setup: { onboarded: true } }
  scenario.routes = [routeA]
  scenario.byMethod[statusRpc] = () => {
    if (reprobe) throw notLoaded.error
    return { ...complete, profile: { ...complete.profile, is_studio: false } }
  }
  scenario.requestProfileHook = (route, method, params) => {
    if (method === statusRpc) {
      if (reprobe && route === routeA) throw notLoaded.error
      if (route === routeB && params.sync !== false && ++readsOnB > 1) {
        followedB.resolve()
        return gateB.promise
      }
      return complete
    }
    if (method === playerRpc) return open(route.connectionId)
    if (method === gamesRpc || method === buildRpc) {
      readMethods.push([route.connectionId, method])
      if (route === routeB && method === gamesRpc && pendingB) return pendingB.promise
      const answer = route === routeA || bHasGame
        ? method === gamesRpc ? shelf : build
        : method === gamesRpc ? emptyShelf : removed
      const pending = route === routeA && pendingA?.[method]
      return pending ? pending.promise : answer
    }
    throw new Error('Unexpected routed request: ' + method)
  }
  await render()
  const status = { ...options('status'), staleTime: 0 }
  const first = await client.fetchQuery(status)
  assert.equal(first.doctorTarget.route, routeA)
  await render()
  await client.fetchQuery(options('gameBuildStatus'))
  await render()
  await client.fetchQuery(options('games'))
  await render()
  await fetchPlayer()
  const original = frame()
  assert.ok(original)

  // The old build summary has no targeted artwork, so Emulator keeps both metadata observers active.
  const metadata = ['games', 'gameBuildStatus'].map(key => {
    const query = options(key)
    assert.ok(query.enabled)
    const observer = new QueryObserver(client, { ...query, refetchOnMount: false })
    return { key, query, observer, stop: observer.subscribe(() => {}) }
  })
  const notice = (jobId, kind = 'delete') => emit({ type: 'plugin.hermretro.job', payload: {
    id: jobId, game: id, kind, state: 'succeeded',
    result: kind === 'delete' ? { part: 'everything' } : { replaced: { id } }
  } })
  const verifying = () => metadata.map(({ query }) => client.getQueryCache().find({ queryKey: query.queryKey }).promise)
  const sameFrame = () => frame() === original && scenario.storage.emulatorGame === id
  reprobe = true
  scenario.routes = [routeB]
  const rerenderCount = scenario.queries.length
  const replacing = client.fetchQuery(status)
  await followedB.promise
  const before = readMethods.length
  await act(async () => {
    notice('delete-before-notify')
    assert.equal(scenario.queries.length, rerenderCount)
    await Promise.all(verifying())
    notice('overwrite-before-notify', 'install')
    await Promise.all(verifying())
  })
  check('removal and overwrite before a rerender revalidate both metadata queries on A', () => {
    assert.deepEqual(readMethods.slice(before), [['A', gamesRpc], ['A', buildRpc], ['A', gamesRpc], ['A', buildRpc]])
  })
  await render()
  check('B saying NO_GAME would retire the pick, but its provisional transport never gets the reads', () => {
    assert.ok(sameFrame())
    assert.deepEqual(opens, ['A'])
  })

  pendingA = { [gamesRpc]: Promise.withResolvers(), [buildRpc]: Promise.withResolvers() }
  notice('held-across-confirmation')
  const stale = Promise.allSettled(verifying())
  bHasGame = true
  gateB.resolve(complete)
  const next = await replacing
  assert.equal(next.doctorTarget.route, routeB)
  pendingA[gamesRpc].resolve(emptyShelf)
  pendingA[buildRpc].resolve(removed)
  const discarded = await stale
  check('A metadata settling after B confirms is cancelled before the next render', () => {
    assert.ok(discarded.every(result => result.status === 'rejected'))
    assert.deepEqual(metadata.map(({ query }) => client.getQueryData(query.queryKey)), [shelf, build])
    assert.ok(sameFrame())
  })

  await render()
  await client.fetchQuery(options('gameBuildStatus'))
  await render()
  await client.fetchQuery(options('games'))
  await render()
  await fetchPlayer()
  for (const entry of metadata) {
    entry.query = options(entry.key)
    entry.observer.setOptions(entry.query)
  }
  const bFrame = frame()
  bHasGame = false
  await act(async () => { notice('confirmed-delete'); await Promise.all(verifying()) })
  await render()
  await fetchPlayer()
  check('confirmed removal on B clears the selection and opens the demo once', () => {
    assert.ok(bFrame && frame() !== bFrame)
    assert.equal(scenario.storage.emulatorGame, null)
    assert.deepEqual(readMethods.slice(-2), [['B', gamesRpc], ['B', buildRpc]])
    assert.deepEqual(opens, ['A', 'B', 'B'])
  })

  const formerShelf = scenario.fns.games
  pendingB = Promise.withResolvers()
  const acrossVisit = formerShelf()
  assert.deepEqual(readMethods.at(-1), ['B', gamesRpc])
  await act(async () => { scenario.connectionId = 'C' })
  pendingB.resolve(shelf)
  assert.equal(await acrossVisit, null)
  const calls = readMethods.length
  assert.equal(await formerShelf(), null)
  check('the former observer cannot dispatch or accept metadata after the host changes visits', () => {
    assert.equal(readMethods.length, calls)
  })
  for (const { stop } of metadata) stop()
  client.clear()
})
