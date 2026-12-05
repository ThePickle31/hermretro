// Running the setup: Run starts a batch (the prompt on each chosen model, one after another), Stop ends it, and the
// newest batch's models are listed with where each one is.
import { Button, host, jsx, jsxs, randomUuid, useEffect, useQuery, useState } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_RUN_START, RPC_BENCHMARK_RUN_STOP, RPC_BENCHMARK_RUNS } from '#app/rpc.js'
import { modelName } from '#pages/build/index.js'
import { useStoreChange } from './use-store-change.js'

const STATES = {
  waiting: 'Waiting',
  running: 'Running',
  finished: 'Finished',
  failed: 'Failed',
  stopped: 'Stopped',
  not_run: 'Not run',
  interrupted: 'Interrupted'
}
const WATCH_EVERY_MS = 2000
// The gateway says so as each run starts and ends (backend/benchmark/driver.py), in every window.
const CHANGED = 'plugin.hermretro.benchmark'
// The backend's form of a request id (backend/benchmark/rpcs.py): sixteen hex digits.
const requestId = () => randomUuid().replaceAll('-', '').slice(0, 16)

/** `draft` is what the boxes hold now (draft.js); `state` the `benchmark` answer, for its store and saved prompts. */
export function RunBox({ target, state, draft, reread }) {
  const change = useStoreChange({ call: target.call, store: state.store, reread })
  // One id per batch asked for: a start whose answer was lost is asked again under the same id and makes no second batch.
  const [request, setRequest] = useState(requestId)
  const runs = useQuery({
    queryKey: [ID, 'benchmarkRuns', target.key, state.store],
    queryFn: () => target.call(RPC_BENCHMARK_RUNS, { store: state.store }),
    refetchInterval: query => (query.state.data?.batches?.[0]?.state === 'running' ? WATCH_EVERY_MS : false),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const { refetch } = runs

  // A batch started in another window is found by its events, not by this window's own Run.
  useEffect(() => (typeof host.onEvent === 'function' ? host.onEvent(CHANGED, () => void refetch()) : undefined), [refetch])

  const batch = runs.data?.ok ? (runs.data.batches[0] ?? null) : null
  const running = batch?.state === 'running'
  const saved = state.prompts.find(prompt => prompt.id === draft.prompt && prompt.text === draft.text)

  const run = async () => {
    const answer = await change.ask(RPC_BENCHMARK_RUN_START, {
      request,
      prompt: { name: saved?.name ?? null, text: draft.text },
      models: draft.models,
      effort: draft.effort
    })

    if (answer) {
      setRequest(requestId())
    }

    void refetch()  // a start refused because a batch already runs shows that batch
  }

  const stop = async () => {
    await change.ask(RPC_BENCHMARK_RUN_STOP, { batch: batch.id })
    void refetch()
  }

  return jsxs('div', {
    className: 'cs-bm-run',
    children: [
      jsxs('div', {
        className: 'cs-bm-bar',
        children: [
          jsx(Button, { disabled: change.busy || running || !runs.data?.ok || !draft.text.trim() || !draft.models.length, onClick: run, size: 'sm', children: 'Run' }),
          running ? jsx(Button, { disabled: change.busy, onClick: stop, size: 'sm', variant: 'outline', children: 'Stop' }) : null
        ]
      }),
      change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null,
      batch
        ? jsx('ol', {
            'aria-label': batch.id,
            className: 'cs-bm-runs',
            children: batch.runs.map(item =>
              jsxs('li', {
                'data-state': item.state,
                children: [jsx('span', { children: modelName(item.model).name }), jsx('span', { className: 'cs-bm-state', children: STATES[item.state] ?? item.state })]
              }, item.folder)
            )
          })
        : null
    ]
  })
}
