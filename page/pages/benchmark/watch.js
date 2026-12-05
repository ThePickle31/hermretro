// What the Benchmark page watches: the batches run so far and the one that is open. Both live with the page, above
// its views, so opening a batch never unmounts what follows it.
import { host, useEffect, useQuery } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_RUN, RPC_BENCHMARK_RUNS } from '#app/rpc.js'

const WATCH_EVERY_MS = 2000
// The gateway says so as each run starts and ends (backend/benchmark/driver.py) and after a factory reset
// (`{ reset: true }`), in every window.
export const CHANGED = 'plugin.hermretro.benchmark'

/** `{ history, batch, refresh }`: `history` the `benchmark_runs` query (every batch's own record, no run file) and
 *  `batch` the `benchmark_run` query of the batch `open` names. While a batch runs the history is read again every
 *  two seconds, and so is the open batch while it is the one running. */
export function useWatch({ target, store, open }) {
  const history = useQuery({
    queryKey: [ID, 'benchmarkRuns', target.key, store],
    queryFn: () => target.call(RPC_BENCHMARK_RUNS, { store }),
    // This read first ends a batch its driver left running (a gateway that restarted, a Hermes that stopped
    // answering), and nothing else does: it is asked again for as long as it says a batch runs, whatever is open.
    refetchInterval: query => (query.state.data?.batches?.some(item => item.state === 'running') ? WATCH_EVERY_MS : false),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const batch = useQuery({
    enabled: Boolean(open),
    queryKey: [ID, 'benchmarkRun', target.key, store, open],
    queryFn: () => target.call(RPC_BENCHMARK_RUN, { store, batch: open }),
    refetchInterval: query => (query.state.data?.batch?.state === 'running' ? WATCH_EVERY_MS : false),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const refetchHistory = history.refetch
  const refetchBatch = batch.refetch
  const refresh = () => {
    void refetchHistory()

    if (open) {
      void refetchBatch()
    }
  }

  // A batch started or ended in another window is found by its events, not by this window's own clicks.
  useEffect(() => (typeof host.onEvent === 'function' ? host.onEvent(CHANGED, refresh) : undefined), [refetchHistory, refetchBatch, open])

  // The open batch ending is news for the history too.
  const state = batch.data?.batch?.state

  useEffect(() => {
    if (state && state !== 'running') {
      void refetchHistory()
    }
  }, [state, refetchHistory])

  return { history, batch, refresh }
}
