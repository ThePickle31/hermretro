import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { runScenario } from './harness.mjs'

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))

await runScenario(async ({ act, scenario, render, check, answered, click, complete, doctor, tab }) => {
  const statusRpc = 'plugin.hermretro.status'
  const playerRpc = 'plugin.hermretro.player'
  const gamesRpc = 'plugin.hermretro.games'
  const missing = () => Object.assign(new Error('unknown method'), { code: -32601 })
  const route = connectionId => ({ connectionId, profile: 'hermretro', targetProfile: 'hermretro' })
  const ambient = installed => ({ ...complete, profile: { name: 'default', is_studio: false, studio: { installed } } })
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
  const options = () => ({ ...scenario.queries.findLast(item => item.key === 'status'), queryFn: scenario.fns.status, staleTime: 0 })
  const switchTo = (id, profile = 'default') => act(async () => {
    scenario.connectionId = id
    scenario.appProfile = profile
  })
  let didCall
  let outgoingRoute
  let pending
  let pendingMethod
  let replies

  scenario.queryClient = client
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.doctor = answered(doctor([]))
  scenario.status = key => {
    const result = client.getQueryData(key)
    return result && answered(result)
  }
  scenario.byMethod['plugin.hermretro.doctor'] = doctor([])
  scenario.byMethod[gamesRpc] = scenario.byMethod[playerRpc] = () => { throw new Error('Unexpected ambient player or games request') }
  scenario.requestProfileHook = (target, method) => {
    if (method === statusRpc && target === outgoingRoute && pendingMethod === 'routed') {
      didCall.resolve()
      return pending.promise
    }
    if (method === statusRpc) return { ...complete, resolvedBy: target.connectionId }
    if (method === playerRpc || method === gamesRpc) {
      replies.push([method, target])
      return { ok: true, games: [], url: 'https://player.invalid/' }
    }
    return doctor([])
  }
  const expectRoute = async (label, target) => {
    await render()
    replies = []
    await scenario.fns.games()
    await scenario.fns.player()
    check(label, () => assert.deepEqual(replies, [[gamesRpc, target], [playerRpc, target]]))
  }

  for (const outcome of ['ambient success', 'routed failure', 'studio adoption', 'fallback probe', 'profile switch']) {
    outgoingRoute = route(outcome + ' / first')
    const incomingRoute = route(outcome === 'profile switch' ? outgoingRoute.connectionId : outcome + ' / second')
    await switchTo(outgoingRoute.connectionId)
    scenario.routes = [outgoingRoute]
    scenario.byMethod[statusRpc] = ambient(outcome === 'routed failure')
    pendingMethod = null
    await render()
    const oldOptions = options()
    const cached = await client.fetchQuery(oldOptions)
    didCall = Promise.withResolvers()
    pending = Promise.withResolvers()
    pendingMethod = ['routed failure', 'studio adoption', 'fallback probe'].includes(outcome) ? 'routed' : 'ambient'
    scenario.byMethod[statusRpc] = () => {
      if (outcome === 'fallback probe') throw missing()
      if (outcome === 'studio adoption') return ambient(true)
      if (pendingMethod === 'ambient') {
        didCall.resolve()
        return pending.promise
      }
      return ambient(false)
    }
    const oldFetch = client.fetchQuery(oldOptions)
    await didCall.promise

    await switchTo(incomingRoute.connectionId, outcome === 'profile switch' ? 'work' : 'default')
    scenario.byMethod[statusRpc] = ambient(true)
    // The roster can list the outgoing source's same-named studio first.
    scenario.routes = outcome === 'profile switch' ? [incomingRoute] : [outgoingRoute, incomingRoute]
    await render()
    const selected = await client.fetchQuery(options())
    assert.equal(selected.via_profile, 'hermretro')
    assert.equal(selected.doctorTarget.route, incomingRoute)
    assert.deepEqual(await oldFetch, cached)
    await act(async () => {
      if (outcome === 'routed failure') pending.reject(missing())
      else pending.resolve(pendingMethod === 'ambient' ? ambient(true) : complete)
    })
    await expectRoute('late ' + outcome + ' keeps the incoming studio route', incomingRoute)
  }

  pendingMethod = null
  for (const recovered of [false, true]) {
    const connection = recovered ? 'recovered home' : 'fallback home'
    await switchTo(connection)
    scenario.byMethod[statusRpc] = ambient(false)
    await render()
    const fallbackOptions = options()
    await client.fetchQuery(fallbackOptions)
    const remoteStudio = route('fallback remote')
    const ordinary = { ...route(connection), profile: 'work', targetProfile: 'work' }
    scenario.routes = [ordinary, remoteStudio]
    const fallbackProbe = Promise.withResolvers()
    const probeStarted = Promise.withResolvers()
    const replacementAmbient = Promise.withResolvers()
    const normalRequest = scenario.requestProfileHook
    const tried = []
    scenario.requestProfileHook = (target, method, params) => {
      if (method === statusRpc) {
        tried.push(target)
        if (tried.length === 1) {
          probeStarted.resolve()
          return fallbackProbe.promise
        }
      }
      return normalRequest(target, method, params)
    }
    scenario.byMethod[statusRpc] = () => { throw missing() }
    const fallbackObserver = new QueryObserver(client, fallbackOptions)
    const superseded = fallbackObserver.refetch()
    await probeStarted.promise
    scenario.byMethod[statusRpc] = () => replacementAmbient.promise
    const replacement = fallbackObserver.refetch()
    await act(async () => fallbackProbe.resolve(complete))
    if (recovered) {
      const releases = { ok: true, releases: [] }
      scenario.byMethod['plugin.hermretro.releases'] = releases
      assert.deepEqual(await scenario.fns.releases(), releases)
      replacementAmbient.resolve(ambient(false))
    } else {
      replacementAmbient.reject(missing())
    }
    const selectedByReplacement = await replacement
    await superseded

    if (recovered) {
      assert.equal(selectedByReplacement.data?.via_profile, undefined)
      assert.deepEqual(tried, [remoteStudio])
      scenario.routes = [ordinary]
      scenario.byMethod[statusRpc] = () => { throw missing() }
      const now = Date.now
      Date.now = () => now() + 31_000
      try {
        const rescanned = await fallbackObserver.refetch()
        check('healthy ambient status retires the unused probe even after releases also answers', () => {
          assert.deepEqual(tried, [remoteStudio, ordinary, ordinary])
          assert.equal(rescanned.data?.doctorTarget.route, ordinary)
        })
      } finally {
        Date.now = now
      }
    } else {
      check('a replacement refetch can claim the studio probe before trying an ordinary profile', () => {
        assert.deepEqual(tried, [remoteStudio, remoteStudio])
        assert.equal(selectedByReplacement.data?.doctorTarget.route, remoteStudio)
      })
    }
    scenario.requestProfileHook = normalRequest
  }

  const a = route('round trip A')
  const b = route('round trip B')
  await switchTo(a.connectionId)
  scenario.byMethod[statusRpc] = ambient(false)
  await render()
  const first = options()
  const cachedStatus = await client.fetchQuery(first)
  await render()
  await tab('Emulator')
  const oldPlayer = scenario.fns.player
  const before = Promise.withResolvers()
  scenario.byMethod[statusRpc] = () => before.promise
  const stale = client.fetchQuery(first)
  // No render or A1 settlement between switching away and returning to an equal key.
  await act(async () => {
    scenario.connectionId = b.connectionId
    scenario.connectionId = a.connectionId
  })
  assert.deepEqual(await stale, cachedStatus)
  await render()
  const player = () => scenario.queries.findLast(query => query.key === 'player')
  scenario.calls.length = 0
  await oldPlayer()
  check('cached ambient status and the outgoing observer cannot start a player when returning to A', () => {
    assert.equal(player().enabled, false)
    assert.deepEqual(scenario.calls, [])
  })
  scenario.routes = [b, a]
  scenario.byMethod[statusRpc] = ambient(true)
  const updated = await client.fetchQuery(first)
  assert.equal(updated.doctorTarget.route, a)
  await act(async () => before.resolve(ambient(false)))
  await render()
  check('the new visit enables player after its studio answers', () => assert.equal(player().enabled, true))
  await expectRoute('a late A1 reply leaves A2 status and RPCs on the returned studio', a)
  assert.deepEqual(client.getQueryData(first.queryKey), updated)

  await switchTo(b.connectionId)
  await switchTo(a.connectionId)
  await expectRoute('cached A status can use its verified route before the return poll completes', a)

  // A same-visit status query can outlive removal of its last observer. Explicit refresh supersedes it.
  await render()
  await tab('Games')
  const observer = new QueryObserver(client, options())
  const held = Promise.withResolvers()
  const attempted = Promise.withResolvers()
  const oldHook = scenario.requestProfileHook
  scenario.requestProfileHook = (target, method, params) => {
    if (target === a && method === statusRpc) {
      attempted.resolve()
      return held.promise
    }
    return oldHook(target, method, params)
  }
  let refreshed
  scenario.status = () => ({ ...observer.getCurrentResult(), refetch: () => {
    refreshed = observer.refetch({ cancelRefetch: false })
    return refreshed
  } })
  await render()
  scenario.calls.length = 0
  const leave = observer.subscribe(() => {})
  await attempted.promise
  leave()
  const rejoin = observer.subscribe(() => {})
  check('rejoining a pending status fetch on the same visit issues one transport request', () => {
    assert.deepEqual(scenario.calls, [['requestProfile', 'hermretro', statusRpc]])
  })
  scenario.requestProfileHook = oldHook
  const priorShelf = scenario.fns.games
  const refreshedRoute = { ...a, label: 'Refreshed route' }
  scenario.routes = [refreshedRoute]
  await click('Check studio connection')
  assert.ok(refreshed, 'explicit refresh starts despite the older status RPC still pending')
  assert.deepEqual((await refreshed).data.doctorTarget.route, refreshedRoute)
  replies = []
  await priorShelf()
  check('a previous observer can read from the refreshed descriptor for its verified backend', () => {
    assert.deepEqual(replies, [[gamesRpc, refreshedRoute]])
  })
  await act(async () => held.reject(missing()))
  await expectRoute('explicit refresh chooses the new studio before the old status transport settles', refreshedRoute)
  rejoin()
  client.clear()
})
