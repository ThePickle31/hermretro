import { Codicon, host, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { watchSize } from '#shared/ui/watch-size.js'
import { usePlaytest } from './use-playtest.js'
import { promptFor } from './feedback.js'
import { Pin } from './pin-editor.jsx'

const issue = { key: null, text: 'Report issue' }
const blank = { text: '', image: '', pin: null }
const available = item => item.state !== 'done' && item.state !== 'reported'

function Thumbnail({ answer }) {
  return answer.image ? <span className="cs-pt-thumb"><img alt="Game frame" src={answer.image} /><Pin point={answer.pin} /></span> : null
}

function Review({ answers, edit, remove, send, back, enabled }) {
  return <>
    <div className="cs-pt-list">
      {answers.map(answer => <div className="cs-pt-row cs-pt-answer" key={answer.item?.key ?? ''}>
        <Thumbnail answer={answer} />
        <div className="cs-grow"><b>{answer.question}</b><div>{answer.text}</div></div>
        <button type="button" className="cs-ip-btn" aria-label={'Edit ' + answer.question} onClick={() => edit(answer.item ?? issue)}>
          <Codicon name="edit" size={14} />
        </button>
        <button type="button" className="cs-ip-btn" aria-label={'Remove ' + answer.question} onClick={() => remove(answer)}>
          <Codicon name="trash" size={14} />
        </button>
      </div>)}
    </div>
    <div className="cs-pt-row">
      <button type="button" className="cs-ip-btn" onClick={back}><Codicon name="arrow-left" size={14} />Keep testing</button>
      <span className="cs-grow" />
      <button type="button" className="cs-b-pm-btn go" disabled={!enabled} onClick={send}><Codicon name="send" size={14} />Send feedback</button>
    </div>
  </>
}

function CheckList({ items, choose }) {
  return <div className="cs-pt-list">
    {['Try next', 'Tested by HermRetro', 'Sent'].map((title, i) => {
      const group = items.filter(item => (available(item) ? item.state === 'todo' ? 1 : 0 : 2) === i)
      return group.length ? <div key={title}>
        <span className="cs-b-pm-eyebrow">{title}</span>
        {group.map(item => <button type="button" className="cs-pt-check" key={item.key} onClick={() => choose(item)}>
          {item.text}<Codicon name="chevron-right" size={14} />
        </button>)}
      </div> : null
    })}
  </div>
}

export function PlaytestPanel(props) {
  const { bridge, ready, build, report, note, onPin, open, setOpen, frameRef, enabled } = props
  const { answers, drafts, items, pending, update, send, sending } = usePlaytest(props)
  const [page, setPage] = useState('question')
  const [chosen, setChosen] = useState(null)
  const [editing, setEditing] = useState(false)
  const originalIssue = useRef(null)
  const [capturing, setCapturing] = useState(false)
  const input = useRef(null)
  const panel = useRef(null)
  const unanswered = pending.filter(entry => !drafts.get(entry.key)?.text.trim())
  const item = chosen ?? unanswered[0] ?? pending[0] ?? issue
  const general = item === issue
  const draft = drafts.get(item.key) ?? blank
  const prompt = general ? { text: issue.text, replies: [] } : promptFor(item, report)
  const review = page === 'review' && answers.length > 0
  const list = page === 'list' || (!review && !chosen && !pending.length && items.length > 0)
  const index = pending.findIndex(entry => entry.key === item.key)
  const following = !editing && !general && pending.slice(index + 1).find(entry => !drafts.get(entry.key)?.text.trim())
  const count = answers.length
  const busy = sending || capturing

  // Snapshot the committed draft when the editor opens, including fallback and post-removal
  // renders. Edits within the same visit must not replace the value Cancel will restore.
  const issueOpen = open && general && !list && !review
  useLayoutEffect(() => {
    if (issueOpen) originalIssue.current = drafts.get(null)
  }, [issueOpen])

  const select = (entry, edit = false) => {
    setChosen(entry)
    setEditing(edit)
    setPage('question')
    setOpen(true)
  }
  const showReview = () => {
    setPage('review')
    setOpen(true)
  }
  const change = patch => {
    setChosen(item)
    const answer = { item: general ? null : item, question: prompt.text, ...draft, ...patch }
    const choice = answer.choice === 'Other' ? '' : answer.choice
    answer.text = [choice, answer.note?.trim()].filter(Boolean).join(' · ')
    update(item.key, answer)
  }
  const next = () => {
    if (following) select(following)
    else if (count) showReview()
    else {
      setChosen(null)
      setOpen(false)
    }
  }
  const capture = async (pinpoint, entry = item) => {
    const frame = frameRef.current
    const existing = drafts.get(entry.key)
    setCapturing(true)
    try {
      const image = pinpoint && existing?.image || await bridge.snap()
      if (!frame || frameRef.current !== frame) return
      if (!image) {
        host.notify({ kind: 'warning', message: 'The game frame could not be captured.' })
        return
      }
      const apply = pin => update(entry.key, {
        ...blank, item: entry === issue ? null : entry, question: entry === issue ? issue.text : prompt.text,
        ...existing, image, pin
      })
      setChosen(entry)
      if (pinpoint) onPin({ image, pin: existing?.pin, apply })
      else apply(null)
    } finally {
      setCapturing(false)
    }
  }
  const reportIssue = () => {
    select(issue)
    if (ready && !drafts.get(null)?.image) void capture(false, issue)
  }
  const cancelIssue = () => {
    update(null, originalIssue.current)
    setChosen(null)
    if (editing) showReview()
    else setOpen(false)
  }
  const submit = async () => {
    if (await send()) {
      setChosen(null)
      setPage('question')
      setOpen(false)
    }
  }

  useEffect(() => {
    if (!open || !panel.current) return undefined
    const element = panel.current
    const player = element.closest('.cs-ip')
    const transcript = element.closest('.cs-b-tx')
    let previousHeight = player.offsetHeight
    return watchSize(entries => {
      const growth = player.offsetHeight - previousHeight
      previousHeight = player.offsetHeight
      // Only a growing game can push the replies down. On shrink, the transcript
      // already keeps later turns in place. Check visibility before the growth.
      if (!entries.some(entry => entry.target === element)) {
        if (growth <= 0) return
        const panelRect = element.getBoundingClientRect()
        const viewport = transcript.getBoundingClientRect()
        if (panelRect.top - growth >= viewport.bottom || panelRect.bottom - growth <= viewport.top) return
      }
      element.scrollIntoView?.({ block: 'nearest' })
    }, element, player)
  }, [open])

  const showingInput = general || draft.choice === 'Other' || draft.addNote || draft.image || editing
  useEffect(() => {
    if (open && showingInput && !busy && !review && !list) input.current?.focus()
  }, [open, showingInput, busy, review, list, item.key])

  const reviewButton = count ? <button type="button" className="cs-b-link" onClick={showReview}>
    <Codicon name="note" size={14} /> Review ({count})
  </button> : null

  if (!open) return <div className="cs-pt-footer">
    <button type="button" className="cs-b-pm-btn" aria-label="Playtest" onClick={() => select(null)}>
      <Codicon name="checklist" size={14} />Playtest{unanswered.length ? <span className="cs-pt-badge">{unanswered.length}</span> : null}
    </button>
    {note ? <span className="cs-pt-note" title={note}>{note}</span> : null}
    <span className="cs-grow" />
    {reviewButton}
    <button type="button" className="cs-ip-btn" disabled={busy} onClick={reportIssue}><Codicon name="flag" size={14} />Report issue</button>
  </div>

  const back = () => {
    if (unanswered.length) select(unanswered[0])
    else if (items.length) setPage('list')
    else setOpen(false)
  }
  const remove = answer => {
    update(answer.item?.key ?? null, null)
    if (count === 1) select(answer.item ?? issue)
  }

  return <fieldset ref={panel} className="cs-pt-panel" disabled={busy} aria-label="Playtest">
    <div className="cs-b-pm-review">
      <b>{review ? 'Review feedback' : list ? 'All checks' : general ? 'Report issue' : 'Playtest'}</b>
      {review && build ? <span className="cs-b-bn">Build #{build}</span> : null}
      {!list && !review && index >= 0 ? <span className="cs-pt-progress">{index + 1} of {pending.length}</span> : null}
      <span className="cs-grow" />
      {!review && !list && items.length ? <button type="button" className="cs-b-link" onClick={() => setPage('list')}>All checks ({items.length})</button> : null}
      {review ? null : reviewButton}
      <button type="button" className="cs-ip-btn" aria-label="Back to free play" onClick={() => setOpen(false)}><Codicon name="chevron-down" size={14} /></button>
    </div>
    {review ? <Review answers={answers} edit={entry => select(entry, true)} remove={remove} send={submit} enabled={enabled} back={back} />
      : list ? <CheckList items={items} choose={entry => select(entry)} />
      : <>
        {!general ? <>
          <div className="cs-pt-question">{prompt.text}</div>
          <div className="cs-pt-row">
            {[...prompt.replies, 'Other'].map((label, i) =>
              <button key={label} type="button" className="cs-b-sugg-chip" aria-pressed={draft.choice === label}
                onClick={() => change({ choice: label, outcome: label === 'Other' ? null : i === 0 ? 'works' : 'issue' })}>
                {label}
              </button>
            )}
          </div>
        </> : null}
        {showingInput ? <div className="cs-pt-entry">
          <Thumbnail answer={draft} />
          <textarea ref={input} aria-label="Playtest feedback" maxLength={1000} placeholder="What happened?" rows={2}
            value={draft.note ?? ''} onChange={event => change({ note: event.target.value, addNote: true })} />
          {draft.image ? <button type="button" className="cs-ip-btn" aria-label="Remove frame" onClick={() => change({ image: '', pin: null })}>
            <Codicon name="close" size={14} />
          </button> : null}
        </div> : null}
        <div className="cs-pt-row">
          <button type="button" className="cs-ip-btn" disabled={!ready} onClick={() => void capture(true)}>
            <Codicon name="location" size={14} />{draft.pin ? 'Edit pin' : 'Pinpoint'}
          </button>
          {!draft.image ? <button type="button" className="cs-ip-btn" disabled={!ready} aria-label="Attach frame" onClick={() => void capture(false)}>
            <Codicon name="device-camera" size={14} />
          </button> : null}
          {!showingInput && draft.choice ? <button type="button" className="cs-ip-btn" onClick={() => change({ addNote: true })}>
            <Codicon name="note" size={14} />Add note
          </button> : null}
          <span className="cs-grow" />
          {general ? <button type="button" className="cs-ip-btn" onClick={cancelIssue}>Cancel</button>
            : draft.text ? <button type="button" className="cs-ip-btn" onClick={() => update(item.key, null)}>Clear</button>
              : <button type="button" className="cs-ip-btn" onClick={next}>Skip</button>}
          {draft.text.trim() ? <button type="button" className="cs-b-pm-btn go" onClick={next}>
            {following ? 'Save & next' : 'Review'}<Codicon name="arrow-right" size={14} />
          </button> : null}
        </div>
      </>}
  </fieldset>
}
