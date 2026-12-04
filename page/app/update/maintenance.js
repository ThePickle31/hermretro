import { useEffect, useRef } from '#sdk'
import { ID } from '#app/ids.js'
import { busyChats, studioReloadTarget } from './flow.js'
import { setUpdating } from './lock.js'

export function useMaintenance({ maintain, running, ready, revision, enabled, blocked, busy, phase, studioExists, sampledAt, confirmInstallIdle, queryClient }) {
  const lastMaintenance = useRef(null)
  useEffect(() => {
    if (!maintain || !running || !ready || !revision || !enabled || blocked || busy.current || phase !== 'idle' ||
        lastMaintenance.current === revision) return
    lastMaintenance.current = revision
    busy.current = true
    setUpdating(true)
    void (async () => {
      try {
        const chats = await busyChats(await studioReloadTarget(studioExists))
        if (chats.length || await confirmInstallIdle()) {
          lastMaintenance.current = null
          return
        }
        const result = await maintain('maintain', { revision }, 315_000)
        if (result.result === 'updated' || result.result === 'current') {
          await queryClient.invalidateQueries({ queryKey: [ID] })
        }
      } catch {
        lastMaintenance.current = null
      } finally {
        busy.current = false
        setUpdating(false)
      }
    })()
  }, [running, ready, revision, sampledAt, blocked, phase, maintain, enabled, studioExists])
}
