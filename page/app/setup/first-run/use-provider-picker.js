import { host, useEffect, useState } from '#sdk'

export const SOURCE_LABELS = { api_key: 'API key', token: 'API token', shared_oauth: 'Shared sign-in', sign_in: 'Browser sign-in', unavailable: 'Unavailable' }

let skipped = Promise.resolve()

export const afterSkip = () => skipped

export const skipProviders = skip => (skipped = skipped.then(skip).catch(error => host.notify({ kind: 'error', message: error.message })))

export const sourceLabel = source => `${SOURCE_LABELS[source.kind]} · ${source.profile}`

export const importLabel = (rows, selected) =>
  rows.length ? ['Import', selected.length || null, selected.length === 1 ? 'provider' : 'providers'].filter(Boolean).join(' ') : 'Continue'

export function useProviderPicker({ request, onDone, ready = true }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState({})
  const [sources, setSources] = useState({})
  const [revision, setRevision] = useState(null)
  const [model, setModel] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [login, setLogin] = useState(null)
  useEffect(() => {
    if (!ready) return undefined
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
  }, [request, refresh, ready])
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
  return {
    rows, picked, model, setModel, error, busy, login, sourceFor, selected, opts, choice, perform,
    toggle: provider => { revise(); setPicked({ ...picked, [provider]: !picked[provider] }) },
    pickSource: (provider, id) => { revise(); setSources({ ...sources, [provider]: id }) },
    reload: () => { revise(); setRefresh(n => n + 1) }
  }
}
