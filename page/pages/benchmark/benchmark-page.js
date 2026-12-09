// The Benchmark page: a prompt to run against several models. Its views: the setup with the newest batches run
// before, all of those batches, one batch (while it runs and once it has ended), one model's run, and a run's game
// in the player.
import { Button, host, jsx, jsxs, randomUuid, useEffect, useMemo, useQuery, useQueryClient, useRef, useState } from '#sdk'
import { Background } from '#app/background.js'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK } from '#app/rpc.js'
import { providerMarks } from '#pages/build/index.js'
import { Working } from '#shared/ui/working.js'
import { AllBatches } from './all-batches.js'
import { BatchShelf } from './batch-shelf.js'
import { BatchView } from './batch-view.js'
import { useCatalog } from './catalog.js'
import { CompareView } from './compare-view.js'
import { batchTitle } from './numbers.js'
import { PlayView, takePlayer } from './play-view.js'
import { runLabels } from './run-cart.js'
import { RunView } from './run-view.js'
import { Setup } from './setup.js'
import { benchmarkTarget } from './target.js'
import { CHANGED, useWatch } from './watch.js'

// The backend's form of a request id (backend/benchmark/rpcs.py): sixteen hex digits.
const requestId = () => randomUuid().replaceAll('-', '').slice(0, 16)

/** The page once its store is read. `open` is what is shown: `{ batch, run }` (a run of a batch), `{ batch }`, null
 *  for the setup, and undefined until the batches were read once: a batch that runs is then opened by itself. */
function Views({ shell, target, state, reread, show, head }) {
  const [open, setOpen] = useState(undefined)
  // The run whose game is in the player, `{ batch, run }`: shown over the view it was opened from.
  const [playing, setPlaying] = useState(null)
  // The batches read side by side (their ids), shown over the list they were ticked in.
  const [compared, setCompared] = useState(null)
  const [listing, setListing] = useState(false)
  const [arranged, setArranged] = useState({})
  // The start still unanswered: what was asked and its id. Kept here so a visit to a batch's results does not forget
  // it; asked again as it was it carries the same id (no second batch), and anything else asked is another batch.
  const pending = useRef(null)
  const [arrived] = useState(() => Date.now())
  const catalog = useCatalog(target)
  const marks = useMemo(() => providerMarks(catalog.providers), [catalog.providers])
  const { history, batch, refresh } = useWatch({ target, store: state.store, open: open?.batch ?? null })
  const batches = history.data?.ok ? history.data.batches : null
  // Found by its state: a batch's name is local wall time, so the newest name is not always the one that runs.
  const running = batches?.find(item => item.state === 'running') ?? null

  // Decided once, on an answer of this visit: a list kept from an earlier visit may be from before a batch started.
  const fresh = Boolean(batches) && history.dataUpdatedAt >= arrived

  useEffect(() => {
    if (open === undefined && fresh) {
      setOpen(running ? { batch: running.id } : null)
    }
  }, [open, fresh, running])

  const shown = open && batch.data?.ok && batch.data.batch.id === open.batch ? batch.data.batch : null
  const run = shown && open.run ? shown.runs.find(item => item.folder === open.run) : null
  const common = { catalog, marks, store: state.store, target }
  // One id per thing asked: the same start asked again carries the same id (no second batch).
  const requestFor = asked => {
    if (pending.current?.asked !== asked) {
      pending.current = { asked, request: requestId() }
    }

    return pending.current.request
  }
  const started = batch => {
    pending.current = null
    refresh()
    setOpen({ batch: batch.id })
  }
  const compare = ids => {
    setOpen(null)
    setCompared(ids)
  }
  // Batches deleted, here or in another window: nothing of theirs stays open.
  const close = ids => {
    setOpen(now => (now && ids.includes(now.batch) ? null : now))
    setPlaying(now => (now && ids.includes(now.batch) ? null : now))
    setCompared(now => (now?.some(id => ids.includes(id)) ? null : now))
  }
  const left = ids => {
    refresh()
    close(ids)
  }

  useEffect(() => (typeof host.onEvent === 'function' ? host.onEvent(CHANGED, event => event?.payload?.deleted && close(event.payload.batches ?? [event.payload.batch])) : undefined), [])

  useEffect(() => {
    if (batches && !batches.length) {
      setListing(false)
    }
  }, [batches])

  const labels = useMemo(() => runLabels(shown?.runs ?? [], catalog), [shown, catalog])
  const back = listing ? 'All batches' : 'Benchmark'

  const played = playing && shown?.id === playing.batch ? shown.runs.find(item => item.folder === playing.run) : null
  const onPlay = folder => {
    takePlayer()
    setPlaying({ batch: shown.id, run: folder })
  }

  if (played) {
    return jsx(PlayView, { ...common, back: run ? labels.get(run.folder) : batchTitle(shown), batch: shown, ctx: shell.ctx, onBack: () => setPlaying(null), run: played }, `play ${played.folder}`)
  }

  if (run) {
    return jsx(RunView, { ...common, batch: shown, label: labels.get(run.folder), onBack: () => setOpen({ batch: shown.id }), onPlay, refresh, reread, run }, 'run')
  }

  if (shown) {
    return jsx(BatchView, {
      ...common,
      again: { off: Boolean(running), requestFor, started },
      arranged: arranged.batch === shown.id ? arranged : {},
      back,
      batch: shown,
      ctx: shell.ctx,
      labels,
      onArrange: change => setArranged(was => ({ ...(was.batch === shown.id ? was : {}), ...change, batch: shown.id })),
      onBack: () => setOpen(null),
      onDeleted: left,
      onPlay,
      onRun: folder => setOpen({ batch: shown.id, run: folder }),
      refresh,
      reread
    }, 'batch')
  }

  if (compared && !open) {
    return jsx(CompareView, { ...common, ids: compared, onBack: () => setCompared(null) }, 'compare')
  }

  if (open) {
    const problem = batch.data?.error || batch.error?.message

    return problem
      ? [jsx('div', { className: 'cs-bm-top', children: jsx(Button, { onClick: () => setOpen(null), size: 'sm', variant: 'ghost', children: `‹ ${back}` }) }, 'top'), jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'note')]
      : [head, jsx(Working, { quiet: true, children: 'Reading the batch…' }, 'wait')]
  }

  if (listing && batches?.length) {
    return jsx(AllBatches, { batches, onBack: () => setListing(false), onCompare: compare, onDeleted: left, onOpen: id => setOpen({ batch: id }), reread, store: state.store, target }, 'all')
  }

  return jsxs('div', {
    className: 'cs-bm-setup',
    children: [
      jsx(Background, { id: 'platformer' }, 'level'),
      head,
      jsx(Setup, {
        ctx: shell.ctx,
        target,
        state,
        reread,
        show,
        // `ready` once the batches were read on this visit: until then nothing says whether one already runs.
        runs: {
          ready: fresh,
          running: Boolean(running),
          requestFor,
          started,
          refresh
        }
      }, 'setup'),
      batches?.length ? jsx(BatchShelf, { batches, onAll: () => setListing(true), onOpen: id => setOpen({ batch: id }), store: state.store, target }, 'shelf') : null
    ]
  })
}

const page = children => jsx('div', { className: 'cs-bm', children })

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
  const head = jsx('h2', { className: 'cs-word cs-title cs-bm-title', children: 'Benchmark' }, 'head')
  const refetch = state.refetch

  // A factory reset emptied the store (in any window): it answers to another id, so the page starts over from it.
  useEffect(() => (typeof host.onEvent === 'function' ? host.onEvent(CHANGED, event => event?.payload?.reset && void refetch()) : undefined), [refetch])

  if (state.data?.ok) {
    const store = state.data.store

    // Another connection or another store (another Hermes answered) is another page, started from what it holds.
    return page(jsx(Views, {
      head,
      shell,
      target,
      state: state.data,
      reread: () => void state.refetch(),
      // The saved prompts and lineups have one home, this read's answer: a save or a delete puts its new list there,
      // unless the store was read anew since (a factory reset): an answer about the store before is not this one's.
      show: patch => queryClient.setQueryData(queryKey, read => (read?.ok && read.store === store ? { ...read, ...patch } : read))
    }, `${target.key} ${state.data.store}`))
  }

  if (state.data || state.isError) {
    return page([head, jsx('p', { className: 'cs-bm-note', role: 'alert', children: state.data?.error || state.error?.message || 'The benchmark could not be read.' }, 'note')])
  }

  return page([head, jsx(Working, { quiet: true, children: 'Reading your prompts…' }, 'wait')])
}
