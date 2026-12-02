import { atom, useLayoutEffect, useRef, useValue } from '#sdk'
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

/** Only a mounted frame can outlive Studio's status check, within the backend that last answered it. */
export function usePlayerContinuity({ backend, gatewayKey, viaProfile, status, page, buildPlayer }) {
  const previous = useRef(null)
  const running = backend === 'ok'
  const transient = backend === 'failed' || backend === 'checking'
  const target = status.data?.doctorTarget
  const current = running
    ? { gatewayKey, viaProfile, routedConnection: target?.route ? target.connectionId ?? null : null }
    : transient && previous.current?.gatewayKey === gatewayKey ? previous.current : null

  useLayoutEffect(() => { previous.current = current }, [current])

  const liveOwner = useValue(LIVE_PLAYER)
  const pageLive = liveOwner === 'page'
  const frameRef = useRef(null)
  const buildFrame = useValue(buildPlayer?.mountedGame ?? noBuildFrame)

  return {
    liveOwner, pageLive, frameRef, buildFrame,
    playerTarget: JSON.stringify(current),
    gamesProfile: current?.viaProfile ?? null,
    routedConnection: current?.routedConnection ?? null,
    retainingEmulator: !running && Boolean(current && pageLive && frameRef.current),
    retainingBuild: !running && Boolean(current && page === 'build' && buildFrame)
  }
}
