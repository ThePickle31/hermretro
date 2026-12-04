import { useLayoutEffect, useQueryClient, useRef, useState } from '#sdk'
import { shrinkFrame } from '#shared/player/frame-image.js'
import { callStudio, describeRequestError } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { RPC_GAME_THUMB } from '#app/rpc.js'

/** Capture from the visible, playing frame once the shelf confirms it still needs a title screen. */
export function useTitleScreen({ ctx, frameRef, frameKey, gameId, playing, snap, canUseBackend }) {
  const [loaded, setLoaded] = useState(null)
  const progress = useRef(null)
  const tried = useRef(new Set())
  const queryClient = useQueryClient()

  useLayoutEffect(() => {
    if (!gameId || !playing || !loaded || loaded.frame !== frameRef.current || loaded.key !== frameKey || tried.current.has(gameId)) {
      return undefined
    }

    if (progress.current?.loaded !== loaded || progress.current.gameId !== gameId) {
      progress.current = { gameId, loaded, attempts: 0 }
    }

    const job = progress.current
    let epoch = 0
    let cancelTimer
    const current = version => version === epoch && !document.hidden && loaded.frame === frameRef.current && canUseBackend()
    const capture = async version => {
      if (!current(version)) {
        return
      }

      const image = await snap()
      const png = current(version) ? await shrinkFrame(image) : ''

      if (!current(version)) {
        return
      }

      if (!png) {
        job.attempts += 1
        schedule()

        return
      }

      tried.current.add(gameId)

      try {
        await callStudio(RPC_GAME_THUMB, { id: gameId, png })
        void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      } catch (error) {
        console.warn('[hermretro] title screen not saved:', describeRequestError(error).message)
      }
    }

    const schedule = () => {
      const version = ++epoch

      cancelTimer?.()
      if (current(version) && job.attempts < 4 && !tried.current.has(gameId)) {
        cancelTimer = ctx.setTimeout(() => void capture(version), job.attempts ? 5_000 : 3_000)
      }
    }

    document.addEventListener('visibilitychange', schedule)
    schedule()

    return () => {
      epoch += 1
      cancelTimer?.()
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [ctx, frameRef, frameKey, gameId, loaded, playing, queryClient, snap])

  return event => {
    if (event.currentTarget === frameRef.current) {
      setLoaded({ frame: event.currentTarget, key: frameKey })
    }
  }
}
