import { useCallback, useMemo, useQuery, useRef } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_TRANSCRIPT } from '#app/rpc.js'
import { historyItems, unwrapCalls } from '#pages/build/index.js'

export function useStoredChat({ target, store, batch, run }) {
  const call = useRef(target.call)

  call.current = target.call

  const asked = useMemo(() => ({ store, batch, run: run.folder }), [store, batch, run.folder])
  const read = useQuery({
    enabled: Boolean(run.result && run.watch),
    queryKey: [ID, 'benchmarkTranscript', target.key, store, batch, run.folder],
    queryFn: () => call.current(RPC_BENCHMARK_TRANSCRIPT, asked),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })
  const stored = read.data?.ok ? read.data.transcript : null
  const items = useMemo(() => (stored ? historyItems(stored.messages, false, null, true, true) : null), [stored])
  const whole = useCallback(async step => {
    const reply = await call.current(RPC_BENCHMARK_TRANSCRIPT, { ...asked, call: step.call }).catch(() => null)
    const found = reply?.ok ? reply.call : null

    return found && {
      args: unwrapCalls(step.call, found.name, found.sent).find(each => each.id === step.gatewayId)?.args ?? step.sent,
      returned: found.returned ?? step.returned
    }
  }, [asked])

  return stored && { items, partial: stored.partial, cut: stored.cut, seconds: stored.seconds, whole }
}
