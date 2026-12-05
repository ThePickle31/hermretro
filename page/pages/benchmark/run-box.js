// Running the setup: Run starts a batch (the prompt on each chosen model, one after another) and the page opens it.
import { Button, jsx, jsxs, randomUuid, useState } from '#sdk'
import { RPC_BENCHMARK_RUN_START } from '#app/rpc.js'
import { useStoreChange } from './use-store-change.js'

// The backend's form of a request id (backend/benchmark/rpcs.py): sixteen hex digits.
const requestId = () => randomUuid().replaceAll('-', '').slice(0, 16)

/** `draft` is what the boxes hold now (draft.js); `state` the `benchmark` answer, for its store and saved prompts;
 *  `runs` is `{ ready, running, started(batch), refresh() }`: whether the batches were read and one runs, and what
 *  to tell the page when a batch starts or a start is refused. */
export function RunBox({ target, state, draft, reread, runs }) {
  const change = useStoreChange({ call: target.call, store: state.store, reread })
  // One id per batch asked for: a start whose answer was lost is asked again under the same id and makes no second batch.
  const [request, setRequest] = useState(requestId)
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
      runs.started(answer.batch)
    } else {
      runs.refresh()  // a start refused because a batch already runs finds that batch
    }
  }

  return jsxs('div', {
    className: 'cs-bm-run',
    children: [
      jsx('div', {
        className: 'cs-bm-bar',
        children: jsx(Button, { disabled: change.busy || runs.running || !runs.ready || !draft.text.trim() || !draft.models.length, onClick: run, size: 'sm', children: 'Run' })
      }),
      change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null
    ]
  })
}
