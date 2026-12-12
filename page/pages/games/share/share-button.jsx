import { Button, Codicon, Dialog, DialogContent, DialogHeader, DialogTitle, useEffect, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { usePageArt } from '#app/art.js'
import { CartridgeButton } from '#app/games/cartridge.js'
import { useGameImage } from '#app/game-image.js'
import { RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP } from '#app/rpc.js'
import { ExternalLink, revealOrCopy } from '#shared/ui/links.js'
import { running, startJob, useJobs, useStarted } from '#pages/games/install/use-jobs.js'
import { GithubSetup } from './github-setup.jsx'

export function ShareButton({ ctx, game, busy }) {
  const [open, setOpen] = useState(false)
  const opener = useRef(null)
  if (!game || game.install || game.imported) return null

  function show(event) {
    opener.current = event.currentTarget
    setOpen(true)
  }

  return (
    <>
      <Button variant="outline" size="sm" disabled={busy} onClick={show}>
        <Codicon name="link-external" size={13} />Share
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        {open ? <SharePanel opener={opener} key={game.id} ctx={ctx} game={game} close={() => setOpen(false)} /> : null}
      </Dialog>
    </>
  )
}

function size(bytes) {
  return bytes < 1024 ? bytes + ' B' : bytes < 1048576 ? Math.ceil(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB'
}

function Choices({ label, choices, value, change }) {
  return <div className="cs-share-options" role="group" aria-label={label}>
    {choices.map(([key, text, icon]) => <button type="button" key={key} aria-pressed={key === value} onClick={() => change(key)}>
      {icon ? <Codicon name={icon} size={14} /> : null}{text}
    </button>)}
  </div>
}

function Row({ name, children }) {
  return <div className="cs-share-row"><span>{name}</span>{children}</div>
}

function GameSummary({ game, report, github }) {
  const image = useGameImage(game, true)
  const art = usePageArt()
  const files = report?.manifest
  const title = game.displayTitle || game.title
  const info = [
    report?.version && 'v' + report.version,
    files && files.length + (files.length === 1 ? ' file' : ' files'),
    files && size(files.reduce((sum, file) => sum + file.size, 0))
  ]
  return <div className="cs-share-game">
    <div aria-hidden="true" style={{ '--cs-cart': art ? `url("${art.cart}")` : undefined }}>
      {art ? <CartridgeButton disabled image={image} title={title} /> : <Codicon name="game" size={36} />}
    </div>
    <div className="cs-share-title"><h3>{title}</h3><code>{info.filter(Boolean).join(' · ')}</code></div>
    {github ? <strong><Codicon name="globe" size={14} />Public repository</strong> :
      <strong className="cs-share-ok"><Codicon name="shield" size={14} />No GitHub access</strong>}
  </div>
}

function setupProblem(item) {
  return item.code === 'GH_MISSING' || item.code === 'GH_SIGNED_OUT'
}

function ReviewDetails({ files, changed, warnings }) {
  const [open, setOpen] = useState(null)
  const details = useRef(null)
  const changedPaths = open === 'files' && changed ? new Set(changed) : null

  useEffect(() => {
    if (open) details.current?.scrollIntoView?.({ block: 'start' })
  }, [open])

  function toggle(key) {
    setOpen(old => old === key ? null : key)
  }

  return <div className="cs-share-details" ref={details}>
    <div className="cs-share-review">
      {files ? <button type="button" aria-expanded={open === 'files'} onClick={() => toggle('files')}>
        <Codicon name="file" size={14} />Review files ({files.length})
      </button> : null}
      {warnings.length ? <button type="button" className="cs-share-warn" aria-expanded={open === 'warnings'} onClick={() => toggle('warnings')}>
        <Codicon name="warning" size={14} />{warnings.length} {warnings.length === 1 ? 'warning' : 'warnings'}
      </button> : null}
    </div>
    {open === 'files' ? files?.map(file => <Row key={file.path} name={file.path}>
      <code>{changedPaths?.has(file.path) ? 'Changed · ' : ''}{size(file.size)}</code>
    </Row>) : null}
    {open === 'warnings' ? warnings.map((item, i) => <div key={i} className="cs-share-warn">{item.message}</div>) : null}
  </div>
}

function Result({ ctx, result, close }) {
  const record = result.settled || result
  return <div className="cs-share-result">
    <h3>{record.result === 'dropped' ? 'Upload interrupted' : record.url ? 'Published' : 'Exported'}</h3>
    <code>{record.path || record.repo} · v{record.version}</code>
    <div className="cs-share-actions">
      {record.url ? <ExternalLink ctx={ctx} href={record.url}>Open on GitHub</ExternalLink> :
        <Button variant="outline" onClick={() => void revealOrCopy(ctx, record.path, 'Export path copied.')}>Show in folder</Button>}
      {record.url ? <Button variant="outline" onClick={() => void ctx.os.writeClipboard(record.url)}>Copy link</Button> : null}
      <Button onClick={close}>Done</Button>
    </div>
  </div>
}

const steps = { starting: 'Starting…', checking: 'Checking files…', saving: 'Saving…', creating: 'Creating repository…', publishing: 'Publishing…', installing: 'Installing…' }

function SharePanel({ ctx, game, close, opener }) {
  const jobs = useJobs(ctx, 'share', [game])
  const started = useStarted(ctx)
  const [request, setRequest] = useState(() => Object.keys(started || {}).find(id => started[id].params.id === game.id && [RPC_GAME_SHARE, RPC_GAME_SHARE_SETUP].includes(started[id].method)))
  const job = jobs[request]
  const [kind, setKind] = useState(() => started?.[request]?.params.kind || (started?.[request]?.method === RPC_GAME_SHARE_SETUP ? 'publish' : 'export'))
  const github = kind === 'publish'
  const [draft, setDraft] = useState({ mode: 'source', format: 'folder' })
  const [report, setReport] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [setup, setSetup] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [revision, setRevision] = useState(0)
  const seq = useRef(0)
  const refresh = () => setRevision(n => n + 1)
  const waiting = Boolean(request && (!job || running(job)))
  const installing = ['installCli', 'installGit'].includes(job?.kind)
  const result = job?.result && !installing ? job.result : report?.settled ? report : null

  useEffect(() => {
    if (job?.state === 'failed') {
      setError(job.error?.error || 'Try again.')
      setRequest(null)
      setConfirmed(false)
      setReport(null)
    } else if (installing && job?.state === 'succeeded') {
      setRequest(null)
      refresh()
    } else if (request && !job && !started?.[request]) {
      setRequest(null)
      setError('Connection lost. Check the destination before retrying.')
    }
  }, [request, job, started, installing])

  async function review(final) {
    const current = ++seq.current
    setBusy(true)
    setError('')
    try {
      if (github && !final) {
        const status = await callStudioOnly(RPC_GAME_SHARE_SETUP, { action: 'status' })
        if (current !== seq.current) return
        if (!status?.ok) throw new Error(status?.error || 'Could not check GitHub setup.')
        setSetup(status)
        if (!status.git || !status.gh) {
          setReport(null)
          return
        }
      }
      const answer = await callStudioOnly(RPC_GAME_SHARE, { ...draft, id: game.id, kind, action: 'review' })
      if (current !== seq.current) return
      if (!answer || answer.error) {
        setError(answer?.error || 'Could not review the game.')
        setReport(old => old && { ...old, review: null })
        return
      }
      setReport(answer)
      setConfirmed(Boolean(final && answer.review))
    } catch (reason) {
      if (current === seq.current) setError(studioError(reason, 'review the game'))
    } finally {
      if (current === seq.current) setBusy(false)
    }
  }

  useEffect(() => {
    if (!request) void review(false)
    return () => { seq.current += 1 }
  }, [kind, revision])

  function change(key, value) {
    seq.current += 1
    setBusy(false)
    setError('')
    setConfirmed(false)
    // A contents change invalidates the package, but the sign-in panel owns a live device code and timer.
    setReport(old => old && {
      ...old,
      review: null,
      blocking: key === 'mode' ? old.blocking?.filter(setupProblem) : [],
      warnings: [],
      manifest: null,
      removed: []
    })
    setDraft(old => ({ ...old, [key]: value, ...(key === 'account' ? { repo: undefined, copyright: undefined } : {}) }))
    if (['mode', 'format', 'account', 'bump'].includes(key)) refresh()
  }

  function tab(next) {
    if (next === kind) return
    setReport(null)
    setSetup(null)
    setConfirmed(false)
    setKind(next)
  }

  async function begin(action) {
    setBusy(true)
    setError('')
    const setupJob = action !== 'confirm'
    const reply = await startJob(ctx, setupJob ? RPC_GAME_SHARE_SETUP : RPC_GAME_SHARE,
      setupJob ? { action, id: game.id } : { action, id: game.id, kind, review: report.review })
    setBusy(false)
    if (reply.error) {
      setError(reply.error)
      setConfirmed(false)
      setReport(null)
    } else setRequest(reply.job?.id || reply.requestId)
  }

  async function cancel() {
    try {
      const answer = await callStudioOnly(RPC_GAME_SHARE, { action: 'cancel', id: game.id, requestId: request })
      if (!answer?.ok) setError(answer?.error)
    } catch (reason) {
      setError(studioError(reason, 'cancel sharing'))
    }
  }

  async function browse() {
    const picked = await ctx.os.pickOpenPath({ directories: true, title: 'Export destination' })
    if (picked) change('destination', picked)
  }

  function field(label, key, initial, options) {
    const value = (confirmed && key !== 'bump' ? initial : draft[key]) ?? initial ?? ''
    return <Row name={label}>
      {key === 'destination' && ctx.os?.pickOpenPath ?
        <div className="cs-share-path">
          <input aria-label={label} value={value} onChange={event => change(key,event.target.value)} />
          <button type="button" onClick={() => void browse()}><Codicon name="folder" size={14} />Browse</button>
        </div> : confirmed ? <strong>{value}</strong> : options ?
        <select aria-label={label} value={value} onChange={event => change(key, event.target.value)}>
          {options.map(item => <option key={item} value={item}>{item}</option>)}
        </select> :
        <input aria-label={label} value={value} maxLength={key === 'changes' ? 300 : undefined} onChange={event => change(key, event.target.value)} />}
    </Row>
  }

  const files = report?.manifest
  const accounts = [...new Set([report?.github?.login, ...(setup?.accounts || [])].filter(Boolean))]
  const blocking = report?.blocking || []
  const needsSetup = github && setup && (!setup.gh || !setup.git || blocking.some(setupProblem))
  const problems = needsSetup ? blocking.filter(item => !setupProblem(item)) : blocking
  const history = report?.warnings?.find(item => item.code === 'PUBLIC_HISTORY')
  const warnings = (report?.warnings || []).filter(item => item.code !== 'PUBLIC_HISTORY')
  const publishLabel = report?.repo?.state === 'missing' ? 'Create & publish' : report?.published ? 'Publish update' : 'Publish'
  const exportLabel = draft.format === 'zip' ? 'Export ZIP' : 'Export folder'
  const canSend = report?.review && (!github || confirmed)

  function restoreFocus(event) {
    if (opener.current?.isConnected) {
      event.preventDefault()
      opener.current.focus({ preventScroll: true })
    }
  }

  return <DialogContent className="cs-share" bodyClassName="cs-share-inner" overlayClassName="cs-share-overlay" onCloseAutoFocus={restoreFocus}>
    <DialogHeader>
      <DialogTitle>Share game</DialogTitle>
      {!result && !waiting ? <>
        <Choices label="Destination" value={kind} change={tab} choices={[[ 'export','Export','desktop-download'],['publish','GitHub','github']]} />
        <span>{github ? 'Publish your files to a public repository using GitHub CLI.' : 'Save your game as a folder or ZIP file without uploading it.'}</span>
      </> : null}
    </DialogHeader>
    {result ? <Result ctx={ctx} result={result} close={close} /> : waiting ?
      <div className="cs-share-result" role="status">
        {steps[job?.step] || 'Connecting…'}
        {job && !installing && ['starting','checking'].includes(job.step) ? <Button variant="outline" onClick={() => void cancel()}>Cancel</Button> : null}
        {error}
      </div> :
      <>
        <div className="cs-share-body" key={kind}>
          <GameSummary game={game} report={report} github={github} />
          <Row name="Contents">{confirmed ? <strong>{draft.mode === 'source' ? 'Source' : 'Game only'}</strong> :
            <Choices label="Contents" value={draft.mode} change={value => change('mode',value)} choices={[[ 'source','Source'],['game','Game only']]} />}</Row>
          {files ? <Row name="ROM"><code>{report.rom || 'Not included'}</code></Row> : null}
          {!github ? <>
            <Row name="Format"><Choices label="Format" value={draft.format} change={value => change('format',value)} choices={[[ 'folder','Folder'],['zip','ZIP']]} /></Row>
            {field('Destination','destination',report?.destination)}
            {field('Name','name',report?.name)}
          </> : needsSetup ?
            <>
              {setup.git && setup.gh && accounts.length ? <Row name="Account">
                <select aria-label="Account" value="" onChange={event => change('account', event.target.value)}>
                  <option value="" disabled>Choose account</option>
                  {accounts.map(login => <option key={login} value={login}>{login}</option>)}
                </select>
              </Row> : null}
              <GithubSetup ctx={ctx} setup={setup} install={begin} refresh={refresh} />
            </> :
            report?.github?.signedIn ? <>
              {accounts.length > 1 && !confirmed ? field('Account','account',report.github.login,accounts) : <Row name="Account">@{report.github.login}</Row>}
              {report.published || confirmed ? <Row name="Repository"><code>{report.repo.name}</code></Row> : field('Repository','repo',report.repo.name)}
              {field('License','license',report.licence,report.licenses)}
              {field('Copyright','copyright',report.copyright)}
              {report.published ? field('Version bump','bump','patch',['patch','minor','major']) : null}
              {field('Changelog','changes',report.changes || draft.changes)}
              {report.published ? <details><summary>Publish history</summary>
                {[report.published,...(report.published.history || [])].map(item => <Row key={item.commit} name={'v' + item.version}><code>{item.commit.slice(0,8)} · {item.source ? 'Source' : 'Game only'}</code></Row>)}
              </details> : null}
            </> : null}
          {error ? <div role="alert">{error}</div> : null}
          {problems.map((item, i) => <div key={i} role="alert">{item.message}</div>)}
          {history ? <div className="cs-share-warn">{history.message}</div> : null}
          {report?.removed?.length ? <details open><summary>Removed from this version ({report.removed.length})</summary>{report.removed.map(name => <div key={name}>{name}</div>)}</details> : null}
          {files || warnings.length ? <ReviewDetails files={files} changed={github && report.changed} warnings={warnings} /> : null}
        </div>
        <div className="cs-share-actions">
          <button type="button" onClick={confirmed ? () => setConfirmed(false) : close}>{confirmed ? 'Back' : 'Cancel'}</button>
          {needsSetup ? <button type="button" disabled={busy} onClick={refresh}>Check again</button> :
            <button type="button" className="cs-share-primary" disabled={busy || (github && report?.github?.signedIn && !draft.changes?.trim() && !error)} onClick={() => canSend ? void begin('confirm') : void review(true)}>
              <Codicon name={github ? 'cloud-upload' : 'desktop-download'} size={15} />
              {busy ? 'Checking…' : canSend ? (github ? publishLabel : exportLabel) : github ? 'Review upload' : 'Review export'}
            </button>}
        </div>
      </>}
  </DialogContent>
}
