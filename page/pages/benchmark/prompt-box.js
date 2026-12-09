// The prompt box: the text to benchmark, the saved prompts to start from, and saving the text as one of them.
import { jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_PROMPT_DELETE, RPC_BENCHMARK_PROMPT_SAVE } from '#app/rpc.js'
import { SavedMenu } from './saved-menu.js'
import { useStoreChange } from './use-store-change.js'

// The backend's own limit (backend/benchmark/store.py): the box stops at it, so a save is not refused for size.
export const PROMPT_MAX_CHARACTERS = 8000

/** `kept` is the page's draft (draft.js) and `draft` what it holds now; `show({ prompts })` puts a new list on the page. */
export function PromptBox({ state, kept, draft, call, reread, show }) {
  const { prompts } = state
  const change = useStoreChange({ call, store: state.store, reread })
  const chosen = prompts.find(prompt => prompt.id === draft.prompt) ?? null

  const save = async (name, id) => {
    const before = kept.choices()
    const answer = await change.ask(RPC_BENCHMARK_PROMPT_SAVE, { id, name, text: draft.text })

    if (answer) {
      show({ prompts: answer.prompts })

      // Unless a prompt, or none, was chosen meanwhile (from this page opened again): that choice stands.
      if (kept.choices() === before) {
        kept.change({ prompt: answer.prompt })
      }
    }

    return Boolean(answer)
  }

  const remove = async () => {
    const { id } = chosen
    const answer = await change.ask(RPC_BENCHMARK_PROMPT_DELETE, { id })

    if (answer) {
      show({ prompts: answer.prompts })

      if (kept.get().prompt === id) {
        kept.change({ prompt: null })
      }
    }

    return Boolean(answer)
  }

  const choose = id => {
    const picked = prompts.find(prompt => prompt.id === id)

    kept.change(picked ? { prompt: picked.id, text: picked.text } : { prompt: null })
  }

  return jsxs('div', {
    className: 'cs-bm-prompt',
    children: [
      jsx(SavedMenu, {
        busy: change.busy,
        changed: chosen?.text !== draft.text,
        chosen,
        items: prompts,
        onChoose: choose,
        onClosed: change.forget,
        onDelete: remove,
        onSave: save,
        problem: change.problem,
        savable: Boolean(draft.text.trim()),
        what: 'prompt'
      }),
      jsx('textarea', {
        'aria-label': 'Prompt',
        maxLength: PROMPT_MAX_CHARACTERS,
        onChange: event => kept.change({ text: event.target.value }),
        placeholder: 'Describe the game to make',
        value: draft.text
      })
    ]
  })
}
