import { atom, host, useEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { moveBuildDraft } from '#pages/build/composer/composer.js'
import { saveCapture } from '#app/player/capture.js'
import { checklist, withReport, withTick } from './checks.js'
import { messageFor } from './feedback.js'

const KEY = 'playtest'
const KEPT_GAMES = 40
const readAll = ctx => {
  const value = ctx.storage.get(KEY, null)
  return value && typeof value === 'object' ? value : {}
}

// A send takes the inline frame out of the transcript before the gateway replies. Keep unsent
// notes in memory across that handoff and closing/reopening the player. Never store frames on disk as drafts.
const sessions = new Map()

export const playtestKey = (target, game, stored, build, rom) => JSON.stringify([target, game, stored, build, rom])

// Either the composer or the player can start the conversation. Only move this game's
// unbound sessions on the same gateway, preserving each ROM's separate drafts.
export function bindPlaytest(target, game, stored) {
  for (const [key, session] of [...sessions]) {
    const [gateway, id, conversation, build, rom] = JSON.parse(key)
    if (gateway !== target || id !== game || conversation !== null) continue
    sessions.delete(key)
    sessions.set(playtestKey(target, game, stored, build, rom), session)
  }
}

function sessionFor(key) {
  const session = sessions.get(key) ?? atom({ entries: [], sending: false })
  sessions.delete(key)
  sessions.set(key, session)
  if (sessions.size > 6) sessions.delete(sessions.keys().next().value)
  return session
}

function remember(ctx, gameId, build, answers) {
  const all = readAll(ctx)
  let saved = all[gameId] ?? {}

  for (const { item, outcome } of answers) {
    if (!item || !outcome) continue
    saved = outcome === 'works'
      ? withTick(saved, build, item.key, true)
      : withReport(saved, build, item.key, item.text)
  }

  const others = Object.entries(all).filter(([id]) => id !== gameId)
  ctx.storage.set(KEY, Object.fromEntries([...others.slice(-(KEPT_GAMES - 1)), [gameId, saved]]))
}

export function usePlaytest({ ctx, game, build, report, sessionKey, onSend, canUseBackend, frameRef }) {
  const [session] = useState(() => sessionFor(sessionKey))
  const { entries, sending } = useValue(session)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])
  const answers = entries.map(([, value]) => value).filter(value => value.text.trim())
  const saved = readAll(ctx)[game.id]
  const items = useMemo(() => checklist(report, build, build ? saved : {}), [report, build, saved])
  const pending = items.filter(item => ['fixed', 'failed', 'untested', 'review'].includes(item.state))
  const update = (key, answer) => {
    const state = session.get()
    if (state.sending) return
    const next = new Map(state.entries)
    if (answer) next.set(key, answer)
    else next.delete(key)
    session.set({ entries: [...next], sending: false })
  }

  const send = async () => {
    if (!canUseBackend() || session.get().sending || !answers.length) return false
    const frame = frameRef.current
    const current = () => mounted.current && frame && frameRef.current === frame && canUseBackend()
    const attachments = []
    session.set({ entries, sending: true })
    try {
      for (const [index, answer] of answers.entries()) {
        if (!answer.image) continue
        if (!current()) return false
        const { path, failure } = await saveCapture(game, answer.image)
        if (!path) {
          host.notify({ kind: 'warning', message: 'Could not attach frame: ' + failure })
          return false
        }
        const name = 'Frame ' + (index + 1)
        attachments.push({ path, name, image: answer.image, detail: name + ' for item ' + (index + 1) + ': ' + path })
      }
      if (!current()) return false
      const text = messageFor(game, build, answers)
      const options = { mustLand: true, retryInPlayer: true, onBound: moveBuildDraft }
      if (!await onSend(text, text, attachments, options)) return false
      session.set({ entries: [], sending: false })
      if (build) remember(ctx, game.id, build, answers)
      return true
    } finally {
      if (session.get().sending) session.set({ entries, sending: false })
    }
  }

  return { answers, items, pending, update, drafts: new Map(entries), sending, send }
}
