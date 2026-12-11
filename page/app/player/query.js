// An active frame keeps its URL until an explicit open, handoff, or its ROM goes away, and its battery save is kept.
import { atom, createContext, host, useContext, useEffect, useMemo, useQuery, useQueryClient, useState, useValue } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_PLAYER } from '#app/rpc.js'
import { routingVisit } from '#app/routing.js'
import { afterSaves } from '#shared/player/live.js'
import { playableUpdate } from './stage.js'

let nextRequest = 0

// Surfaces inside Studio can keep their loaded query while the status request recovers.
export const PlayerRequestsAllowed = createContext(true)
export const StudioPlayerTarget = createContext({ key: null, actionsReady: true, canUseBackend: () => true })

const absent = atom(null)
const playerRecovery = atom(null)
const settledCount = query => query.state.dataUpdateCount + query.state.errorUpdateCount

async function recoverOpen(queryClient, query, id, { promise, expectedCount }, { target, isCurrent }) {
  // TanStack joins a pending first fetch even when it is asked to refetch. Wait for that fetch to
  // settle, then check whether this is still the failed open that the surface is observing.
  if (promise) await promise.catch(() => {})
  if (!isCurrent() || host.state.gateway.get() !== 'open' || !query.isActive() || settledCount(query) !== expectedCount
    || query.state.fetchStatus !== 'idle' || query.state.status === 'pending' || query.state.data?.url) return

  const params = { id }
  const timeout = 30_000
  await queryClient.fetchQuery({
    ...query.options,
    staleTime: 0,
    // Use the verified gateway route immediately, even if the renderer considers itself offline.
    networkMode: 'always',
    queryFn: () => target.route
      ? host.requestProfile(target.route, RPC_PLAYER, params, timeout)
      : host.request(RPC_PLAYER, params, timeout)
  }).catch(() => {}) // The player query shows the error if the second open also fails.
}

export function recoverPlayerOpens(queryClient, target, isCurrent) {
  const predicate = query => query.getObserversCount() > 0 && !query.state.data?.url
    && (query.state.fetchStatus !== 'idle' || query.state.status !== 'pending')
  const queries = queryClient.getQueryCache().findAll({ queryKey: [ID, 'player'], predicate })
  if (!queries.length) return

  // The observer may still be gated or about to change targets. Its effect accepts this retry
  // only if it still observes the same query after rendering the confirmed route.
  const attempts = new WeakMap(queries.map(query => [query, {
    promise: query.promise,
    expectedCount: settledCount(query) + Number(query.state.fetchStatus !== 'idle')
  }]))
  playerRecovery.set({ target, isCurrent, attempts })
}

function unavailable(game, playing) {
  const retained = playing?.buildId && game?.rom

  return Boolean(game) && !game.webExport && !retained
}

/** `opened` names the frame asked for (its target, game and reload): it changes once the frame it replaces kept its
 *  battery save. */
export function usePlayerQuery({ scope, id, reload, enabled, game, queryFn, followBuild = false, target = null, canRequest = true }) {
  const studioReady = useContext(PlayerRequestsAllowed)
  const requestAllowed = studioReady && canRequest
  const queryClient = useQueryClient()
  const recovery = useValue(playerRecovery)
  useValue(host.state.connectionId ?? absent)
  useValue(host.state.profile ?? absent)
  const visit = routingVisit()
  const [loaded, setLoaded] = useState(null)
  const [last, setLast] = useState(() => ({ target, visit, id, reload, enabled, empty: unavailable(game, null), key: ++nextRequest }))
  const [saved, setSaved] = useState(null)
  const playing = loaded?.key === last.key ? loaded : null
  const empty = unavailable(game, playing)
  const build = followBuild && requestAllowed ? playableUpdate(game, playing) : null
  // A new visit retires a pending open. Once mounted, Studio's verified target governs its frame.
  const changedVisit = last.visit !== visit && (!playing || (target === null && last.visit.connectionId !== visit.connectionId))
  const reopen = changedVisit || last.target !== target || last.id !== id || last.reload !== reload || last.enabled !== enabled || last.empty !== empty
    || (build && build !== last.build)
  const replacing = reopen && enabled && Boolean(playing) && saved !== last.key
  const request = reopen && !replacing ? { target, visit, id, reload, enabled, empty, build, key: ++nextRequest } : last

  if (request !== last) {
    setLast(request)
  }

  useEffect(() => {
    if (replacing) {
      afterSaves(() => setSaved(last.key))
    }
  }, [replacing, last.key, target, id, reload, build])

  const queryKey = useMemo(() => [ID, 'player', ...(scope ? [scope] : []), request.id, request.reload, request.key], [scope, request])
  const player = useQuery({
    queryKey,
    queryFn,
    enabled: enabled && requestAllowed,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false
  })
  const { url, buildId, romSha256, builtAt } = player.data ?? {}

  useEffect(() => {
    if (!enabled || !requestAllowed || !recovery) return
    const query = queryClient.getQueryCache().find({ queryKey, exact: true })
    const attempt = recovery.attempts.get(query)
    if (!attempt) return
    recovery.attempts.delete(query)
    void recoverOpen(queryClient, query, request.id, attempt, recovery)
  }, [enabled, requestAllowed, recovery, queryClient, queryKey, request.id])

  useEffect(() => {
    if (enabled && url) {
      setLoaded({ key: request.key, url, buildId, romSha256, builtAt })
    }
  }, [request.key, enabled, url, buildId, romSha256, builtAt])

  return { player, opened: `${request.target}:${request.id}:${request.reload}` }
}
