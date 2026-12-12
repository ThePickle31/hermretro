import { useEffect, useRef, useState } from '#sdk'
import { reconcilePreference } from './provider-preference.js'
import { RESTART_TO_LOAD } from './route.js'

export const SOURCE_LABELS = { api_key: 'API key', token: 'API token', shared_oauth: 'Shared sign-in', sign_in: 'Browser sign-in', unavailable: 'Unavailable', plugin: 'Hermes plugin', native: 'Hermes sign-in', local: 'Local', browser_key: 'Browser key', external_process: 'External sign-in', aws_sdk: 'AWS identity', vertex: 'Google identity', oauth_device_code: 'Device code', oauth_external: 'Account', oauth_minimax: 'Device code' }

export const sourceLabel = source => `${SOURCE_LABELS[source.kind]} · ${source.profile}`

export const importLabel = (rows, selected) =>
  rows.length ? ['Import', selected.length || null, selected.length === 1 ? 'provider' : 'providers'].filter(Boolean).join(' ') : 'Continue'

const leave = (request, visit) => void Promise.resolve().then(() => request('skip_providers', { visit })).catch(() => {})

export function useProviderPicker({ ctx, request, restartNeeded, onDone, ready = true, skipOnLeave = false }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState({})
  const [sources, setSources] = useState({})
  const [inventory, setInventory] = useState(null)
  const [revision, setRevision] = useState(null)
  const [model, setModel] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [login, setLogin] = useState(null)
  const [opened, setOpened] = useState(false)
  const [reopened, setReopened] = useState(false)
  const visit = useRef(null)
  useEffect(() => {
    if (!ready) return undefined
    let current = true
    setRows(null)
    setInventory(null)
    setPicked({})
    setSources({})
    setModel('')
    setLogin(null)
    setError('')
    setOpened(false)
    setReopened(false)
    restartNeeded().then(stale => {
      if (stale) throw new Error(RESTART_TO_LOAD)
      return current && request('manage_providers')
    }).then(answer => {
      if (!answer) return
      if (!answer.visit) throw new Error(RESTART_TO_LOAD)
      if (!current) {
        if (skipOnLeave) leave(request, answer.visit)
        return
      }
      reconcilePreference(ctx, answer)
      visit.current = answer.visit
      setOpened(true)
      return request('discover_providers', { visit: answer.visit, connections: true }).then(found => {
        if (!current) return
        if (Array.isArray(found.connections)) setInventory({ ...found, session: answer.session })
        setRevision(found.model_revision)
        setRows(found.providers)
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
    const open = visit.current
    if (!open) return
    setBusy(true)
    setError('')
    try {
      if (action === 'skip_providers') {
        await request(action, { visit: open })
      } else {
        await request(action, { visit: open, source: login?.source, sources: selected.map(s => s.id),
          default_model: choice ? { ...choice, revision } : null }, action === 'provider_sign_in' ? 315_000 : undefined)
      }
      if (visit.current === open) {
        visit.current = null
        setOpened(false)
      }
      onDone()
    } catch (reason) {
      setError(reason.message)
      setLogin(reason.code === 'SIGN_IN_REQUIRED' ? reason : null)
      if (reason.code === 'PROVIDERS_REOPENED') setReopened(true)
    } finally {
      setBusy(false)
    }
  }
  const revise = () => {
    setLogin(null)
    if (!reopened) setError('')
  }
  return {
    rows, picked, model, setModel, error, busy, login, opened, sourceFor, selected, opts, choice, perform,
    inventory, visit, request, onDone,
    toggle: provider => { revise(); setPicked({ ...picked, [provider]: !picked[provider] }) },
    pickSource: (provider, id) => { revise(); setSources({ ...sources, [provider]: id }) },
    reload: () => { revise(); setRefresh(n => n + 1) }
  }
}
