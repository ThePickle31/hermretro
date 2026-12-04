// The Benchmark page: a prompt to run against several models. So far: the prompt box and the saved prompts.
import { jsx, useQuery } from '#sdk'
import { callStudio } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK } from '#app/rpc.js'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { PromptBox } from './prompt-box.js'

export function Benchmark({ shell }) {
  const state = useQuery({
    queryKey: [ID, 'benchmark', shell.viaProfile],
    queryFn: () => callStudio(RPC_BENCHMARK, {}),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const head = jsx(PageHead, { title: 'Benchmark' }, 'head')

  if (state.data?.ok) {
    // A new store (another Hermes answered) starts the box over from what that store holds.
    return [head, jsx(PromptBox, { state: state.data, reread: () => void state.refetch() }, state.data.store)]
  }

  if (state.data || state.isError) {
    return [head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: state.data?.error || 'The benchmark could not be read.' }, 'note')]
  }

  return [head, jsx(Working, { quiet: true, children: 'Reading your prompts…' }, 'wait')]
}
