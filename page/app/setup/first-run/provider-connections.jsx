import { host, useEffect, useRef, useState, useQueryClient } from '#sdk'
import { ID, providerSettings } from '#app/ids.js'
import { RPC_STUDIO_CLAUDE_SIGN_IN } from '#app/rpc.js'
import { confirmedProvider, recordProviders } from '#app/models/selection.js'
import { ambientConnection, routingVisit } from '#app/routing.js'
import { reconcilePreference, stagePreference } from './provider-preference.js'
import { remember, stored } from '#shared/storage.js'
import { ProviderLogo } from './logo.js'
import { studioModels } from './route.js'
import { ProviderDefaults } from './provider-defaults.jsx'
import { importLabel, SOURCE_LABELS } from './use-provider-picker.js'

const claude = 'claude-subscription-directsdk-experimental'
const label = source => SOURCE_LABELS[source.method] ?? SOURCE_LABELS[source.kind] ?? 'Hermes'
const profileLabel = source => [source.profile, source.account].filter(Boolean).join(' · ')
const keyMethod = source => ['api_key', 'token', 'browser_key'].includes(source.method)
const menu = source => keyMethod(source) ? 'keys' : source.method === 'local' ? 'custom-endpoints' : 'accounts'

function openProvider(source) {
  const profile = source.method === 'shared_oauth' ? 'default' : ID
  host.navigate(providerSettings(menu(source), profile, ambientConnection()))
}

function sourceFor(row, selected) {
  return row.sources.find(s => s.id === selected[row.provider]) ?? row.sources.find(s => s.kind !== 'unavailable') ?? row.sources[0]
}

function Selection({ rows, selected, sources, change, warnings }) {
  const [query, setQuery] = useState('')
  const visible = rows.filter(row => row.label.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <div className="cs-fr-list-head"><h2>Import providers</h2><span>{rows.length} found</span></div>
    {rows.length > 6 && <input type="search" placeholder="Find a provider…" aria-label="Find a provider" value={query} onChange={e => setQuery(e.target.value)} />}
    <div className="cs-fr-list">
      {visible.map(row => {
        const source = sourceFor(row, { ...sources, ...selected })
        const checked = selected[row.provider] === source.id
        return <div key={row.provider} className="cs-fr-row cs-fr-select" data-picked={checked || undefined}>
          <button type="button" aria-pressed={checked} aria-label={(checked ? 'Remove ' : 'Add ') + row.label}
            disabled={source.kind === 'unavailable'} onClick={() => change(row, checked ? null : source.id)}>{checked ? '✓' : '+'}</button>
          <ProviderLogo id={row.provider} label={row.label} />
          <div><strong>{row.label}</strong>{source.plugin && <small>{source.plugin}</small>}</div>
          {row.sources.length === 1 ? <small>{profileLabel(source)}</small> :
            <select aria-label={'Source for ' + row.label} value={source.id} onChange={e => change(row, e.target.value, true)}>
              {row.sources.map(s => <option key={s.id} value={s.id}>{profileLabel(s)} · {label(s)}</option>)}
            </select>}
          <small title={source.reason || undefined}>{source.kind === 'unavailable' ? source.reason : label(source)}</small>
        </div>
      })}
    </div>
    {!visible.length && <p role="status">{rows.length ? 'No matching providers' : 'No provider connections found'}</p>}
    {!!warnings.length && <p role="alert">Could not scan {warnings.join(', ')}</p>}
  </>
}

function Account({ row, action, skip, status, retry }) {
  return <div className="cs-fr-row cs-fr-act">
    <ProviderLogo id={row.provider} label={row.label} />
    <div><strong>{row.label}</strong><small>{[label(row), profileLabel(row)].join(' · ')}</small>
      {status && <small role="status">{status}</small>}</div>
    <span>{action && <button type="button" onClick={action.run}>{action.label}</button>}
      {retry && <button type="button" onClick={retry}>Check again</button>}
      {skip && <button type="button" onClick={skip}>Skip</button>}</span>
  </div>
}

export function ProviderConnections({ ctx, picker, read, settings }) {
  const { inventory, request, visit, onDone, perform } = picker
  const client = useQueryClient()
  const key = 'providerSelection:' + inventory.session
  const [found, setFound] = useState(inventory)
  const [selected, setSelected] = useState(() => stored(ctx, key, {}) ?? {})
  const [sources, setSources] = useState({})
  const [phase, setPhase] = useState(inventory.connections.length && !Object.keys(selected).length ? 'accounts' : 'select')
  const [queue, setQueue] = useState([])
  const [enabling, setEnabling] = useState(null)
  const [models, setModels] = useState([])
  const [localOnly, setLocalOnly] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const running = useRef(false)
  const [catalogRevision, setCatalogRevision] = useState(0)
  const visitId = visit.current
  const current = () => visit.current === visitId && !!visitId
  const call = (action, extra = {}, timeout) => {
    if (!current()) throw new Error('Provider setup changed.')
    return request(action, { visit: visitId, connections: true, ...extra }, timeout)
  }
  const run = async fn => {
    if (running.current || !current()) return
    running.current = true
    setBusy(true)
    setError('')
    try { await fn() } catch (reason) { if (current()) setError(reason.message) }
    finally { running.current = false; setBusy(false) }
  }
  const rows = found.providers
  const choices = rows.map(row => ({ ...row, ...sourceFor(row, { ...sources, ...selected }) }))
    .filter(row => row.id === selected[row.provider] && row.kind !== 'unavailable')
  const change = (row, id, switching = false) => {
    if (switching) setSources({ ...sources, [row.provider]: id })
    const next = { ...selected }
    if (id && (!switching || selected[row.provider])) next[row.provider] = id
    else delete next[row.provider]
    setSelected(next)
    remember(ctx, key, next)
  }
  const scan = async () => {
    const next = await call('discover_providers')
    if (current()) setFound(next)
    return next
  }
  const catalog = async (refresh = false) => {
    const list = await studioModels(inventory.session, refresh)
    if (current()) {
      setModels(list)
      setCatalogRevision(n => n + 1)
    }
    return list
  }
  useEffect(() => {
    if (phase === 'accounts') void run(() => catalog())
  }, [])
  // Hermes warms its catalog after the first answer. Ignore replies overtaken by a user action.
  useEffect(() => {
    if (!catalogRevision || busy || (phase !== 'defaults' && phase !== 'accounts')) return
    let active = true
    const timer = setTimeout(async () => {
      if (!current() || running.current) return
      try {
        const list = await studioModels(inventory.session)
        if (active && current() && !running.current) setModels(list)
      } catch {
        // Keep the last confirmed list until a manual refresh.
      }
    }, 5000)
    return () => { active = false; clearTimeout(timer) }
  }, [catalogRevision, busy, phase, visitId])
  const done = async pick => {
    try {
      const owner = routingVisit()
      const id = pick ? stagePreference(ctx, inventory.session, visitId, pick, localOnly) : null
      const result = await call('finish_providers', {
        preference_id: id,
        default_model: pick && !localOnly ? { provider: pick.provider, model: pick.model, revision: found.model_revision } : null
      })
      if (current() && id) reconcilePreference(ctx, { session: inventory.session, provider_finish: { visit: visitId, id } })
      if (current() && result.provider_ids) recordProviders(owner, result.provider_ids)
    } catch (reason) {
      if (pick && reason.code === 'IMPORT_CONFLICT') setLocalOnly(true)
      throw reason
    }
    if (!current()) return
    remember(ctx, key, {})
    visit.current = null
    void client.invalidateQueries({ queryKey: [ID, 'models'] })
    onDone()
  }
  const connect = async (row, signIn = false) => {
    if (['native', 'existing'].includes(row.kind)) {
      if (signIn && row.plugin === claude) await read(RPC_STUDIO_CLAUDE_SIGN_IN, {}, 660_000)
      const studio = confirmedProvider(await catalog(row.kind === 'native'), row.provider)
      if (!studio?.authenticated) throw new Error('Sign in to ' + row.label + ' in HermRetro.')
    }
    const action = signIn && row.kind === 'sign_in' ? 'provider_sign_in' : 'import_providers'
    await call(action, { sources: [row.id], source: row.id, stage: true, profile: row.profile, studio_provider: row.provider }, signIn ? 315_000 : undefined)
    if (!current()) return
    setSelected(before => {
      const next = { ...before }
      delete next[row.provider]
      remember(ctx, key, next)
      return next
    })
    setFound(before => ({ ...before, connections: [...before.connections.filter(c => c.provider !== row.provider), row] }))
    setQueue(before => before.filter(item => item.id !== row.id))
  }
  const defaults = async () => {
    await scan()
    setLocalOnly(false)
    setPhase('defaults')
    await catalog(true)
  }
  const start = async () => {
    if (!choices.length) return done()
    setPhase('connect')
    setQueue(choices)
    const problems = []
    for (const row of choices) {
      if (['plugin', 'native', 'sign_in'].includes(row.kind)) continue
      try { await connect(row) } catch (reason) { problems.push(row.label + ' · ' + reason.message) }
    }
    if (problems.length) setError(problems.join(' '))
    else if (!choices.some(row => ['plugin', 'native', 'sign_in'].includes(row.kind))) await defaults()
    else await scan()
  }
  const enable = async row => {
    await call('enable_provider_plugin', { sources: [row.id] }, 240_000)
    const next = await scan()
    setEnabling(null)
    if (!current()) return
    const pending = { ...selected }
    let missing = false
    const updated = queue.map(item => {
      if (item.kind !== 'plugin') return item
      const sources = next.providers.find(p => p.provider === item.provider)?.sources ?? []
      if (item !== row && sources.some(s => s.id === item.id)) return item
      const matches = sources.filter(s =>
        s.profile === item.profile && s.plugin === item.plugin && s.account === item.account && s.method === item.method)
      if (matches.length !== 1 || ['plugin', 'unavailable'].includes(matches[0].kind)) {
        delete pending[item.provider]
        missing = true
        return item
      }
      pending[item.provider] = matches[0].id
      return { ...item, ...matches[0] }
    })
    setSelected(pending)
    remember(ctx, key, pending)
    if (missing) {
      setPhase('select')
      throw new Error('Review the changed provider connections.')
    }
    setQueue(updated)
  }
  const actionFor = row => {
    if (row.kind === 'existing') return { label: 'Check again', run: () => run(() => connect(row)) }
    if (row.kind === 'plugin') return { label: 'Enable plugin', run: () => setEnabling(row) }
    if (row.kind === 'native' && row.plugin !== claude) return { label: 'Open Hermes', run: () => openProvider(row) }
    const login = ['native', 'sign_in'].includes(row.kind)
    return { label: login ? 'Sign in' : 'Import', run: () => run(() => connect(row, login)) }
  }
  const skip = () => {
    remember(ctx, key, {})
    void perform('skip_providers')
  }
  return <section className="cs-fr-providers" aria-label="Model providers" onKeyDown={e => { if (e.key !== 'Escape') e.stopPropagation() }}>
    <fieldset disabled={busy || picker.busy || !current()}>
      {enabling ? <>
        <h2>Enable provider plugin?</h2>
        <div className="cs-fr-one"><ProviderLogo id={enabling.provider} label={enabling.label} />
          <div><strong>{enabling.plugin}</strong><small>{enabling.profile} → HermRetro</small></div></div>
        <div className="cs-fr-actions"><button onClick={() => setEnabling(null)}>Cancel</button>
          <button className="cs-fr-primary" onClick={() => run(() => enable(enabling))}>Enable in HermRetro</button></div>
      </> : phase === 'select' ? <>
        <Selection rows={rows} sources={sources}
          warnings={found.skipped_profiles ?? []} selected={selected} change={change} />
        <div className="cs-fr-actions">
          <button className="cs-fr-primary" disabled={!!rows.length && !choices.length} onClick={() => run(start)}>{importLabel(rows, choices)}</button>
          <button onClick={() => run(scan)}>Refresh</button>
          <button onClick={() => openProvider({})}>Hermes Accounts</button>
          {found.connections.length ? <button onClick={() => setPhase('accounts')}>Back</button> : <button onClick={skip}>{settings ? 'Close' : 'Skip for now'}</button>}
        </div>
      </> : phase === 'connect' ? <>
        <h2>Connect providers</h2>
        <div className="cs-fr-list">
          {found.connections.filter(row => !queue.some(item => item.provider === row.provider)).map(row => <Account key={row.provider} row={row} status="Imported" />)}
          {queue.map(row => <Account key={row.id} row={row} action={actionFor(row)}
            retry={row.kind === 'native' ? () => run(() => connect(row)) : null}
            skip={() => { change(row, null); setQueue(queue.filter(item => item !== row)) }} />)}
        </div>
        <div className="cs-fr-actions"><button onClick={() => setPhase('select')}>Back</button>
          <button className="cs-fr-primary" disabled={!!queue.length} onClick={() => run(defaults)}>Choose defaults</button>
          <button onClick={() => run(() => done())}>Finish later</button>
          {error && <button onClick={() => openProvider(queue[0] ?? {})}>Hermes Accounts</button>}</div>
      </> : phase === 'accounts' ? <>
        <h2>Model providers</h2>
        <div className="cs-fr-list">{found.connections.map(row => {
          const provider = confirmedProvider(models, row.provider)
          const status = provider?.authenticated ? 'Connected' : 'Check connection'
          const reconnect = () => row.plugin === claude
            ? run(async () => { await read(RPC_STUDIO_CLAUDE_SIGN_IN, {}, 660_000); await catalog(true) })
            : openProvider(row)
          return <Account key={row.provider} row={row} status={status} action={{ label: keyMethod(row) ? 'Manage key' : row.method === 'local' ? 'Manage endpoint' : 'Sign in again', run: reconnect }} />
        })}</div>
        <div className="cs-fr-actions"><button onClick={() => setPhase('select')}>Import providers</button>
          <button onClick={() => run(() => catalog(true))}>Refresh</button>
          <button className="cs-fr-primary" onClick={() => run(defaults)}>Choose defaults</button>
          <button onClick={() => run(() => done())}>{settings ? 'Done' : 'Continue'}</button></div>
      </> : <ProviderDefaults localOnly={localOnly} connections={found.connections} models={models} save={pick => run(() => done(pick))}
        refresh={() => run(() => catalog(true))} back={() => setPhase(found.connections.length ? 'accounts' : 'select')} />}
    </fieldset>
    {busy && <small role="status">Checking providers…</small>}
    {(error || picker.error) && <p role="alert">{error || picker.error}</p>}
    {error && <button disabled={busy} onClick={picker.reload}>Rescan providers</button>}
  </section>
}
