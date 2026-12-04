// The Benchmark page: a prompt to run against several models. So far: the prompt box and the saved prompts.
import { jsx, useQuery, useQueryClient } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK } from '#app/rpc.js'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { PromptBox } from './prompt-box.js'
import { benchmarkTarget } from './target.js'

export function Benchmark() {
  const queryClient = useQueryClient()
  const target = benchmarkTarget()
  const queryKey = [ID, 'benchmark', target.key]
  const state = useQuery({
    queryKey,
    queryFn: () => target.call(RPC_BENCHMARK),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const head = jsx(PageHead, { title: 'Benchmark' }, 'head')

  if (state.data?.ok) {
    return [
      head,
      // Another connection or another store (another Hermes answered) is another box, started from what it holds.
      jsx(PromptBox, {
        target: target.key,
        state: state.data,
        call: target.call,
        reread: () => void state.refetch(),
        // The saved prompts have one home, this read's answer: a save or a delete puts its new list there.
        showPrompts: prompts => queryClient.setQueryData(queryKey, read => (read?.ok ? { ...read, prompts } : read))
      }, `${target.key} ${state.data.store}`)
    ]
  }

  if (state.data || state.isError) {
    return [head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: state.data?.error || state.error?.message || 'The benchmark could not be read.' }, 'note')]
  }

  return [head, jsx(Working, { quiet: true, children: 'Reading your prompts…' }, 'wait')]
}
