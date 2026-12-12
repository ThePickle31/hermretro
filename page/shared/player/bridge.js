import { useCallback, useEffect, useRef, useState } from '#sdk'
import { backgroundOf } from '#shared/ui/background.js'
import { cleanImage, cleanMarks, cleanNote } from './frame-values.js'
import { bindingsFor, gameKey } from './keys.js'
import { savers } from './live.js'
import { CMD, FROM_FRAME, TO_FRAME } from './protocol.js'

// Keys typed on the page (not inside the frame) still reach the game.
// Where a key keeps its own meaning: typing; Enter on any control (it presses it); arrows in tabs,
// radio groups and menus (they move between the choices).
const TYPING = 'input, textarea, select, [contenteditable]'
const CONTROL = 'button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]'
const ARROW_GROUP = '[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]'

const IDLE = Object.freeze({ ready: false, paused: false, muted: false, annotating: false, recording: false })
const REPLY_MS = 2500

/** The app's colours where the frame sits: the background behind it (so the player's page looks part of the
 *  app, whatever finish the handheld is in), the text colour and the accent. */
function appColours(frame) {
  const style = getComputedStyle(frame)

  return { accent: style.getPropertyValue('--ui-accent').trim() || '#3d7bff', background: backgroundOf(frame.parentElement, getComputedStyle).css, ink: style.color }
}

/** The frame's theme: the accent for our overlay, and the app's background and text in place of the
 *  finish's own (the engine sets those on the body inline, so these need `!important`). */
function themeCss({ accent, background, ink }) {
  return `:root{--hr-accent:${accent}}body.codex-game-view-mounted{--cgv-background:${background}!important;--cgv-ink:${ink}!important}`
}

export function forwardsGameKey(event, bindings) {
  const target = event.target

  if (!gameKey(event.key, bindings) || event.metaKey || event.ctrlKey || event.altKey || target?.closest?.(TYPING)) {
    return false
  }

  if (event.key === 'Enter' || event.key === ' ') {
    return !target?.closest?.(CONTROL)
  }

  return !event.key.startsWith('Arrow') || !target?.closest?.(ARROW_GROUP)
}

/** `scopeRef`: when set (the page is shared with the chat), keys reach the game only after the user last clicked
 *  inside that element, so arrows and Enter in the chat stay the chat's. */
export function usePlayerBridge({ ctx, frameRef, visible, onAnnotate = null, scopeRef = null, frameKey = null }) {
  const [focused, setFocused] = useState(false)
  const [state, setState] = useState(IDLE)
  const [marks, setMarks] = useState([])
  const replies = useRef(new Map())
  const sequence = useRef(0)
  const latest = useRef({})
  const bindings = useRef()
  const armed = useRef(!scopeRef)
  const keeps = useRef(false)
  // Keys sent down to the game, by physical key (a modifier can change the key's value before it comes up): their
  // keyup, as they went down, always follows, so no key stays held in the game.
  const held = useRef(new Map())

  latest.current = { frameKey, onAnnotate, visible }

  const post = useCallback(message => {
    try {
      frameRef.current?.contentWindow?.postMessage(message, '*')
    } catch {
      // the frame is gone or still loading
    }
  }, [])

  const send = useCallback((type, payload = {}) => post({ cs: TO_FRAME, ...payload, type }), [])
  const syncVisibility = useCallback(() => send(latest.current.visible ? CMD.RELEASE : CMD.HOLD), [])

  // The app's colours. Sent with every report of the player's state, so a frame that just loaded (its
  // first report) gets them too; a theme repaint sends them only when they changed (Hermes also rewrites the
  // root's style while a pane divider is dragged).
  const painted = useRef('')
  const paint = useCallback(changedOnly => {
    const css = frameRef.current ? themeCss(appColours(frameRef.current)) : ''

    if (css && !(changedOnly && css === painted.current)) {
      painted.current = css
      send(CMD.THEME, { css })
    }
  }, [])

  const releaseKeys = useCallback(() => {
    for (const { key, code } of held.current.values()) {
      send(CMD.KEY, { key, code, down: false })
    }

    held.current.clear()
  }, [])

  const resetFrame = useCallback(() => {
    bindings.current = undefined
    setState(IDLE)
    setMarks([])
    held.current.clear()
    keeps.current = false

    for (const resolve of replies.current.values()) {
      resolve()
    }

    replies.current.clear()
  }, [])

  useEffect(resetFrame, [frameKey, resetFrame])

  useEffect(() => {
    if (!scopeRef) {
      return undefined
    }

    const arm = event => {
      armed.current = Boolean(scopeRef.current && event.target && scopeRef.current.contains(event.target))

      if (!armed.current) {
        releaseKeys()
      }
    }

    window.addEventListener('pointerdown', arm, true)
    window.addEventListener('focusin', arm, true)

    return () => {
      window.removeEventListener('pointerdown', arm, true)
      window.removeEventListener('focusin', arm, true)
    }
  }, [])

  const ask = useCallback(
    (type, fallback, wait = REPLY_MS) =>
      new Promise(resolve => {
        const id = ++sequence.current

        replies.current.set(id, (value = fallback) => resolve(value))
        send(type, { id })
        ctx.setTimeout(() => {
          if (replies.current.has(id)) {
            replies.current.delete(id)
            resolve(fallback)
          }
        }, wait)
      }),
    []
  )

  useEffect(() => {
    const answer = (id, value) => {
      const resolve = replies.current.get(id)

      if (resolve) {
        replies.current.delete(id)
        resolve(value)
      }
    }

    const handlers = {
      [FROM_FRAME.LISTENING]: data => {
        resetFrame()
        keeps.current = data.saves === true
        syncVisibility()
        paint(false)
      },
      [FROM_FRAME.FOCUS]: data => setFocused(Boolean(data.value)),
      [FROM_FRAME.SNAP]: data => answer(data.id, cleanImage(data.url)),
      [FROM_FRAME.STATE]: data => {
        paint(false)
        bindings.current = bindingsFor(data.controls)
        setState({ key: latest.current.frameKey, buttons: bindings.current.buttons, ready: true, paused: Boolean(data.paused), muted: Boolean(data.muted), annotating: Boolean(data.annotating), recording: Boolean(data.recording) })
      },
      [FROM_FRAME.MARKS]: data => setMarks(cleanMarks(data.marks)),
      [FROM_FRAME.TAKEN]: data => answer(data.id, { image: cleanImage(data.image), marks: cleanMarks(data.marks) }),
      [FROM_FRAME.FLUSHED]: data => answer(data.id, data.kept === true),
      [FROM_FRAME.NOTE]: data => void latest.current.onAnnotate?.(cleanNote(data)),
      [FROM_FRAME.LOG]: data => data.level === 'error' && console.warn('[Chromatic player]', String(data.text ?? '').slice(0, 500))
    }

    const onMessage = event => {
      const frame = frameRef.current
      const data = event.data

      if (frame && event.source === frame.contentWindow && data && typeof data === 'object') {
        handlers[data.cs]?.(data)
      }
    }

    window.addEventListener('message', onMessage)

    return () => window.removeEventListener('message', onMessage)
  }, [])

  useEffect(() => {
    if (!visible) {
      return undefined
    }

    const forward = event => {
      const down = event.type === 'keydown'
      const physical = event.code || event.key
      const pressed = held.current.get(physical)

      // A key that went down in the game comes up in the game, wherever focus is now.
      if (!down && pressed) {
        held.current.delete(physical)
        send(CMD.KEY, { ...pressed, down: false })

        return
      }

      if (!frameRef.current || !armed.current || !forwardsGameKey(event, bindings.current)) {
        return
      }

      event.preventDefault()

      if (!event.repeat) {
        if (down) {
          held.current.set(physical, { key: event.key, code: event.code })
        }

        send(CMD.KEY, { key: event.key, code: event.code, down })
      }
    }

    window.addEventListener('keydown', forward)
    window.addEventListener('keyup', forward)
    window.addEventListener('blur', releaseKeys)

    return () => {
      window.removeEventListener('keydown', forward)
      window.removeEventListener('keyup', forward)
      window.removeEventListener('blur', releaseKeys)
      releaseKeys()
    }
  }, [visible])

  // The app's colours whenever the app's theme changes (Hermes marks it on the root element).
  useEffect(() => {
    if (typeof MutationObserver !== 'function') {
      return undefined
    }

    const observer = new MutationObserver(() => paint(true))

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-hermes-mode', 'data-hermes-theme'] })

    return () => observer.disconnect()
  }, [])

  // Leaving the page pauses the game and its sound; coming back resumes it (the frame stays loaded).
  useEffect(syncVisibility, [visible, frameKey])

  useEffect(() => {
    const save = () => (keeps.current ? { kept: ask(CMD.FLUSH, false), resume: () => send(CMD.RESUME) } : null)

    savers.add(save)

    return () => savers.delete(save)
  }, [])

  const press = useCallback(action => send(CMD.PRESS, { action }), [])
  const snap = useCallback(() => ask(CMD.SNAP, ''), [])
  // Close-ups of every mark take longer than one snap.
  const takeMarks = useCallback(() => ask(CMD.MARKS_TAKE, null, 10_000), [])

  return { focused, frame: { ...state, ready: state.ready && state.key === frameKey, press }, marks, snap, send, press, takeMarks }
}
