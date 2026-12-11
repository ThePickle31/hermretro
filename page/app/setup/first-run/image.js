// One choice: the card is the studio's image provider, and a row under it takes its place.
import { host, jsx, jsxs, useState } from '#sdk'
import { usePageArt } from '#app/art.js'
import { ACCOUNTS_HREF } from '#app/ids.js'
import { Working } from '#shared/ui/working.js'
import { ImageKeyForm } from './image-key-form.js'
import { ProviderLogo } from './logo.js'
import { pricedModel, readyImage as ready, useImagePicker } from './use-image-picker.js'

export function ImagePicker({ request, read, onDone, onCancel }) {
  usePageArt(read)
  const [open, setOpen] = useState(false)
  const { rows, picked, setPicked, models, model, setModel, adding, setAdding, keys, setKeys, error, busy, run, saveKeys, chosen, others, reload } = useImagePicker({ request })
  const actions = row => ready(row) ? jsx('button', { type: 'button', disabled: busy, onClick: () => setPicked(row.id), children: 'Use' }) : jsxs('span', { children: [
    !!row.keys.length && adding !== row.id && jsx('button', { type: 'button', disabled: busy, onClick: () => { setKeys({}); setAdding(row.id) }, children: 'Add key' }),
    row.status === 'needs_sign_in' && jsx('button', { type: 'button', onClick: () => host.navigate(ACCOUNTS_HREF), children: 'Sign in' })
  ] })
  const line = row => [
    jsxs('div', { className: 'cs-fr-row cs-fr-act', children: [
      jsx(ProviderLogo, { id: row.id, label: row.label }), jsx('strong', { children: row.label }), actions(row)
    ] }, row.id),
    adding === row.id && jsx(ImageKeyForm, { row, keys, setKeys, busy, onSave: async () => { if (await saveKeys(row)) setPicked(row.id) } }, `${row.id}-key`)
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
        children: (models ?? []).map(item => jsx('option', { value: item.id, children: pricedModel(item) }, item.id)) })
    ] }),
    chosen && !!others.length && jsxs('button', { type: 'button', className: 'cs-fr-toggle', 'aria-expanded': open, onClick: () => setOpen(!open),
      children: [jsx('span', { children: 'Other providers' }), jsx('span', { children: `${others.length} ${open ? '⌄' : '›'}` })] }),
    rows && (open || !chosen) && jsx('div', { children: [...group('Ready', others.filter(ready)), ...group('Needs setup', others.filter(row => !ready(row)))] }),
    error && jsx('p', { role: 'alert', children: error }),
    jsxs('div', { className: 'cs-fr-actions', children: [
      jsx('button', { type: 'button', className: 'cs-fr-primary', disabled: busy || !chosen || !model,
        onClick: () => void run(async () => { await request('image_select', { provider: picked, model }); onDone() }), children: onCancel ? 'Save' : 'Continue' }),
      error && jsx('button', { type: 'button', disabled: busy, onClick: reload, children: 'Refresh' }),
      onCancel ? jsx('button', { type: 'button', disabled: busy, onClick: onCancel, children: 'Cancel' })
        : jsx('button', { type: 'button', disabled: busy, onClick: () => void run(async () => { await request('skip_image'); onDone() }), children: 'Skip for now' })
    ] })
  ] })
}
