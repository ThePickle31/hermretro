// The benchmark's lineup: the models a batch runs on, in order, behind one pill that opens them: the panel that adds
// models and the lineups saved by name to start from.
import { Button, Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, jsx, jsxs, useEffect, useMemo, useRef, useState } from '#sdk'
import { RPC_BENCHMARK_LINEUP_DELETE, RPC_BENCHMARK_LINEUP_SAVE } from '#app/rpc.js'
import { modelName, ProviderMark, providerMarks } from '#pages/build/index.js'
import { ModelPanel } from './model-panel.js'
import { SavedMenu } from './saved-menu.js'
import { useStoreChange } from './use-store-change.js'

// The backend's own limit (backend/benchmark/store.py).
export const LINEUP_MAX_MODELS = 24
const PILL_MOST_MARKS = 6

const NotAvailable = () => jsx('span', { 'aria-label': 'Not available', className: 'cs-bm-chip-mark', role: 'img', title: 'Not available', children: jsx(Codicon, { name: 'warning', size: 12 }) })

const sameModels = (first, second) => first.length === second.length && first.every((pair, index) => pair.provider === second[index].provider && pair.model === second[index].model)

function ModelChip({ pair, mark, provider, missing, onRemove }) {
  const { name } = modelName(pair.model)

  return jsxs('span', {
    className: `cs-bm-chip${missing ? ' missing' : ''}`,
    title: `${pair.model} · ${provider?.name ?? pair.provider}`,
    children: [
      missing
        ? jsx(NotAvailable, {})
        : jsx(ProviderMark, { className: 'cs-bm-chip-mark', letters: mark, slug: pair.provider }),
      jsx('span', { className: 'cs-bm-chip-name', children: name }),
      jsx('button', { 'aria-label': `Remove ${name}`, onClick: onRemove, title: 'Remove', type: 'button', children: jsx(Codicon, { name: 'close', size: 11 }) })
    ]
  })
}

/** `kept` is the page's draft (draft.js) and `draft` what it holds now; `show({ lineups })` puts a new list on the
 *  page. `state.lineups` is null when the saved lineups cannot be read: the lineup stays, its saved menu goes off. */
export function ModelsBox({ ctx, target, state, kept, draft, catalog, call, reread, show }) {
  const lineups = state.lineups ?? []
  const { models } = draft
  const change = useStoreChange({ call, store: state.store, reread })
  const [open, setOpen] = useState(false)
  const pill = useRef(null)
  // The chosen lineup. Until the owner chooses here it is the one the models equal, worked out from the lineups
  // as they are now. Once they choose, save, delete or edit the models it is `bound`: that lineup, or none for
  // Unsaved lineup, whatever the models then equal, so Save changes stays with it.
  // Models the store brings in from another window undo the binding. A save's answer brings them without the
  // lineups that window saved, so the store is read again, and until a read asked for since then answers the
  // lineups here are not `current`: none is chosen or bound and the saved menu is off.
  const [bound, setBound] = useState(null)
  const current = state.lineups !== null && state.asked >= draft.alone
  const chosen = current ? (lineups.find(lineup => (bound ? lineup.id === bound.id : sameModels(lineup.models, models))) ?? null) : null

  useEffect(() => {
    setBound(null)

    if (state.asked < draft.alone) {
      reread()
    }
  }, [draft.taken])

  const marks = useMemo(() => providerMarks(catalog.providers), [catalog.providers])

  const toggle = pair => {
    const without = models.filter(other => other.provider !== pair.provider || other.model !== pair.model)

    if (without.length < models.length || models.length < LINEUP_MAX_MODELS) {
      // While the lineups are not current this binds to none: the edit stays unsaved whatever the read brings.
      setBound({ id: chosen?.id ?? null })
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

  const mark = pair => marks.get(pair.provider) ?? pair.provider.slice(0, 1).toUpperCase()
  const id = pair => `${pair.provider}:${pair.model}`

  return [
    jsxs('button', {
      'aria-haspopup': 'dialog',
      className: 'cs-bm-pill',
      onClick: () => setOpen(true),
      ref: pill,
      type: 'button',
      children: [
        models.length
          ? jsx('span', {
              'aria-hidden': true,
              className: 'cs-bm-marks',
              children: models.slice(0, PILL_MOST_MARKS).map(pair => jsx('i', { children: jsx(ProviderMark, { className: 'cs-bm-chip-mark', letters: mark(pair), slug: pair.provider }) }, id(pair)))
            }, 'marks')
          : null,
        models.every(catalog.available) ? null : jsx(NotAvailable, {}, 'missing'),
        jsx('span', { children: models.length ? `${models.length} ${models.length === 1 ? 'model' : 'models'}` : 'Add models' }, 'count'),
        jsx(Codicon, { name: 'chevron-down', size: 12 }, 'more')
      ]
    }, 'pill'),
    jsx(Dialog, {
      open,
      onOpenChange: setOpen,
      children: open
        ? jsxs(DialogContent, {
            className: 'cs-bm-sheet',
            onCloseAutoFocus: event => {
              event.preventDefault()
              pill.current?.focus()
            },
            showCloseButton: false,
            children: [
              jsx(DialogHeader, { children: jsx(DialogTitle, { children: 'Models' }) }),
              jsxs('div', {
                className: 'cs-bm-foot',
                children: [
                  jsx(SavedMenu, {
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
                  jsx('span', { className: 'cs-bm-grow' }),
                  jsx(Button, { onClick: () => setOpen(false), size: 'sm', variant: 'outline', children: 'Done' })
                ]
              }),
              change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null,
              jsx('div', {
                'aria-label': 'Lineup',
                className: 'cs-bm-chips',
                role: 'group',
                children: models.map(pair =>
                  jsx(ModelChip, { mark: mark(pair), missing: !catalog.available(pair), onRemove: () => toggle(pair), pair, provider: catalog.providers.find(item => item.slug === pair.provider) }, id(pair))
                )
              }),
              jsx(ModelPanel, { catalog, ctx, full: models.length >= LINEUP_MAX_MODELS, models, onToggle: toggle, settingsHere: target.here })
            ]
          })
        : null
    }, 'sheet')
  ]
}
