// Which Hermes profile answers for hermretro, and how the page finds it.
import { atom, host } from '#sdk'
import { STUDIO_PROFILE } from './ids.js'
import { RPC_STATUS } from './rpc.js'

let visit
let cancelStatus
export const routeRevisions = atom(0)
const knownRoutes = new Map()
const routeReads = new Map()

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
    for (const { pending } of routeReads.values()) {
      for (const retire of pending) retire()
    }
    routeReads.clear()
    if (previous) cancel(previous)
  })
}

export const currentRouting = () => routingVisit().discovery

export function currentDescriptor(target) {
  // Rediscovery can replace the descriptor for the same query key before the shelf renders again.
  const selected = currentRouting().selection
  const sameTarget = target?.route && selected?.profile === target.profile &&
    (selected.route?.connectionId ?? null) === target.connectionId
  return sameTarget ? selected.route : target?.route
}

/** Supersede a pending discovery and forget the found route for this visit. */
export function forgetRoute({ owner = routingVisit(), rescan = false } = {}) {
  if (owner !== routingVisit()) return null

  const { ambientStudio, scannedAt } = owner.discovery
  owner.discovery = newDiscovery(null, rescan ? 0 : scannedAt, ambientStudio)
  cancelStatus?.(owner)
  return owner.discovery
}

const routeKey = (connectionId, profile) => JSON.stringify([connectionId ?? 'local', profile])
const targetRouteKey = (owner, route) => routeKey(route?.connectionId ?? owner.connectionId, routeProfile(route) ?? owner.profile)
const deletedAfter = (key, revision) => (routeReads.get(key)?.deletedAt ?? 0) > revision
export const routeStillPresent = (owner, route, revision = 0) => !deletedAfter(targetRouteKey(owner, route), revision)

/** Retire a status read at deletion even when the transport has yet to settle. */
export async function readRouteStatus(owner, route, params = {}, timeoutMs, revision = routeRevisions.get()) {
  const key = targetRouteKey(owner, route)
  const stillPresent = () => !deletedAfter(key, revision)
  if (!stillPresent()) return { stillPresent, revision }

  const entry = routeReads.get(key) ?? { deletedAt: 0, pending: new Set() }
  routeReads.set(key, entry)
  const { promise: retired, resolve: retire } = Promise.withResolvers()
  entry.pending.add(retire)
  let data

  try {
    const request = route ? host.requestProfile(route, RPC_STATUS, params, timeoutMs) : host.request(RPC_STATUS, params, timeoutMs)
    data = await Promise.race([request, retired])
  } catch (error) {
    if (stillPresent()) throw error
  } finally {
    entry.pending.delete(retire)
    if (!entry.deletedAt && !entry.pending.size && routeReads.get(key) === entry) routeReads.delete(key)
  }
  return { data, stillPresent, revision }
}

export function forgetDeletedStudio(owner, route) {
  const active = routingVisit()
  const key = routeKey(route?.connectionId ?? owner.connectionId, routeProfile(route) ?? STUDIO_PROFILE)
  const entry = routeReads.get(key) ?? { deletedAt: 0, pending: new Set() }
  entry.deletedAt = routeRevisions.get() + 1
  routeReads.set(key, entry)

  const matches = (selection, ambientConnectionId) => selection?.route &&
    routeKey(selection.route.connectionId ?? ambientConnectionId, selection.profile) === key

  for (const [visitKey, selection] of knownRoutes) {
    if (matches(selection)) knownRoutes.delete(visitKey)
  }
  const discovery = active.discovery
  if (matches(discovery.selection, active.connectionId)) discovery.selection = null
  discovery.scannedAt = 0 // The roster changed. Let the next scan run as soon as it is needed.
  for (const retire of entry.pending) retire()
  routeRevisions.set(entry.deletedAt)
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

async function* probeRoutes(owner, current, studioOnly) {
  const startedAt = routeRevisions.get()
  const attempted = new Set()
  while (current()) {
    const revision = routeRevisions.get()
    const routes = await profileRoutes(owner, current)
    const candidates = studioOnly
      ? routes.filter(route => routeProfile(route) === STUDIO_PROFILE)
      : routes.filter(route => (route?.profile ?? routeProfile(route)) !== owner.profile ||
        (owner.connectionId && route?.connectionId && route.connectionId !== owner.connectionId))

    for (const route of candidates) {
      if (!current()) return
      const key = targetRouteKey(owner, route)
      if (attempted.has(key)) continue
      attempted.add(key)
      try {
        const { data, stillPresent } = await readRouteStatus(owner, route, {}, undefined, startedAt)
        const usable = studioOnly ? data?.ok && data.profile?.is_studio :
          data && typeof data === 'object' && 'ok' in data
        if (stillPresent() && usable) {
          yield { data, route, profile: routeProfile(route), stillPresent, revision: startedAt }
        }
      } catch {
        // This profile is not reachable right now.
      }
      // A studio that still exists but is starting is checked again on the next poll.
      if (studioOnly && !deletedAfter(key, startedAt)) return
    }
    // Only reread when a candidate in this snapshot was deleted while we were looking.
    if (!candidates.some(route => deletedAfter(targetRouteKey(owner, route), revision))) return
  }
}

async function nextCandidate(probes) {
  const { value } = await probes.next()
  if (!value) return null

  let next
  return { ...value, resume: () => (next ??= nextCandidate(probes)) }
}

export function findRoute(owner, current) {
  return nextCandidate(probeRoutes(owner, current, false))
}

/** Read the dedicated profile's status before choosing it. */
export function readStudioRoute(owner, current) {
  return nextCandidate(probeRoutes(owner, current, true))
}
