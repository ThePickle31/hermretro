// An active frame keeps its URL until an explicit open, handoff, or its ROM goes away.
import { atom, createContext, host, useContext, useEffect, useQuery, useState, useValue } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_PLAYER } from '#app/rpc.js'
import { routingVisit } from '#app/routing.js'
import { playableUpdate } from './stage.js'

let nextRequest = 0

// Surfaces inside Studio can keep their loaded query while the status request recovers.
export const PlayerRequestsAllowed = createContext(true)
export const StudioPlayerTarget = createContext({ key: null, actionsReady: true, canUseBackend: () => true })

const absent = atom(null)

async function recoverOpen(queryClient, query, target, isCurrentGateway) {
  if (query.state.data?.url) return
  const settledCount = () => query.state.dataUpdateCount + query.state.errorUpdateCount
  const pending = query.state.fetchStatus !== 'idle'
  const expectedCount = settledCount() + Number(pending)

  // TanStack joins a pending first fetch even when it is asked to refetch. Wait for that fetch to
  // settle, then check whether this is still the failed open that the surface is observing.
  if (pending) await query.promise?.catch(() => {})
  if (!isCurrentGateway() || host.state.gateway.get() !== 'open' || !query.isActive() || settledCount() !== expectedCount
    || query.state.fetchStatus !== 'idle' || query.state.status === 'pending' || query.state.data?.url) return

  const params = { id: query.meta.playerId }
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

export function recoverPlayerOpens(queryClient, target, isCurrentGateway) {
  // Status can settle before React enables the observer again. Keep its pending open eligible.
  const predicate = query => query.isActive() || (query.getObserversCount() > 0 && query.state.fetchStatus !== 'idle')
  for (const query of queryClient.getQueryCache().findAll({ queryKey: [ID, 'player'], predicate })) {
    void recoverOpen(queryClient, query, target, isCurrentGateway)
  }
}

function unavailable(game, playing) {
  const retained = playing?.buildId && game?.rom

  return Boolean(game) && !game.webExport && !retained
}

export function usePlayerQuery({ scope, id, reload, enabled, game, queryFn, followBuild = false, target = null, canRequest = true }) {
  const studioReady = useContext(PlayerRequestsAllowed)
  const requestAllowed = studioReady && canRequest
  useValue(host.state.connectionId ?? absent)
  useValue(host.state.profile ?? absent)
  const visit = routingVisit()
  const [loaded, setLoaded] = useState(null)
  const [last, setLast] = useState(() => ({ target, visit, id, reload, enabled, empty: unavailable(game, null), key: ++nextRequest }))
  const playing = loaded?.key === last.key ? loaded : null
  const empty = unavailable(game, playing)
  const build = followBuild && requestAllowed ? playableUpdate(game, playing) : null
  // A new visit retires a pending open. Once mounted, Studio's verified target governs its frame.
  const changedVisit = last.visit !== visit && (!playing || (target === null && last.visit.connectionId !== visit.connectionId))
  const reopen = changedVisit || last.target !== target || last.id !== id || last.reload !== reload || last.enabled !== enabled || last.empty !== empty
    || (build && build !== last.build)
  const request = reopen ? { target, visit, id, reload, enabled, empty, build, key: ++nextRequest } : last

  if (reopen) {
    setLast(request)
  }

  const player = useQuery({
    queryKey: [ID, 'player', ...(scope ? [scope] : []), id, reload, request.key],
    queryFn,
    meta: { playerId: id },
    enabled: enabled && requestAllowed,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false
  })
  const { url, buildId, romSha256, builtAt } = player.data ?? {}

  useEffect(() => {
    if (enabled && url) {
      setLoaded({ key: request.key, url, buildId, romSha256, builtAt })
    }
  }, [request.key, enabled, url, buildId, romSha256, builtAt])

  return player
}
