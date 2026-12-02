import { atom, host, useLayoutEffect, useRef, useValue } from '#sdk'
import { routing } from '#app/routing.js'
import { LIVE_PLAYER } from '#shared/player/live.js'

const noBuildFrame = atom(null)

// The last game picked on the Emulator page, which may be the demo.
export const EMULATOR_GAME = 'emulatorGame'

export function pickedGame(ctx) {
  try {
    const id = ctx.storage.get(EMULATOR_GAME, null)
    return typeof id === 'string' && id ? id : null
  } catch {
    return null
  }
}

function matchesRoute(backend) {
  return backend.route
    ? Boolean(routing.route) && routing.profile === backend.viaProfile
      && (routing.route.connectionId ?? null) === backend.connection
    : !routing.route
}

/** Only a mounted frame can outlive Studio's status check, within the backend that last answered it. */
export function usePlayerContinuity({ backend, gatewayKey, isCurrentGateway, viaProfile, status, page, buildPlayer }) {
  const previous = useRef(null)
  const available = useRef(false)
  const retainedBuild = useRef(null)
  const running = backend === 'ok'
  const transient = backend === 'failed' || backend === 'checking'
  const target = status.data?.doctorTarget
  const route = target?.route ?? null
  const connection = route ? target.connectionId ?? null : null
  const key = JSON.stringify([gatewayKey, viaProfile, connection])
  const last = previous.current
  const current = running
    ? { gatewayKey, viaProfile, key, route, connection, visit: last?.key === key ? last.visit : {} }
    : transient && last?.gatewayKey === gatewayKey && (!routing.route || matchesRoute(last)) ? last : null

  useLayoutEffect(() => {
    previous.current = current
    available.current = running
    return () => { available.current = false }
  }, [current, running])

  const liveOwner = useValue(LIVE_PLAYER)
  const pageLive = liveOwner === 'page'
  const frameRef = useRef(null)
  const buildFrame = useValue(buildPlayer?.mountedGame ?? noBuildFrame)
  const retainingEmulator = !running && Boolean(current && pageLive && frameRef.current)
  // Closing a retained player must leave its mounted editor and unsent draft in place.
  const retainingBuild = !running && Boolean(current && page === 'build' && buildPlayer
    && (buildFrame || retainedBuild.current === buildPlayer))
  useLayoutEffect(() => {
    retainedBuild.current = retainingBuild ? buildPlayer : null
  }, [retainingBuild, buildPlayer])

  // Refresh may forget a confirmed route while it discovers the next one. Reads prompted by
  // a deletion still belong to the backend that served the retained frame.
  const stillCurrent = () => Boolean(current && isCurrentGateway() && previous.current?.visit === current.visit)
  const canUseBackend = () => available.current && stillCurrent() && matchesRoute(current)
  const readRetained = async (method, params) => {

    if (!stillCurrent()) throw new Error('The player backend changed.')
    const data = current.route
      ? await host.requestProfile(current.route, method, params)
      : await host.request(method, params)
    if (!stillCurrent()) throw new Error('The player backend changed.')

    return data
  }

  return {
    liveOwner, pageLive, frameRef, buildFrame, retainingEmulator, retainingBuild,
    canUseBackend,
    canHandoff: Boolean(current && matchesRoute(current)),
    playerTarget: current?.key ?? 'null',
    gamesProfile: current?.viaProfile ?? null,
    readRetained: retainingEmulator || retainingBuild ? readRetained : null
  }
}
