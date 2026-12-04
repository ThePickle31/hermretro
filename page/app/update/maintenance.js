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
      let changed = false
      try {
        if (await confirmInstallIdle()) {
          lastMaintenance.current = null
          return
        }
        const result = await maintain('maintain', { revision }, 315_000)
        changed = result.result === 'updated' || result.result === 'current'
      } catch {
        lastMaintenance.current = null
      } finally {
        busy.current = false
        setUpdating(false)
        if (changed) {
          setFinished(n => n + 1)
          void queryClient.invalidateQueries({ queryKey: [ID] })
        }
      }
    })()
  }, [running, ready, revision, sampledAt, blocked, phase, maintain, enabled])
  return finished
}
