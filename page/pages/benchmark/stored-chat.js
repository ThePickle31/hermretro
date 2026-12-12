import { useCallback, useMemo, useQuery, useRef } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_TRANSCRIPT } from '#app/rpc.js'
import { unwrapCalls } from '#app/tool-results.js'
import { historyItems } from '#pages/build/index.js'

async function readStored(call, asked) {
  const stored = { messages: [], cut: {}, seconds: {} }

  for (let from = 0; Number.isInteger(from);) {
    const reply = await call(RPC_BENCHMARK_TRANSCRIPT, { ...asked, from })
    const page = reply?.ok ? reply.transcript : null

    if (!page) {
      return null
    }

    stored.partial = page.partial
    stored.messages.push(...page.messages)
    Object.assign(stored.seconds, page.seconds)
    for (const [name, parts] of Object.entries(page.cut)) {
      stored.cut[name] = { ...stored.cut[name], ...parts }
    }
    from = page.next
  }

  return stored
}

export function useStoredChat({ target, store, batch, run }) {
  const call = useRef(target.call)

  call.current = target.call

  const asked = useMemo(() => ({ store, batch, run: run.folder }), [store, batch, run.folder])
  const read = useQuery({
    enabled: Boolean(run.result && run.watch),
    queryKey: [ID, 'benchmarkTranscript', target.key, store, batch, run.folder],
    queryFn: () => readStored(call.current, asked),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })
  const stored = read.data ?? null
  const items = useMemo(() => (stored ? historyItems(stored.messages, false, null, true, true) : null), [stored])
  const whole = useCallback(async step => {
    const reply = await call.current(RPC_BENCHMARK_TRANSCRIPT, { ...asked, call: step.call }).catch(() => null)
    const found = reply?.ok ? reply.call : null

    return found && {
      args: unwrapCalls(step.call.replace(/^-?\d+:/, ''), found.name, found.sent).find(each => each.id === step.gatewayId)?.args ?? step.sent,
      returned: found.returned ?? step.returned
    }
  }, [asked])

  return stored && { items, partial: stored.partial, cut: stored.cut, seconds: stored.seconds, whole }
}
