// A run's chat beside its numbers, drawn as the Build chat draws a helper's work: read while the run works (Hermes's
// `session.transcript`, which never attaches the reader to the chat), and once more when it has ended. Nothing here
// can write to the chat.
import { jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { historyItems, workBlocks } from '#pages/build/index.js'

// How often a working run's chat is read again (and a failed read tried again), the rows one page asks for, and how
// many reads of an ended run's chat may fail before it is left (its chat deleted, or Hermes refusing it).
const POLL_MS = 2000
const PAGE_ROWS = 200
const ENDED_TRIES = 5

/** The chat's rows, oldest first: every page until Hermes answers an empty one, then (while it runs) what was written
 *  since. What was read is kept for the session and connection, so the read once the run has ended goes on from
 *  there. A read that fails is tried again: while the run works, always; once it has ended, until one has caught up
 *  or `ENDED_TRIES` have failed. */
function useChatRows(target, session, running) {
  const [rows, setRows] = useState([])
  // The target is made anew each render; its key names the connection it reads from.
  const call = useRef(target.call)
  const read = useRef({ key: null, session: null, cursor: null, rows: [] })

  call.current = target.call

  useEffect(() => {
    if (!session) {
      return undefined
    }

    if (read.current.key !== target.key || read.current.session !== session) {
      read.current = { key: target.key, session, cursor: null, rows: [] }
      setRows([])
    }

    const held = read.current
    let cancelled = false
    let timer = null
    let failed = 0

    const pull = async () => {
      let caughtUp = false

      try {
        while (!caughtUp) {
          const reply = await call.current('session.transcript', { session_id: session, order: 'oldest', limit: PAGE_ROWS, ...(held.cursor ? { cursor: held.cursor } : {}) })

          if (cancelled) {
            return
          }

          const page = reply?.rows ?? []

          held.rows = reply?.reset ? [...page] : [...held.rows, ...page]
          held.cursor = reply?.next_cursor ?? held.cursor
          setRows(held.rows)
          caughtUp = !page.length || !reply?.next_cursor
        }
      } catch {
        // Hermes did not answer this time: the next read asks again from where this one got to.
        failed += 1
      }

      if (!cancelled && (running || (!caughtUp && failed < ENDED_TRIES))) {
        timer = setTimeout(pull, POLL_MS)
      }
    }

    void pull()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [target.key, session, running])

  return rows
}

/** `session` is the run's chat (`watch` of a `benchmark_run` run), `prompt` the text it was given. */
export function LiveChat({ target, session, running, prompt }) {
  const rows = useChatRows(target, session, running)
  // The prompt is shown above: its work is everything after.
  const items = useMemo(() => historyItems(rows, running).filter(item => item.kind !== 'user'), [rows, running])
  const body = useRef(null)
  const stuck = useRef(true)

  // Follow the newest step while the reader is at the bottom.
  useLayoutEffect(() => {
    if (stuck.current && body.current) {
      body.current.scrollTop = body.current.scrollHeight
    }
  }, [items])

  return jsxs('aside', {
    'aria-label': 'Chat',
    className: 'cs-bm-chat',
    children: [
      jsxs('div', {
        className: 'cs-bm-chat-head',
        children: [jsx('span', { className: 'cs-bm-label', children: 'Chat' }), running ? jsx('i', { className: 'cs-b-spin' }) : null]
      }),
      jsxs('div', {
        className: 'cs-b-hp-panel-body',
        onScroll: event => {
          const element = event.currentTarget

          stuck.current = element.scrollHeight - element.scrollTop - element.clientHeight < 48
        },
        ref: body,
        children: [prompt ? jsxs('div', { className: 'cs-b-hp-task', children: [jsx('b', { children: 'Prompt' }), prompt] }) : null, ...workBlocks(items, null)]
      })
    ]
  })
}
