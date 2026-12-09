import { Button, Codicon, jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_RUN_START } from '#app/rpc.js'

export function RunBox({ state, draft, change, runs }) {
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

  return jsxs(Button, {
    disabled: change.busy || runs.running || !runs.ready || !draft.text.trim() || !draft.models.length,
    onClick: run,
    children: [jsx(Codicon, { name: 'play', size: 13 }), 'Run']
  })
}
