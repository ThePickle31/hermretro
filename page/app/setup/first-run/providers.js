// Keys are provider IDs. Selecting a connection never changes the order of the inventory.
import { jsx, jsxs, useState } from '#sdk'
import { usePageArt } from '#app/art.js'
import { ProviderConnections } from './provider-connections.jsx'
import { ProviderLogo } from './logo.js'
import { importLabel, SOURCE_LABELS, useProviderPicker } from './use-provider-picker.js'

export function ProviderPicker({ ctx, request, read, restartNeeded, onDone, skipOnLeave }) {
  usePageArt(read)
  const [filter, setFilter] = useState('')
  const picker = useProviderPicker({ ctx, request, restartNeeded, onDone, skipOnLeave })
  if (picker.inventory) return jsx(ProviderConnections, { picker, ctx, read, settings: skipOnLeave })
  const { rows, picked, model, setModel, error, busy, login, sourceFor, selected, opts, choice, perform, toggle, pickSource, reload, opened } = picker
  const visible = (rows ?? []).filter(row => row.label.toLowerCase().includes(filter.trim().toLowerCase()))
  return jsxs('section', { className: 'cs-fr-providers', 'aria-label': 'Model providers', children: [
    jsxs('div', { className: 'cs-fr-list-head', children: [jsx('h2', { children: 'Model providers' }),
      rows && jsx('span', { children: `${rows.length} found` })] }),
    rows?.length > 6 && jsx('input', { type: 'search', placeholder: 'Find a provider…', 'aria-label': 'Find a provider',
      value: filter, onChange: e => setFilter(e.target.value) }),
    jsx('div', { className: 'cs-fr-list', children: visible.map(row => {
      const source = sourceFor(row), active = !!picked[row.provider]
      return jsxs('div', { className: 'cs-fr-row', 'data-picked': active || undefined, children: [
        jsx(ProviderLogo, { id: row.provider, label: row.label }),
        jsxs('div', { children: [jsx('strong', { children: row.label }), row.sources.length > 1
          ? jsx('select', { 'aria-label': `Source for ${row.label}`, disabled: busy, value: source.id,
              onChange: e => pickSource(row.provider, e.target.value),
              children: row.sources.map(s => jsx('option', { value: s.id, children: s.profile }, s.id)) })
          : jsx('small', { children: source.profile })] }),
        jsx('small', { title: source.reason || undefined, children: SOURCE_LABELS[source.kind] }),
        jsx('button', { type: 'button', disabled: busy || source.kind === 'unavailable', 'aria-label': `${active ? 'Remove' : 'Add'} ${row.label}`,
          'aria-pressed': active, onClick: () => toggle(row.provider),
          children: source.kind === 'unavailable' ? '–' : active ? '✓' : '+' })
      ] }, row.provider)
    }) }),
    rows && !visible.length && jsx('p', { children: rows.length ? 'No matching providers' : 'No provider connections found' }),
    !rows && !error && jsx('p', { role: 'status', children: 'Finding providers…' }),
    !!opts.length && jsxs('label', { className: 'cs-fr-model', children: ['Default model',
      jsxs('select', { value: choice ? model : '', disabled: busy, onChange: e => setModel(e.target.value), children: [
        jsx('option', { value: '', children: 'Choose a model' }), ...opts.map(opt => jsx('option', {
          value: JSON.stringify(opt), children: opt.model }, JSON.stringify(opt))) ] })] }),
    error && jsx('p', { role: 'alert', children: error }),
    jsxs('div', { className: 'cs-fr-actions', children: [
      login?.browser && jsx('button', { type: 'button', disabled: busy || !opened, onClick: () => void perform('provider_sign_in'), children: 'Sign in' }),
      rows && jsx('button', { type: 'button', className: 'cs-fr-primary', disabled: busy || !opened || (rows.length > 0 && !selected.length),
        onClick: () => void perform('import_providers'), children: importLabel(rows, selected) }),
      error && jsx('button', { type: 'button', disabled: busy, onClick: reload, children: 'Refresh' }),
      jsx('button', { type: 'button', disabled: busy || !opened, onClick: () => void perform('skip_providers'), children: 'Skip for now' })
    ] })
  ] })
}
