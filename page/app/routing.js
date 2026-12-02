// Which Hermes profile answers for hermretro, and how the page finds it.
import { host } from '#sdk'
import { STUDIO_PROFILE } from './ids.js'
import { RPC_STATUS } from './rpc.js'

let visit
let cancelStatus
let deletionRevision = 0
const knownRoutes = new Map()
const deletions = new Map()

function newDiscovery(selection = null, scannedAt = 0, ambientStudio = false) {
  return { selection, scannedAt, ambientStudio, scan: null, adoption: null }
}

export function activeProfile() {
  try {
    return host.state.profile?.get?.() ?? null
  } catch {
    return null
  }
}

export const ambientConnection = () => host.activeConnectionId?.() ?? host.state.connectionId?.get() ?? null

// Sample the host at each use as its own listeners can refetch before ours are notified.
export function routingVisit() {
  const connectionId = ambientConnection()
  const profile = activeProfile()

  if (visit?.connectionId !== connectionId || visit?.profile !== profile) {
    const previous = visit
    const key = JSON.stringify([connectionId, profile])
    if (previous) {
      const selection = previous.discovery.selection
      // Cached status can be used before rediscovery. Keep its route only when the descriptor names the same source.
      if (previous.connectionId && selection?.route?.connectionId === previous.connectionId) {
        knownRoutes.set(previous.key, selection)
      } else {
        knownRoutes.delete(previous.key)
      }
    }

    visit = { connectionId, profile, key, stamp: Symbol(), discovery: newDiscovery(knownRoutes.get(key)) }
    if (previous) cancelStatus?.(previous)
  }

  return visit
}

export function watchRouting(ctx, cancel) {
  cancelStatus = cancel
  const stopConnection = host.state.connectionId?.listen?.(routingVisit)
  const stopProfile = host.state.profile?.listen?.(routingVisit)

  ctx.onDispose?.(() => {
    stopConnection?.()
    stopProfile?.()
    const previous = visit
    visit = undefined
    cancelStatus = undefined
    knownRoutes.clear()
    deletions.clear()
    if (previous) cancel(previous)
  })
}

export const currentRouting = () => routingVisit().discovery

/** Supersede a pending discovery and forget the found route for this visit. */
export function forgetRoute({ owner = routingVisit(), rescan = false } = {}) {
  if (owner !== routingVisit()) return null

  const { ambientStudio, scannedAt } = owner.discovery
  owner.discovery = newDiscovery(null, rescan ? 0 : scannedAt, ambientStudio)
  cancelStatus?.(owner)
  return owner.discovery
}

const routeKey = (connectionId, profile) => JSON.stringify([connectionId ?? 'local', profile])

/** A route can be discovered again after deletion. Only work started before it is stale. */
export function routeGuard(owner, route, revision = deletionRevision) {
  const key = routeKey(route?.connectionId ?? owner.connectionId, routeProfile(route) ?? owner.profile)
  return () => (deletions.get(key) ?? 0) <= revision
}

export function forgetDeletedStudio(owner, route) {
  const active = routingVisit()
  const key = routeKey(route?.connectionId ?? owner.connectionId, routeProfile(route) ?? STUDIO_PROFILE)
  deletions.set(key, ++deletionRevision)

  const matches = (selection, ambientConnectionId) => selection?.route &&
    routeKey(selection.route.connectionId ?? ambientConnectionId, selection.profile) === key

  for (const [visitKey, selection] of knownRoutes) {
    if (matches(selection)) knownRoutes.delete(visitKey)
  }
  const discovery = active.discovery
  if (matches(discovery.selection, active.connectionId)) discovery.selection = null
  discovery.scannedAt = 0 // The roster changed. Let the next scan run as soon as it is needed.
}

/** Thrown by anything that must run in the hermretro profile when that profile is not ready. */
export class StudioProfileMissing extends Error {
  constructor() {
    super('The hermretro profile is not set up. Repair it from the Build page or Setup.')
    this.code = 'STUDIO_PROFILE_MISSING'
  }
}

/** Where Build chats, game chats and prompts go: only the hermretro profile. */
export function studioTarget() {
  const { selection, ambientStudio } = currentRouting()
  if (selection?.profile === STUDIO_PROFILE) return selection

  return ambientStudio || activeProfile() === STUDIO_PROFILE ? { route: null, profile: null } : null
}

export const ROUTE_SCAN_EVERY_MS = 30_000

export function routeProfile(route) {
  return typeof route === 'string' ? route : (route?.targetProfile ?? route?.profile ?? null)
}

async function profileRoutes(owner, current) {
  if (typeof host.profileRoutes !== 'function' || typeof host.requestProfile !== 'function') return []

  const routes = (await host.profileRoutes().catch(() => [])) ?? []
  if (!current()) return []

  // Try the dedicated profile first and prefer the active source among equivalent routes.
  const rank = route => Number(routeProfile(route) === STUDIO_PROFILE) * 2
    + Number(Boolean(owner.connectionId) && route?.connectionId === owner.connectionId)
  return [...routes].sort((a, b) => rank(b) - rank(a))
}

export async function findRoute(owner, current) {
  const revision = deletionRevision
  const routes = await profileRoutes(owner, current)

  for (const route of routes) {
    if (!current()) break
    if ((route?.profile ?? routeProfile(route)) === owner.profile &&
      (!owner.connectionId || !route?.connectionId || route.connectionId === owner.connectionId)) {
      continue // already asked, through the ambient connection
    }

    const stillPresent = routeGuard(owner, route, revision)
    if (!stillPresent()) continue

    try {
      const data = await host.requestProfile(route, RPC_STATUS, {})

      if (stillPresent() && data && typeof data === 'object' && 'ok' in data) {
        return { route, profile: routeProfile(route), stillPresent }
      }
    } catch {
      // not on in that profile, or its backend is not reachable right now
    }
  }

  return null
}

/** Read the dedicated profile's status before choosing it. */
export async function readStudioRoute(owner, current) {
  const revision = deletionRevision
  const routes = await profileRoutes(owner, current)
  const route = routes.find(candidate => routeProfile(candidate) === STUDIO_PROFILE && routeGuard(owner, candidate, revision)())

  if (!route || !current()) return null

  const stillPresent = routeGuard(owner, route, revision)
  try {
    const data = await host.requestProfile(route, RPC_STATUS, {})
    if (stillPresent() && data?.ok && data.profile?.is_studio) return { data, route, stillPresent }
  } catch {
    // created, but its backend is not up yet: asked again on the next poll
  }

  return null
}
