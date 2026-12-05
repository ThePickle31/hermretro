// The benchmark's lineup: the models a batch runs on, in order, the panel that adds them, the lineups saved by
// name to start from, and the effort every model is asked for.
import { Button, Codicon, jsx, jsxs, useEffect, useMemo, useState } from '#sdk'
import { RPC_BENCHMARK_LINEUP_DELETE, RPC_BENCHMARK_LINEUP_SAVE } from '#app/rpc.js'
import { EFFORTS, modelName, ProviderMark, providerMarks } from '#pages/build/index.js'
import { ModelPanel } from './model-panel.js'
import { SavedBar } from './saved-bar.js'
import { useStoreChange } from './use-store-change.js'

// The backend's own limit (backend/benchmark/store.py).
export const LINEUP_MAX_MODELS = 24

const sameModels = (first, second) => first.length === second.length && first.every((pair, index) => pair.provider === second[index].provider && pair.model === second[index].model)

function ModelChip({ pair, mark, provider, missing, onRemove }) {
  const { name } = modelName(pair.model)

  return jsxs('span', {
    className: `cs-bm-chip${missing ? ' missing' : ''}`,
    title: `${pair.model} · ${provider?.name ?? pair.provider}`,
    children: [
      missing
        ? jsx('span', { 'aria-label': 'Not available', className: 'cs-bm-chip-mark', role: 'img', title: 'Not available', children: jsx(Codicon, { name: 'warning', size: 12 }) })
        : jsx(ProviderMark, { className: 'cs-bm-chip-mark', letters: mark, slug: pair.provider }),
      jsx('span', { className: 'cs-bm-chip-name', children: name }),
      jsx('button', { 'aria-label': `Remove ${name}`, onClick: onRemove, title: 'Remove', type: 'button', children: jsx(Codicon, { name: 'close', size: 11 }) })
    ]
  })
}

/** `kept` is the page's draft (draft.js) and `draft` what it holds now; `show({ lineups })` puts a new list on the
 *  page. `state.lineups` is null when the saved lineups cannot be read: the lineup stays, its saved bar goes off. */
export function ModelsBox({ ctx, target, state, kept, draft, catalog, call, reread, show }) {
  const lineups = state.lineups ?? []
  const { models, effort } = draft
  const change = useStoreChange({ call, store: state.store, reread })
  const [open, setOpen] = useState(false)
  // The chosen lineup. Until the owner chooses here it is the one the models equal, worked out from the lineups
  // as they are now. Once they choose, save, delete or edit the models it is `bound`: that lineup, or none for
  // Unsaved lineup, whatever the models then equal, so Save changes stays with it.
  // Models the store brings in from another window undo the binding, and may come without the lineups that window
  // saved (a save's answer holds none): the store is read again, and until a read asked for since then answers
  // the lineups here are not `current`, so none is chosen or bound and the saved bar is off.
  const [bound, setBound] = useState(null)
  const [took, setTook] = useState({ taken: draft.taken, at: 0 })
  const current = state.lineups !== null && draft.taken === took.taken && state.asked >= took.at
  const chosen = current ? (lineups.find(lineup => (bound ? lineup.id === bound.id : sameModels(lineup.models, models))) ?? null) : null

  useEffect(() => {
    if (draft.taken !== took.taken) {
      setTook({ taken: draft.taken, at: Date.now() })
      setBound(null)
      reread()
    }
  }, [draft.taken])

  const marks = useMemo(() => providerMarks(catalog.providers), [catalog.providers])

  const toggle = pair => {
    const without = models.filter(other => other.provider !== pair.provider || other.model !== pair.model)

    if (without.length < models.length || models.length < LINEUP_MAX_MODELS) {
      if (current) {
        setBound({ id: chosen?.id ?? null })
      }

      kept.change({ models: without.length < models.length ? without : [...models, pair] })
    }
  }

  const save = async (name, id) => {
    const answer = await change.ask(RPC_BENCHMARK_LINEUP_SAVE, { id, name, models })

    if (answer) {
      show({ lineups: answer.lineups })
      setBound({ id: answer.lineup })
    }

    return Boolean(answer)
  }

  const remove = async () => {
    const answer = await change.ask(RPC_BENCHMARK_LINEUP_DELETE, { id: chosen.id })

    if (answer) {
      show({ lineups: answer.lineups })
      setBound({ id: null })
    }
  }

  const choose = id => {
    const picked = lineups.find(lineup => lineup.id === id)

    change.forget()
    setBound({ id: picked?.id ?? null })

    if (picked) {
      kept.change({ models: picked.models })
    }
  }

  return jsxs('div', {
    className: 'cs-bm-box cs-bm-models',
    children: [
      jsxs('div', {
        className: 'cs-bm-head',
        children: [
          jsx('h3', { children: 'Models' }),
          jsx('span', { className: 'cs-bm-count', children: models.length ? String(models.length) : null }),
          jsx('span', { className: 'cs-bm-grow' }),
          jsx('span', { className: 'cs-bm-label', id: 'cs-bm-effort', children: 'Effort' }),
          jsx('div', {
            'aria-labelledby': 'cs-bm-effort',
            className: 'cs-bm-effort',
            role: 'radiogroup',
            children: EFFORTS.map(([key, label]) =>
              jsx('button', { 'aria-checked': key === effort, onClick: () => kept.change({ effort: key }), role: 'radio', type: 'button', children: label }, key)
            )
          })
        ]
      }),
      jsxs('div', {
        'aria-label': 'Lineup',
        className: 'cs-bm-chips',
        role: 'group',
        children: [
          ...models.map(pair =>
            jsx(ModelChip, {
              mark: marks.get(pair.provider) ?? pair.provider.slice(0, 1).toUpperCase(),
              missing: !catalog.available(pair),
              onRemove: () => toggle(pair),
              pair,
              provider: catalog.providers.find(item => item.slug === pair.provider)
            }, `${pair.provider}:${pair.model}`)
          ),
          jsxs(Button, {
            'aria-expanded': open,
            onClick: () => setOpen(!open),
            size: 'sm',
            variant: 'outline',
            children: [jsx(Codicon, { name: open ? 'chevron-up' : 'add', size: 12 }), open ? 'Done' : 'Add models']
          })
        ]
      }),
      open ? jsx(ModelPanel, { catalog, ctx, full: models.length >= LINEUP_MAX_MODELS, models, onToggle: toggle, settingsHere: target.here }) : null,
      jsx(SavedBar, {
        busy: change.busy,
        changed: chosen ? !sameModels(chosen.models, models) : true,
        chosen,
        items: lineups,
        off: !current,
        onChoose: choose,
        onDelete: remove,
        onSave: save,
        savable: models.length > 0,
        what: 'lineup'
      }),
      change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null
    ]
  })
}
