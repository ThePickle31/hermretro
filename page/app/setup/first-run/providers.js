// Keys are provider IDs. Selecting a connection never changes the order of the inventory.
import { jsx, jsxs, useEffect, useState } from '#sdk'
import { providerLogo } from '#shared/art/providers/index.js'

const labels = { api_key: 'API key', token: 'API token', shared_oauth: 'Shared sign-in', sign_in: 'Browser sign-in', unavailable: 'Unavailable' }

export function ProviderPicker({ request, onDone }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState({})
  const [sources, setSources] = useState({})
  const [revision, setRevision] = useState(null)
  const [filter, setFilter] = useState('')
  const [model, setModel] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [login, setLogin] = useState(null)
  useEffect(() => {
    let current = true
    setRows(null)
    setPicked({})
    setSources({})
    setModel('')
    setLogin(null)
    setError('')
    request('discover_providers').then(answer => {
      if (current) { setRevision(answer.model_revision); setRows(answer.providers) }
    }, reason => { if (current) setError(reason.message) })
    return () => { current = false }
  }, [request, refresh])
  const sourceFor = row => row.sources.find(item => item.id === sources[row.provider]) ?? row.sources.find(item => item.kind !== 'unavailable') ?? row.sources[0]
  const selected = (rows ?? []).filter(row => picked[row.provider]).map(sourceFor).filter(source => source.kind !== 'unavailable')
  const opts = selected.flatMap(source => source.models.map(name => ({ source: source.id, model: name })))
  const choice = opts.find(opt => JSON.stringify(opt) === model)
  const perform = async action => {
    setBusy(true)
    setError('')
    try {
      if (action === 'skip_providers') {
        await request(action)
      } else {
        await request(action, { source: login?.source, sources: selected.map(s => s.id),
          default_model: choice ? { ...choice, revision } : null }, action === 'provider_sign_in' ? 315_000 : undefined)
      }
      onDone()
    } catch (reason) {
      setError(reason.message)
      setLogin(reason.code === 'SIGN_IN_REQUIRED' ? reason : null)
    } finally {
      setBusy(false)
    }
  }
  const revise = () => { setLogin(null); setError('') }
  const visible = (rows ?? []).filter(row => row.label.toLowerCase().includes(filter.trim().toLowerCase()))
  return jsxs('section', { className: 'cs-fr-providers', 'aria-label': 'Model providers', children: [
    jsxs('div', { className: 'cs-fr-list-head', children: [jsx('h2', { children: 'Model providers' }),
      rows && jsx('span', { children: `${rows.length} found` })] }),
    rows?.length > 6 && jsx('input', { type: 'search', placeholder: 'Find a provider…', 'aria-label': 'Find a provider',
      value: filter, onChange: e => setFilter(e.target.value) }),
    jsx('div', { className: 'cs-fr-list', children: visible.map(row => {
      const source = sourceFor(row), active = !!picked[row.provider]
      const logo = providerLogo(row.provider)
      return jsxs('div', { className: 'cs-fr-row', 'data-picked': active || undefined, children: [
        logo ? jsxs('span', { className: 'cs-fr-logo', 'aria-hidden': true, children: [
          jsx('img', { alt: '', src: logo.light }), jsx('img', { alt: '', src: logo.dark ?? logo.light })
        ] }) : jsx('b', { 'aria-hidden': true, children: row.label.slice(0, 1) }),
        jsxs('div', { children: [jsx('strong', { children: row.label }), row.sources.length > 1
          ? jsx('select', { 'aria-label': `Source for ${row.label}`, disabled: busy, value: source.id,
              onChange: e => { revise(); setSources({ ...sources, [row.provider]: e.target.value }) },
              children: row.sources.map(s => jsx('option', { value: s.id, children: s.profile }, s.id)) })
          : jsx('small', { children: source.profile })] }),
        jsx('small', { title: source.reason || undefined, children: labels[source.kind] }),
        jsx('button', { type: 'button', disabled: busy || source.kind === 'unavailable', 'aria-label': `${active ? 'Remove' : 'Add'} ${row.label}`,
          'aria-pressed': active, onClick: () => { revise(); setPicked({ ...picked, [row.provider]: !active }) },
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
      login?.browser && jsx('button', { type: 'button', disabled: busy, onClick: () => void perform('provider_sign_in'), children: 'Sign in' }),
      rows && jsx('button', { type: 'button', className: 'cs-fr-primary', disabled: busy || (rows.length > 0 && !selected.length),
        onClick: () => void perform('import_providers'), children: rows.length ? `Import ${selected.length || ''} provider${selected.length === 1 ? '' : 's'}` : 'Continue' }),
      error && jsx('button', { type: 'button', disabled: busy, onClick: () => { revise(); setRefresh(n => n + 1) }, children: 'Refresh' }),
      jsx('button', { type: 'button', disabled: busy, onClick: () => void perform('skip_providers'), children: 'Skip for now' })
    ] })
  ] })
}
