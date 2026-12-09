// Calls to the hermretro backend through the gateway, and the status / doctor queries.
import { atom, createContext, host, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { ID, STUDIO_PROFILE } from './ids.js'
import {
  activeProfile, ambientConnection, currentRouting, findRoute, readRouteStatus, readStudioRoute,
  routeRevisions, ROUTE_SCAN_EVERY_MS, routeStillPresent, routingVisit, StudioProfileMissing, studioTarget, watchRouting
} from './routing.js'
import { RPC_DOCTOR, RPC_GAMES, RPC_PLAYER, RPC_STATUS } from './rpc.js'

export const PlayerRouteConfirmed = createContext(() => true)

/** A rejected `host.request` (backend not loaded, unknown method, gateway down). */
export function describeRequestError(error) {
  const message = String(error?.message ?? error ?? '')
  const notLoaded = error?.code === -32601 || /-32601|unknown method|method not found/i.test(message)

  return { message, notLoaded }
}

const noIdentityState = atom(null)

function backendTarget(route, profile) {
  return route
    ? { route, profile, connectionId: route.connectionId ?? null }
    : { route: null, profile: activeProfile(), connectionId: ambientConnection() }
}

async function requestBackend(owner, method, params, timeoutMs, route = null, profile = null) {
  const target = backendTarget(route, profile)
  if (method === RPC_STATUS) {
    return { ...await readRouteStatus(owner, route, params, timeoutMs), profile, target }
  }
  const data = route ? await host.requestProfile(route, method, params, timeoutMs) : await host.request(method, params, timeoutMs)
  return { data, profile, target }
}

/** Call the plugin's backend: in the hermretro profile when there is one, else in the
 *  profile the app is on, else in any profile that has it. Resolves to `{ data, profile, target }`:
 *  the RPC answer, the routed profile or null, and the backend the request went to.
 *  callStudio and callStudioOnly (below) resolve to the answer itself. */
export function callBackend(method, params = {}, timeoutMs) {
  const owner = routingVisit()
  const discovery = owner.discovery
  return callDiscoveredBackend(owner, discovery, () => currentRouting() === discovery, method, params, timeoutMs)
}

function keepFallbackProbe(discovery, pending) {
  const probe = pending.then(found => {
    if (!found && discovery.scan === probe) discovery.scan = null
    return found
  })
  discovery.scan = probe
}

async function discoverFallback(owner, discovery, current, previous) {
  while (!discovery.selection?.route && current()) {
    if (!discovery.scan) {
      if (Date.now() - discovery.scannedAt < ROUTE_SCAN_EVERY_MS) return
      discovery.scannedAt = Date.now()
      keepFallbackProbe(discovery, findRoute(owner, () => currentRouting() === discovery))
    }
    const scan = discovery.scan
    const found = await scan
    if (!current() || !found || !discovery.scan) return
    if (discovery.scan !== scan) continue // Another waiter is already checking the next candidate.
    // A superseded caller can leave a successful probe for a later refetch to claim.
    if (!found.stillPresent()) {
      keepFallbackProbe(discovery, found.resume())
      continue
    }
    if (discovery.selection === previous) {
      discovery.scan = null
      discovery.selection = { route: found.route, profile: found.profile }
    }
    return
  }
}

async function callDiscoveredBackend(owner, discovery, current, method, params, timeoutMs) {
  const studio = discovery.selection
  if (studio?.profile === STUDIO_PROFILE) {
    try {
      return await requestBackend(owner, method, params, timeoutMs, studio.route, studio.profile)
    } catch (error) {
      if (!describeRequestError(error).notLoaded || !current() || discovery.selection !== studio) throw error
      discovery.selection = null
    }
  }

  const previous = discovery.selection
  try {
    const answer = await requestBackend(owner, method, params, timeoutMs)
    if (current() && answer.stillPresent?.() !== false) {
      if (discovery.selection === previous) discovery.selection = null
      if (method === RPC_STATUS && answer.data?.ok && !discovery.selection?.route) discovery.scan = null
    }
    return answer
  } catch (error) {
    if (!describeRequestError(error).notLoaded || !current()) throw error

    // Asking every profile is not free: do it on open and on Refresh (Setup's Check everything again,
    // the not-running panel), then only now and again.
    if (!discovery.selection?.route) {
      await discoverFallback(owner, discovery, current, previous)
      if (!current()) throw error
    }

    const fallback = discovery.selection
    if (!fallback?.route) throw error

    try {
      return await requestBackend(owner, method, params, timeoutMs, fallback.route, fallback.profile)
    } catch (inner) {
      if (describeRequestError(inner).notLoaded && current() && discovery.selection === fallback) {
        discovery.selection = null
      }

      throw inner
    }
  }
}

async function fetchStatus(owner, discovery, current, sessionId) {
  // `chat` only picks which conversation's project to report. It is deliberately not sent as
  // `session_id`: the gateway treats that as a session to authorize and rejects the whole call
  // (not_found) for a chat that has no live session yet, such as a new draft.
  const { data, profile, target, stillPresent, revision } = await callDiscoveredBackend(
    owner, discovery, current, RPC_STATUS, sessionId ? { chat: sessionId } : {}
  )
  if (!current()) return null

  // Answered by the profile the plugin was installed into, and the dedicated profile has since
  // been made: move over to it.
  if (stillPresent() && data?.ok && data.profile && !data.profile.is_studio && data.profile.studio?.installed &&
    discovery.selection?.profile !== STUDIO_PROFILE) {
    // The first candidate and its continuations belong to the same lookup. A refetch can
    // join while the next studio is being checked after the previous one was deleted.
    const adoption = discovery.adoption ??= {
      first: readStudioRoute(owner, () => currentRouting() === discovery),
      waiters: 0
    }
    adoption.waiters++
    let studio
    try {
      studio = await adoption.first
      while (current() && studio && !studio.stillPresent()) studio = await studio.resume()
    } finally {
      adoption.waiters--
      if (adoption.waiters === 0) discovery.adoption = null
    }
    if (!current()) return null

    if (studio?.stillPresent()) {
      if (discovery.selection?.profile !== STUDIO_PROFILE) {
        discovery.scan = null
        discovery.selection = { route: studio.route, profile: STUDIO_PROFILE }
      }
      if (discovery.selection.route === studio.route) {
        return {
          data: { ...studio.data, via_profile: STUDIO_PROFILE, doctorTarget: backendTarget(studio.route, STUDIO_PROFILE) },
          stillPresent: studio.stillPresent,
          revision: studio.revision
        }
      }
    }
  }

  const status = profile ? { ...data, via_profile: profile } : data
  return { data: status?.ok ? { ...status, doctorTarget: target } : status, stillPresent, revision }
}

export const STATUS_QUERY = [ID, 'status']
export const DOCTOR_QUERY = [ID, 'doctor']

let statusClient

function statusTargetPresent(owner, data) {
  return !data?.doctorTarget || routeStillPresent(owner, data.doctorTarget.route, data.routeRevision)
}

export function statusMatchesSelection(owner, target) {
  const selection = owner.discovery.selection
  if (!selection?.route) {
    return !target.route && target.profile === owner.profile && target.connectionId === owner.connectionId
  }
  return Boolean(target.route) && target.profile === selection.profile &&
    (target.connectionId ?? owner.connectionId) === (selection.route.connectionId ?? owner.connectionId)
}

export function startBackend(ctx) {
  watchRouting(ctx, owner => {
    // Includes queries paused before their query function starts. Cancel now so a return to this
    // exact key can start a fresh request while the previous transport is still settling.
    void statusClient?.cancelQueries({
      queryKey: STATUS_QUERY,
      predicate: ({ queryKey }) => queryKey[3] === owner.profile && queryKey[4] === owner.connectionId
    })
  })
  const stopRevising = routeRevisions.listen(() => {
    void statusClient?.invalidateQueries({
      queryKey: STATUS_QUERY,
      predicate: ({ queryKey, state }) => !statusTargetPresent({ profile: queryKey[3], connectionId: queryKey[4] }, state?.data)
    }, { cancelRefetch: false })
  })
  ctx.onDispose?.(() => {
    stopRevising()
    statusClient = undefined
  })
}

function cancelQuery({ client, queryKey, signal }) {
  if (!signal.aborted) void client.cancelQueries({ queryKey, exact: true })
}

async function fetchStatusForQuery(query, sessionId, profile, connectionId) {
  const owner = routingVisit()
  if (owner.profile !== profile || owner.connectionId !== connectionId) {
    cancelQuery(query) // A host refetch can run an outgoing observer before React updates its key.
    return null
  }

  const discovery = owner.discovery
  const cached = query.client.getQueryCache?.().find?.({ queryKey: query.queryKey, exact: true })
  const request = cached?.promise
  // An invalidation can replace a refetch within this visit. Track the actual fetch without
  // consuming its signal, which would cancel reuse when the page is temporarily unmounted.
  const current = () => currentRouting() === discovery &&
    (!request || (cached.promise === request && cached.state.fetchStatus === 'fetching'))
  while (current()) {
    const status = await fetchStatus(owner, discovery, current, sessionId)
    if (!current() || !status) return null
    // A deleted transport no longer owns this result. Let callers sharing the key await the next backend.
    if (status.stillPresent()) {
      return status.data?.ok ? { ...status.data, routeVisit: owner.stamp, routeRevision: status.revision } : status.data
    }
  }
  return null
}

export async function fetchWhileCurrent(query, current, fetch) {
  // Read the signal only when cancelling, so a same-gateway revisit can reuse the pending request.
  if (!current()) {
    cancelQuery(query)
    return null
  }
  try {
    const data = await fetch()
    return current() ? data : null
  } finally {
    if (!current()) cancelQuery(query)
  }
}

async function fetchDoctor(target, query) {
  if (target?.route) {
    return host.requestProfile(target.route, RPC_DOCTOR, {}, 60_000)
  }
  if (!target) {
    throw new Error('The toolchain profile is unavailable.')
  }
  return fetchWhileCurrent(query, () => target.profile === activeProfile() && target.connectionId === ambientConnection(),
    () => host.request(RPC_DOCTOR, {}, 60_000))
}

// A doctor call starts a worker. Reopening a ready studio within a minute can reuse its check.
export function doctorQueryOptions(data, profile = activeProfile()) {
  const target = data?.doctorTarget

  return {
    queryKey: [...DOCTOR_QUERY, target?.profile ?? data?.via_profile ?? data?.profile?.name ?? profile,
      target?.connectionId ?? null, data?.deps?.toolchain_root, data?.deps?.engine_root, data?.engine?.version],
    queryFn: query => fetchDoctor(target, query),
    staleTime: query => query.state.status === 'success' && query.state.data?.ok && query.state.data.missing_required?.length === 0 ? 60_000 : 0,
    retry: false
  }
}

/** The newest status answer on this connection and profile, whichever chat was focused, when it was a good one: what
 *  the shell draws with while the focused chat's own read is under way. */
function lastStatus(client, profile, connectionId) {
  const settled = ({ state }) => Math.max(state.dataUpdatedAt, state.errorUpdatedAt)
  const newest = client.getQueryCache().findAll({ queryKey: STATUS_QUERY })
    .filter(({ queryKey }) => queryKey[3] === profile && queryKey[4] === connectionId)
    .sort((a, b) => settled(b) - settled(a))[0]?.state
  return newest?.status === 'success' && newest.data?.ok ? newest.data : undefined
}

export function useBackend({ fast, pollDoctor, enabled = true }) {
  const client = useQueryClient()
  useEffect(() => { statusClient = client }, [client])
  const gateway = useValue(host.state.gateway)
  useValue(host.state.connectionId ?? noIdentityState)
  useValue(host.state.profile ?? noIdentityState)
  useValue(routeRevisions)
  const owner = routingVisit()
  const { connectionId, profile } = owner
  const sessionId = useValue(host.state.focusedSessionId)
  const connected = gateway === 'open'
  const isCurrentGateway = () => owner === routingVisit()

  const status = useQuery({
    queryKey: [...STATUS_QUERY, sessionId ?? null, profile, connectionId],
    queryFn: query => fetchStatusForQuery(query, sessionId, profile, connectionId),
    enabled: enabled && connected,
    // Cheap and passive. Poll quickly during setup so a finished step is noticed at once.
    refetchInterval: fast ? 4_000 : 30_000,
    staleTime: 2_000,
    placeholderData: () => lastStatus(client, profile, connectionId),
    retry: false
  })

  const data = status.data
  const statusOk = Boolean(data?.ok)
  const target = data?.doctorTarget
  // Refresh may select a candidate before its status has settled. Check the actual transport
  // at dispatch as an outgoing observer can still hold the status for the previous selection.
  const canOpenPlayer = () => isCurrentGateway() && enabled && connected && statusOk && !status.isError && statusTargetPresent(owner, data) &&
    (!target || (statusMatchesSelection(owner, target) && (data.routeVisit === owner.stamp || Boolean(target.route))))
  const targetReady = Boolean(target && statusTargetPresent(owner, data) &&
    (target.route || (target.connectionId === connectionId && target.profile === profile)))

  const doctor = useQuery({
    ...doctorQueryOptions(status.data, profile),
    enabled: enabled && connected && statusOk && !status.isError && targetReady,
    refetchInterval: pollDoctor ? 8_000 : false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false
  })

  let backend = 'checking'

  if (!connected) {
    backend = 'offline'
  } else if (status.isError) {
    // Not loaded in any profile, versus loaded but the call itself failed.
    backend = describeRequestError(status.error).notLoaded ? 'unavailable' : 'failed'
  } else if (status.data && !status.data.ok) {
    backend = 'error'
  } else if (statusOk) {
    backend = 'ok'
  }

  return { backend, canOpenPlayer, connected, doctor, gateway, isCurrentGateway, status }
}

/** The newer studio RPCs go to the backend that answered `status`, without a profile scan: a
 *  backend that predates them answers -32601, which the pages report as "needs an update".
 *  Resolves to the RPC's answer itself (`await callStudio(RPC_GAMES)` is the games list), not `{ data }`. */
export async function callStudio(method, params = {}, timeoutMs) {
  const route = currentRouting().selection?.route
  return route ? host.requestProfile(route, method, params, timeoutMs) : host.request(method, params, timeoutMs)
}

/** Host invalidation can invoke the outgoing player query before React applies its new visit. */
export function studioPlayerRequest(id, canOpenPlayer) {
  const owner = routingVisit()
  return query => {
    if (owner !== routingVisit() || !canOpenPlayer()) {
      cancelQuery(query)
      return null
    }
    return callStudio(RPC_PLAYER, { id }, 30_000)
  }
}

export async function readGamesShelf(request = callStudio, { catalog = false } = {}) {
  const data = await request(RPC_GAMES, catalog ? { summary: true, catalog: true } : { summary: true })

  if (data?.ok !== true || !Array.isArray(data.games)) {
    throw new Error(data?.error || 'The games list could not be read.')
  }

  return data
}

/** RPCs that read or bind a profile's conversations (build, builds, build_restore, asset*), or read its plugin
 *  data folder (host._data_dir(), one per profile: the history snapshots builds/build_restore list and restore,
 *  the asset versions and saved frames asset* read). Chosen by what the handler reads, not by the feature or page
 *  the RPC belongs to: one that answers the same from any profile with the plugin (games, player, captures: the
 *  shared hermretro home; games' chat titles are best effort) uses callStudio. Goes to the hermretro profile only
 *  (studioTarget(): its route, or the app itself when the app is on that profile), like the Build chats
 *  themselves, never whichever profile answered `status`; StudioProfileMissing otherwise. Resolves to the RPC's
 *  answer itself, like callStudio. */
export async function callStudioOnly(method, params = {}, timeoutMs) {
  const target = studioTarget()

  if (!target) {
    throw new StudioProfileMissing()
  }

  return target.route ? host.requestProfile(target.route, method, params, timeoutMs) : host.request(method, params, timeoutMs)
}

export function studioError(error, what) {
  const { message, notLoaded } = describeRequestError(error)

  return notLoaded
    ? `This hermretro backend cannot ${what} yet. Update the plugin in the profile it runs in.`
    : message || 'Unknown error'
}
