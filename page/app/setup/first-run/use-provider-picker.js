import { useEffect, useRef, useState } from '#sdk'

export const SOURCE_LABELS = { api_key: 'API key', token: 'API token', shared_oauth: 'Shared sign-in', sign_in: 'Browser sign-in', unavailable: 'Unavailable' }

export const sourceLabel = source => `${SOURCE_LABELS[source.kind]} · ${source.profile}`

export const importLabel = (rows, selected) =>
  rows.length ? ['Import', selected.length || null, selected.length === 1 ? 'provider' : 'providers'].filter(Boolean).join(' ') : 'Continue'

const leave = (request, visit) => void Promise.resolve().then(() => request('skip_providers', { visit })).catch(() => {})

export function useProviderPicker({ request, onDone, ready = true, skipOnLeave = false }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState({})
  const [sources, setSources] = useState({})
  const [revision, setRevision] = useState(null)
  const [model, setModel] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [login, setLogin] = useState(null)
  const visit = useRef(null)
  useEffect(() => {
    if (!ready) return undefined
    let current = true
    setRows(null)
    setPicked({})
    setSources({})
    setModel('')
    setLogin(null)
    setError('')
    request('manage_providers').then(opened => {
      if (!current) {
        if (skipOnLeave) leave(request, opened.visit)
        return
      }
      visit.current = opened.visit
      return request('discover_providers', { visit: opened.visit }).then(answer => {
        if (current) { setRevision(answer.model_revision); setRows(answer.providers) }
      })
    }).catch(reason => { if (current) setError(reason.message) })
    return () => {
      current = false
      if (skipOnLeave && visit.current) leave(request, visit.current)
      visit.current = null
    }
  }, [request, refresh, ready])
  const sourceFor = row => row.sources.find(item => item.id === sources[row.provider]) ?? row.sources.find(item => item.kind !== 'unavailable') ?? row.sources[0]
  const selected = (rows ?? []).filter(row => picked[row.provider]).map(sourceFor).filter(source => source.kind !== 'unavailable')
  const opts = selected.flatMap(source => source.models.map(name => ({ source: source.id, model: name })))
  const choice = opts.find(opt => JSON.stringify(opt) === model)
  const perform = async action => {
    const opened = visit.current
    setBusy(true)
    setError('')
    try {
      if (action === 'skip_providers') {
        await request(action, { visit: opened })
      } else {
        await request(action, { visit: opened, source: login?.source, sources: selected.map(s => s.id),
          default_model: choice ? { ...choice, revision } : null }, action === 'provider_sign_in' ? 315_000 : undefined)
      }
      if (visit.current === opened) visit.current = null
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
