// One choice: the card is the studio's image provider, and a row under it takes its place.
import { host, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { ACCOUNTS_HREF } from '#app/ids.js'
import { Working } from '#shared/ui/working.js'
import { ProviderLogo } from './logo.js'

const ready = row => row.status === 'ready'
const priced = model => model.price ? `${model.label} · ${model.price}` : model.label

export function ImagePicker({ request, onDone, onCancel }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState(null)
  const [models, setModels] = useState(null)
  const [model, setModel] = useState('')
  const [open, setOpen] = useState(false)
  const [adding, setAdding] = useState(null)
  const [keys, setKeys] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const saved = useRef(null)
  useEffect(() => {
    let current = true
    setRows(null)
    setPicked(null)
    setError('')
    request('image_options').then(answer => {
      if (!current) return
      saved.current = answer.selected
      setRows(answer.providers)
      setPicked((answer.providers.find(row => row.id === answer.selected.provider && ready(row)) ?? answer.providers.find(ready))?.id ?? null)
    }, reason => { if (current) setError(reason.message) })
    return () => { current = false }
  }, [request, refresh])
  useEffect(() => {
    if (!picked) return undefined
    let current = true
    setModels(null)
    setModel('')
    request('image_models', { provider: picked }).then(answer => {
      if (!current) return
      const kept = saved.current.provider === picked && answer.models.some(item => item.id === saved.current.model)
      setModels(answer.models)
      setModel(kept ? saved.current.model : answer.default ?? answer.models[0]?.id ?? '')
    }, reason => { if (current) setError(reason.message) })
    return () => { current = false }
  }, [request, picked])
  const run = async work => {
    setBusy(true)
    setError('')
    try { await work() } catch (reason) { setError(reason.message) } finally { setBusy(false) }
  }
  const saveKeys = row => run(async () => {
    let answer
    for (const name of row.keys) if (keys[name]?.trim()) answer = await request('image_key', { provider: row.id, name, value: keys[name] })
    if (!answer) return
    setRows(answer.providers)
    setKeys({})
    if (answer.providers.some(item => item.id === row.id && ready(item))) { setAdding(null); setPicked(row.id) }
  })
  const chosen = rows?.find(row => row.id === picked)
  const others = (rows ?? []).filter(row => row !== chosen)
  const actions = row => ready(row) ? jsx('button', { type: 'button', disabled: busy, onClick: () => setPicked(row.id), children: 'Use' }) : jsxs('span', { children: [
    !!row.keys.length && jsx('button', { type: 'button', disabled: busy, onClick: () => { setKeys({}); setAdding(row.id) }, children: 'Add key' }),
    row.status === 'needs_sign_in' && jsx('button', { type: 'button', onClick: () => host.navigate(ACCOUNTS_HREF), children: 'Sign in' })
  ] })
  const line = row => [
    jsxs('div', { className: 'cs-fr-row cs-fr-act', children: [
      jsx(ProviderLogo, { id: row.id, label: row.label }), jsx('strong', { children: row.label }), adding === row.id ? null : actions(row)
    ] }, row.id),
    adding === row.id && jsxs('form', { className: 'cs-fr-key', onSubmit: event => { event.preventDefault(); void saveKeys(row) }, children: [
      ...row.keys.map(name => jsx('input', { type: 'password', autoComplete: 'off', placeholder: name, 'aria-label': name, disabled: busy,
        value: keys[name] ?? '', onChange: event => setKeys({ ...keys, [name]: event.target.value }) }, name)),
      jsx('button', { type: 'submit', disabled: busy || !row.keys.some(name => keys[name]?.trim()), children: 'Save' })
    ] }, `${row.id}-key`)
  ]
  const group = (title, items) => items.length ? [jsx('div', { className: 'cs-fr-group', children: title }, title), ...items.flatMap(line)] : []
  return jsxs('section', { className: 'cs-fr-providers', 'aria-label': 'Image generation', children: [
    jsxs('div', { className: 'cs-fr-list-head', children: [jsx('h2', { children: 'Image generation' }),
      rows && jsx('span', { children: `${rows.filter(ready).length} ready` })] }),
    !rows && !error && jsx(Working, { quiet: true, children: 'Finding image providers…' }),
    chosen && jsxs('div', { className: 'cs-fr-one', children: [
      jsx(ProviderLogo, { id: chosen.id, label: chosen.label }),
      jsxs('div', { children: [jsx('strong', { children: chosen.label }), jsx('small', { children: 'Ready' })] }),
      jsx('select', { 'aria-label': 'Model', disabled: busy || !models, value: model, onChange: event => setModel(event.target.value),
        children: (models ?? []).map(item => jsx('option', { value: item.id, children: priced(item) }, item.id)) })
    ] }),
    chosen && !!others.length && jsxs('button', { type: 'button', className: 'cs-fr-toggle', 'aria-expanded': open, onClick: () => setOpen(!open),
      children: [jsx('span', { children: 'Other providers' }), jsx('span', { children: `${others.length} ${open ? '⌄' : '›'}` })] }),
    rows && (open || !chosen) && jsx('div', { children: [...group('Ready', others.filter(ready)), ...group('Needs setup', others.filter(row => !ready(row)))] }),
    error && jsx('p', { role: 'alert', children: error }),
    jsxs('div', { className: 'cs-fr-actions', children: [
      jsx('button', { type: 'button', className: 'cs-fr-primary', disabled: busy || !chosen || !model,
        onClick: () => void run(async () => { await request('image_select', { provider: picked, model }); onDone() }), children: onCancel ? 'Save' : 'Continue' }),
      error && jsx('button', { type: 'button', disabled: busy, onClick: () => setRefresh(n => n + 1), children: 'Refresh' }),
      onCancel ? jsx('button', { type: 'button', disabled: busy, onClick: onCancel, children: 'Cancel' })
        : jsx('button', { type: 'button', disabled: busy, onClick: () => void run(async () => { await request('skip_image'); onDone() }), children: 'Skip for now' })
    ] })
  ] })
}
