// The Benchmark page: a prompt to run against several models. So far: the prompt, the models and the effort.
import { jsx, useQuery, useQueryClient } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK } from '#app/rpc.js'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { Setup } from './setup.js'
import { benchmarkTarget } from './target.js'

export function Benchmark({ shell }) {
  const queryClient = useQueryClient()
  const target = benchmarkTarget()
  const queryKey = [ID, 'benchmark', target.key]
  const state = useQuery({
    queryKey,
    // `asked` is when the read was asked for: the draft does not take a read older than its own last save.
    queryFn: async () => {
      const asked = Date.now()

      return { ...(await target.call(RPC_BENCHMARK)), asked }
    },
    refetchOnWindowFocus: false,
    retry: 1
  })
  const head = jsx(PageHead, { title: 'Benchmark' }, 'head')

  if (state.data?.ok) {
    return [
      head,
      // Another connection or another store (another Hermes answered) is another setup, started from what it holds.
      jsx(Setup, {
        ctx: shell.ctx,
        target,
        state: state.data,
        reread: () => void state.refetch(),
        // The saved prompts and lineups have one home, this read's answer: a save or a delete puts its new list there.
        show: patch => queryClient.setQueryData(queryKey, read => (read?.ok ? { ...read, ...patch } : read))
      }, `${target.key} ${state.data.store}`)
    ]
  }

  if (state.data || state.isError) {
    return [head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: state.data?.error || state.error?.message || 'The benchmark could not be read.' }, 'note')]
  }

  return [head, jsx(Working, { quiet: true, children: 'Reading your prompts…' }, 'wait')]
}
