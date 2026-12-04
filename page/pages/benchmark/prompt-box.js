// The prompt box: the text to benchmark, the saved prompts to start from, and saving the text as one of them.
import { Button, jsx, jsxs, useEffect, useState } from '#sdk'
import { callStudio } from '#app/backend.js'
import { RPC_BENCHMARK_PROMPT_DELETE, RPC_BENCHMARK_PROMPT_SAVE } from '#app/rpc.js'
import { changeDraft, draftFor, flushDraft } from './draft.js'

// The backend's own limits (backend/benchmark/store.py): the fields stop at them, so a save is not refused for size.
export const PROMPT_MAX_CHARACTERS = 8000
export const PROMPT_NAME_MAX_CHARACTERS = 80

export function PromptBox({ state, reread }) {
  const [prompts, setPrompts] = useState(state.prompts)
  const [draft, setDraft] = useState(() => draftFor(state))
  const [naming, setNaming] = useState(null) // the name being typed for a new saved prompt, else null
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)
  const chosen = prompts.find(prompt => prompt.id === draft.prompt) ?? null
  const text = draft.text.trim()

  useEffect(() => () => flushDraft(), [])

  const change = next => {
    const changed = { ...draft, ...next }

    setDraft(changed)
    changeDraft(changed, reread)
  }

  const ask = async (method, params) => {
    setBusy(true)
    setProblem(null)

    try {
      const answer = await callStudio(method, { store: state.store, ...params })

      if (answer?.ok) {
        setPrompts(answer.prompts)

        return answer
      }

      setProblem(answer?.error || 'That did not work.')

      if (answer?.code === 'STORE_CHANGED' || answer?.code === 'FLAG_OFF') {
        reread()
      }
    } catch (error) {
      setProblem(String(error?.message ?? error))
    } finally {
      setBusy(false)
    }

    return null
  }

  const save = async name => {
    const answer = await ask(RPC_BENCHMARK_PROMPT_SAVE, { id: chosen?.id ?? null, name, text: draft.text })

    if (answer) {
      setNaming(null)
      change({ prompt: answer.prompt })
    }
  }

  const remove = async () => {
    if (await ask(RPC_BENCHMARK_PROMPT_DELETE, { id: chosen.id })) {
      change({ prompt: null })
    }
  }

  const choose = id => {
    const picked = prompts.find(prompt => prompt.id === id)

    setNaming(null)
    setProblem(null)
    change(picked ? { prompt: picked.id, text: picked.text } : { prompt: null })
  }

  const actions = naming === null
    ? [
        chosen ? jsx(Button, { disabled: busy, onClick: remove, size: 'sm', variant: 'ghost', children: 'Delete' }, 'delete') : null,
        jsx(Button, {
          disabled: busy || !text || (chosen !== null && chosen.text === draft.text),
          onClick: () => (chosen ? void save(chosen.name) : setNaming('')),
          size: 'sm',
          variant: 'outline',
          children: chosen ? 'Save changes' : 'Save prompt'
        }, 'save')
      ]
    : [
        jsx('input', {
          'aria-label': 'Prompt name',
          autoFocus: true,
          maxLength: PROMPT_NAME_MAX_CHARACTERS,
          onChange: event => setNaming(event.target.value),
          onKeyDown: event => {
            if (event.key === 'Enter' && naming.trim() && !busy) {
              void save(naming)
            } else if (event.key === 'Escape') {
              setNaming(null)
            }
          },
          placeholder: 'Prompt name',
          value: naming
        }, 'name'),
        jsx(Button, { onClick: () => setNaming(null), size: 'sm', variant: 'ghost', children: 'Cancel' }, 'cancel'),
        jsx(Button, { disabled: busy || !naming.trim(), onClick: () => void save(naming), size: 'sm', children: 'Save' }, 'save')
      ]

  return jsxs('div', {
    className: 'cs-bm-prompt',
    children: [
      jsx('textarea', {
        'aria-label': 'Prompt',
        maxLength: PROMPT_MAX_CHARACTERS,
        onChange: event => change({ text: event.target.value }),
        placeholder: 'Describe the game to make',
        rows: 6,
        value: draft.text
      }),
      jsxs('div', {
        className: 'cs-bm-bar',
        children: [
          jsxs('select', {
            'aria-label': 'Saved prompt',
            disabled: busy,
            onChange: event => choose(event.target.value),
            value: chosen?.id ?? '',
            children: [
              jsx('option', { value: '', children: 'Unsaved prompt' }, 'none'),
              ...prompts.map(prompt => jsx('option', { value: prompt.id, children: prompt.name }, prompt.id))
            ]
          }),
          jsx('span', { className: 'cs-bm-grow' }),
          ...actions
        ]
      }),
      problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }) : null
    ]
  })
}
