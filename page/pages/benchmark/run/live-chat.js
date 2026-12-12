// Read with Hermes's `session.transcript`, which never attaches the reader to the chat: nothing here can write to it.
import { jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { radioProps } from '#shared/ui/arrow-keys.js'
import { historyItems } from '#pages/build/index.js'
import { SimpleChat } from './simple-chat.js'
import { TechnicalChat } from './technical-chat.js'

// How often a working run's chat is read again, the rows one page asks for, and the longest wait before a failed read
// is tried again (the wait doubles from POLL_MS with each failure in a row).
const POLL_MS = 2000
const PAGE_ROWS = 200
const MAX_RETRY_MS = 32_000
// Hermes's refusals of the read that no later read changes (its chat deleted, another profile's, not this user's).
const REFUSED = /^(not_found|permission_denied|profile_mismatch|session not found)$/i

function refused(error) {
  const { message, notLoaded } = describeRequestError(error)

  return notLoaded || error?.code === 4007 || REFUSED.test(message.trim())
}

/** What was read is kept for the session and connection, so the read once the run has ended goes on from there. */
function useChatRows(target, session, running) {
  const [rows, setRows] = useState([])
  const [gone, setGone] = useState(false)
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
      setGone(false)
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
          failed = 0
          caughtUp = !page.length || !reply?.next_cursor
        }
      } catch (error) {
        if (cancelled) {
          return
        }

        if (refused(error)) {
          setGone(true)
          return
        }

        failed += 1
      }

      if (!cancelled && (running || !caughtUp)) {
        timer = setTimeout(pull, Math.min(POLL_MS * 2 ** failed, MAX_RETRY_MS))
      }
    }

    void pull()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [target.key, session, running])

  return { rows, gone }
}

const READINGS = [
  ['simple', 'Simple'],
  ['technical', 'Technical']
]
const KEYS = READINGS.map(([key]) => key)

export function LiveChat({ target, session, running, prompt, fallback, stored }) {
  const { rows, gone } = useChatRows(target, session, running)
  const items = useMemo(() => historyItems(rows, running, null, true), [rows, running])
  const since = items.find(item => item.kind === 'user')?.at
  const [reading, setReading] = useState('simple')
  const body = useRef(null)
  const stuck = useRef(true)

  // Follow the newest step while the reader is at the bottom.
  useLayoutEffect(() => {
    if (stuck.current && body.current) {
      body.current.scrollTop = body.current.scrollHeight
    }
  }, [items, reading])

  if (gone && !rows.length && !stored) {
    return fallback
  }

  return jsxs('section', {
    'aria-label': 'Chat',
    className: 'cs-bm-chat',
    children: [
      jsxs('div', {
        className: 'cs-bm-chat-head',
        children: [
          jsx('b', { children: 'Chat' }),
          running ? jsx('i', { className: 'cs-b-spin' }) : null,
          stored?.partial && reading === 'technical' ? jsx('small', { className: 'cs-bm-partial', children: 'Partial' }) : null,
          jsx('div', {
            'aria-label': 'Detail',
            className: 'cs-bm-effort',
            role: 'radiogroup',
            children: READINGS.map(([key, label], index) =>
              jsx('button', { ...radioProps(KEYS, reading, index, setReading, false), 'aria-checked': key === reading, onClick: () => setReading(key), role: 'radio', type: 'button', children: label }, key)
            )
          })
        ]
      }),
      jsx('div', {
        className: 'cs-bm-chat-body',
        onScroll: event => {
          const element = event.currentTarget

          stuck.current = element.scrollHeight - element.scrollTop - element.clientHeight < 48
        },
        ref: body,
        children: jsxs('section', {
          className: 'cs-b-turn',
          'data-live': running || undefined,
          children: [
            prompt ? jsx('div', { className: 'cs-b-user', children: jsx('span', { children: prompt }) }) : null,
            jsx('div', {
              className: 'cs-b-her',
              children: reading === 'simple' ? jsx(SimpleChat, { items, running }) : jsx(TechnicalChat, { items: stored?.items ?? items, running, since, stored }, stored ? 'stored' : 'rows')
            })
          ]
        })
      })
    ]
  })
}
