// Running the setup: Run starts a batch (the prompt on each chosen model, one after another) and the page opens it.
import { Button, jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_RUN_START } from '#app/rpc.js'
import { useStoreChange } from './use-store-change.js'

/** `draft` is what the boxes hold now (draft.js); `state` the `benchmark` answer, for its store and saved prompts;
 *  `runs` is `{ ready, running, requestFor(asked), started(batch), refresh() }`: whether the batches were read and
 *  one runs, the id a start carries (the page's, so it outlives this box: the same start asked again, its answer
 *  lost, carries the same id and makes no second batch, and a changed one a new id), and what to tell the page when
 *  a batch starts or is refused. */
export function RunBox({ target, state, draft, reread, runs }) {
  const change = useStoreChange({ call: target.call, store: state.store, reread })
  const saved = state.prompts.find(prompt => prompt.id === draft.prompt && prompt.text === draft.text)

  const run = async () => {
    // What makes two starts the same batch: the words, the models in order and the effort. The saved prompt's name
    // is only what the batch is called: saving the words under a name meanwhile does not make a retry a new batch.
    const asked = { text: draft.text, models: draft.models, effort: draft.effort }
    const answer = await change.ask(RPC_BENCHMARK_RUN_START, {
      request: runs.requestFor(JSON.stringify(asked)),
      prompt: { name: saved?.name ?? null, text: draft.text },
      models: draft.models,
      effort: draft.effort
    })

    if (answer) {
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
