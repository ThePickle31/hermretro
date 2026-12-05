// The Benchmark page: a prompt to run against several models. Three views: the setup with the batches run before,
// one batch (while it runs and once it has ended) and one model's run.
import { jsx, useEffect, useMemo, useQuery, useQueryClient, useState } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK } from '#app/rpc.js'
import { providerMarks } from '#pages/build/index.js'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { BatchView } from './batch-view.js'
import { useCatalog } from './catalog.js'
import { History } from './history.js'
import { RunView } from './run-view.js'
import { Setup } from './setup.js'
import { benchmarkTarget } from './target.js'
import { useWatch } from './watch.js'

/** The page once its store is read. `open` is what is shown: `{ batch, run }` (a run of a batch), `{ batch }`, null
 *  for the setup, and undefined until the batches were read once: a batch that runs is then opened by itself. */
function Views({ shell, target, state, reread, show, head }) {
  const [open, setOpen] = useState(undefined)
  const catalog = useCatalog(target)
  const marks = useMemo(() => providerMarks(catalog.providers), [catalog.providers])
  const { history, batch, refresh } = useWatch({ target, store: state.store, open: open?.batch ?? null })
  const batches = history.data?.ok ? history.data.batches : null
  // Found by its state: a batch's name is local wall time, so the newest name is not always the one that runs.
  const running = batches?.find(item => item.state === 'running') ?? null

  useEffect(() => {
    if (open === undefined && batches) {
      setOpen(running ? { batch: running.id } : null)
    }
  }, [open, batches, running])

  const shown = open && batch.data?.ok && batch.data.batch.id === open.batch ? batch.data.batch : null
  const run = shown && open.run ? shown.runs.find(item => item.folder === open.run) : null
  const common = { catalog, marks, store: state.store, target }

  if (run) {
    return jsx(RunView, { ...common, batch: shown, onBack: () => setOpen({ batch: shown.id }), run }, 'run')
  }

  if (shown) {
    return jsx(BatchView, { ...common, batch: shown, onBack: () => setOpen(null), onRun: folder => setOpen({ batch: shown.id, run: folder }), refresh, reread }, 'batch')
  }

  if (open) {
    const problem = batch.data?.error || batch.error?.message

    return problem
      ? [head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'note'), jsx(History, { batches: batches ?? [], onOpen: id => setOpen({ batch: id }) }, 'history')]
      : [head, jsx(Working, { quiet: true, children: 'Reading the batch…' }, 'wait')]
  }

  return [
    head,
    jsx(Setup, {
      ctx: shell.ctx,
      target,
      state,
      reread,
      show,
      // `ready` once the batches were read: until then nothing says whether one already runs.
      runs: { ready: Boolean(batches), running: Boolean(running), started: started => { refresh(); setOpen({ batch: started.id }) }, refresh }
    }, 'setup'),
    jsx(History, { batches: batches ?? [], onOpen: id => setOpen({ batch: id }) }, 'history')
  ]
}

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
    // Another connection or another store (another Hermes answered) is another page, started from what it holds.
    return jsx(Views, {
      head,
      shell,
      target,
      state: state.data,
      reread: () => void state.refetch(),
      // The saved prompts and lineups have one home, this read's answer: a save or a delete puts its new list there.
      show: patch => queryClient.setQueryData(queryKey, read => (read?.ok ? { ...read, ...patch } : read))
    }, `${target.key} ${state.data.store}`)
  }

  if (state.data || state.isError) {
    return [head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: state.data?.error || state.error?.message || 'The benchmark could not be read.' }, 'note')]
  }

  return [head, jsx(Working, { quiet: true, children: 'Reading your prompts…' }, 'wait')]
}
