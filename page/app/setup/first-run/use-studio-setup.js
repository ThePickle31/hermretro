import { host, useCallback, useEffect, useRef, useState, useValue } from '#sdk'
import { reconcilePreference } from './provider-preference.js'
import { routingVisit } from '#app/routing.js'
import { RPC_DOCTOR, RPC_FIRST_RUN, RPC_REMOVE_TOOLS, RPC_STATUS } from '#app/rpc.js'
import { readFirstRun, requestAt, restartNeeded } from './route.js'

function sender(current) {
  return (action, extra = {}, timeout) => {
    const { session, snapshot, operation } = current.data
    return requestAt(current, RPC_FIRST_RUN, { session, snapshot, operation, ...extra, action }, timeout)
  }
}

export function useStudioSetup({ ctx, checks = true } = {}) {
  const [state, setState] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const connection = useValue(host.state.connectionId)
  const profile = useValue(host.state.profile)
  const binding = useRef(null)
  const cycle = useRef(0)
  const refresh = useCallback(async () => {
    const visit = ++cycle.current
    try {
      const next = await readFirstRun(routingVisit())
      let data, report
      if (checks && next.data.completed && next.data.studio_route) {
        data = await requestAt(next, RPC_STATUS, { sync: false })
        report = await requestAt(next, RPC_DOCTOR)
      }
      if (visit === cycle.current) {
        reconcilePreference(ctx, next.data)
        binding.current = next
        setState({ first: next.data, data, report })
        setError('')
      }
    } catch (err) { if (visit === cycle.current) setError(err.message) }
  }, [checks])
  useEffect(() => {
    binding.current = null
    setState(null)
    void refresh()
    return () => { cycle.current++ }
  }, [refresh, connection, profile])
  const request = useCallback((...args) => sender(binding.current)(...args), [])
  const act = async fn => {
    setBusy(true)
    try { await fn(); await refresh() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const stale = useCallback(() => restartNeeded(binding.current), [])
  const removeTools = useCallback(() => requestAt(binding.current, RPC_REMOVE_TOOLS, {}, 120_000), [])
  const read = useCallback((method, params, timeout) => requestAt(binding.current, method, params, timeout), [])
  const hold = () => {
    const held = binding.current
    return { request: sender(held), removeTools: () => requestAt(held, RPC_REMOVE_TOOLS, {}, 120_000) }
  }
  return { state, error, busy, binding, connection, profile, refresh, request, read, act, removeTools, hold, restartNeeded: stale }
}
