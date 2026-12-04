import { useEffect, useRef, useState } from '#sdk'
import { ID } from '#app/ids.js'
import { setUpdating } from './lock.js'

export function useMaintenance({ maintain, running, ready, revision, enabled, blocked, busy, phase, sampledAt, confirmInstallIdle, queryClient }) {
  const lastMaintenance = useRef(null)
  const [finished, setFinished] = useState(0)
  useEffect(() => {
    if (!maintain || !running || !ready || !revision || !enabled || blocked || busy.current || phase !== 'idle' ||
        lastMaintenance.current === revision) return
    lastMaintenance.current = revision
    busy.current = true
    setUpdating(true)
    void (async () => {
      let invalidate = null
      try {
        if (await confirmInstallIdle()) {
          lastMaintenance.current = null
          return
        }
        invalidate = [ID, 'status']
        const result = await maintain('maintain', { revision }, 315_000)
        invalidate = ['updated', 'current'].includes(result.result) ? [ID] : null
      } catch {
        // A lost reply may follow an applied update. Read status again after releasing the lock.
        lastMaintenance.current = null
      } finally {
        busy.current = false
        setUpdating(false)
        setFinished(n => n + 1)
        if (invalidate) {
          void queryClient.invalidateQueries({ queryKey: invalidate })
        }
      }
    })()
  }, [running, ready, revision, sampledAt, blocked, phase, maintain, enabled])
  return finished
}
