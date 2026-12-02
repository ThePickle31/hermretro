import { atom, host, useLayoutEffect, useRef, useValue } from '#sdk'
import { currentRouting, routeStillPresent, routingVisit } from '#app/routing.js'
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

function playerBackend(owner, target) {
  const route = target?.route ?? null
  const connection = route?.connectionId ?? owner.connectionId
  const profile = route ? target.profile : owner.profile
  return { route, connection, key: JSON.stringify([connection, profile]), viaProfile: route ? profile : null }
}

/** Only a mounted frame can outlive Studio's status check, within the backend that last answered it. */
export function usePlayerContinuity({ backend, canOpenPlayer, routeConfirmed, status, page, buildPlayer }) {
  const previous = useRef(null)
  const available = useRef(false)
  const retainedBuild = useRef(null)
  const owner = routingVisit()
  const selection = currentRouting().selection
  const reported = status.data?.doctorTarget
  const serving = playerBackend(owner, selection)
  // Refresh may clear selection before status stops showing its last successful routed answer.
  const proposed = selection?.route || !reported?.route ? serving : playerBackend(owner, reported)
  const revision = status.data?.routeRevision ?? 0
  const running = backend === 'ok'
  const confirmed = running && routeConfirmed && routeStillPresent(owner, proposed.route, revision)
  const unsettled = running || backend === 'failed' || backend === 'checking'
  const last = previous.current
  const lastPresent = last && routeStillPresent(last.owner, last.route, last.revision)
  const sameBackend = lastPresent && last.key === proposed.key
  // The ambient and dedicated profiles on one gateway share the player server. An in-place
  // adoption can keep the frame, while callbacks still take their authority from the new route.
  const samePlayer = sameBackend || (lastPresent && last.owner === owner && last.connection === proposed.connection
    && Boolean(last.route) !== Boolean(proposed.route))
  const compatible = lastPresent && (selection?.route ? serving.key === last.key
    : owner.connectionId === last.owner.connectionId && (last.route || owner.profile === last.owner.profile))
  const current = confirmed
    ? { ...proposed, owner, revision, frameKey: samePlayer ? last.frameKey : JSON.stringify([proposed.key, revision]), token: sameBackend ? last.token : {} }
    : unsettled && compatible ? last : null
  const actionsReady = confirmed && serving.key === current?.key

  useLayoutEffect(() => {
    previous.current = current
    available.current = actionsReady
    return () => { available.current = false }
  }, [current, actionsReady])

  const liveOwner = useValue(LIVE_PLAYER)
  const pageLive = liveOwner === 'page'
  const frameRef = useRef(null)
  const buildFrame = useValue(buildPlayer?.mountedGame ?? noBuildFrame)
  const retainingEmulator = !actionsReady && Boolean(current && pageLive && frameRef.current)
  // Closing a retained player must leave its mounted editor and unsent draft in place.
  const retainingBuild = !actionsReady && Boolean(current && page === 'build' && buildPlayer
    && (buildFrame || retainedBuild.current === buildPlayer))
  useLayoutEffect(() => {
    retainedBuild.current = retainingBuild ? buildPlayer : null
  }, [retainingBuild, buildPlayer])

  // Refresh may forget a confirmed route while it discovers the next one. Reads prompted by
  // a deletion still belong to the backend that served the retained frame.
  const stillCurrent = () => Boolean(current && owner === routingVisit() && previous.current?.token === current.token
    && routeStillPresent(current.owner, current.route, current.revision))
  const onServingBackend = () => playerBackend(owner, currentRouting().selection).key === current.key
  const canUseBackend = () => available.current && stillCurrent() && canOpenPlayer() && onServingBackend()
  const readRetained = async (method, params) => {
    const canRead = () => stillCurrent() && (!currentRouting().selection?.route || onServingBackend())

    if (!canRead()) throw new Error('The player backend changed.')
    const data = current.route
      ? await host.requestProfile(current.route, method, params)
      : await host.request(method, params)
    if (!canRead()) throw new Error('The player backend changed.')

    return data
  }

  return {
    liveOwner, pageLive, frameRef, buildFrame, retainingEmulator, retainingBuild,
    canUseBackend, actionsReady,
    canHandoff: Boolean(current && serving.key === current.key),
    playerTarget: current?.frameKey ?? 'null',
    gamesProfile: current?.viaProfile ?? null,
    readRetained: retainingEmulator || retainingBuild ? readRetained : null
  }
}
