// A run's chat beside its numbers, drawn as the Build chat draws a helper's work: read while the run works (Hermes's
// `session.transcript`, which never attaches the reader to the chat), and once more when it has ended. Nothing here
// can write to the chat.
import { jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { historyItems, workBlocks } from '#pages/build/index.js'

// How often a working run's chat is read again, and how many pages one read may take.
const POLL_MS = 2000
const MAX_PAGES = 10
const PAGE_ROWS = 200

/** The chat's rows, oldest first: every page once, then (while it runs) what was written since. A read that fails is
 *  tried again while the run works. */
function useChatRows(target, session, running) {
  const [rows, setRows] = useState([])
  // The target is made anew each render; its key names the connection it reads from.
  const call = useRef(target.call)

  call.current = target.call

  useEffect(() => {
    if (!session) {
      return undefined
    }

    let cancelled = false
    let timer = null
    let cursor = null
    let held = []

    const pull = async () => {
      try {
        for (let page = 0; page < MAX_PAGES; page++) {
          const reply = await call.current('session.transcript', { session_id: session, order: 'oldest', limit: PAGE_ROWS, ...(cursor ? { cursor } : {}) })

          if (cancelled) {
            return
          }

          held = reply?.reset ? [...(reply.rows ?? [])] : [...held, ...(reply?.rows ?? [])]
          cursor = reply?.next_cursor ?? cursor
          setRows(held)

          if (!reply?.rows?.length) {
            break
          }
        }
      } catch {
        // Hermes did not answer this time: the next read asks again.
      }

      if (!cancelled && running) {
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
