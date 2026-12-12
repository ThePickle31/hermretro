import { host } from '#sdk'
import { emit } from '#app/events.js'
import { toolResultObject, unwrapCalls } from '#app/tool-results.js'
import { buildShowing, isBuildSession } from '#pages/build/index.js'
import { callBackend } from '#app/backend.js'
import { RPC_PRESENTATIONS } from '#app/rpc.js'
import { BUILD_TOOLS, PRESENT_TOOL } from '#app/tools.js'
import { BUILD_TICK, presentationsSeen, PRESENTED, sideTabs } from './state.js'
import { openSideEmulator } from './tab.js'

function presentedGame(payload) {
  const name = payload?.name === 'tool_call' ? unwrapCalls(null, 'tool_call', payload.args)[0]?.name : payload?.name

  if (!payload || name !== PRESENT_TOOL || payload.error) {
    return null
  }

  const result = toolResultObject(payload.result)
  const studio = result?.studio

  if (!result || result.ok !== true || result.error || !studio || typeof studio.gameId !== 'string' || !studio.gameId) {
    return null
  }

  return studio
}

/** A game's Build conversation (or the game the Build page is showing) plays in the Build page's own pane instead. */
function presentGame(ctx, { gameId, title, note, presentedAt }, { fromBuild = false, fromHistory = false, sessionId, conversationId } = {}) {
  const mark = `${gameId}:${presentedAt ?? ''}`

  if (presentedAt != null && presentationsSeen.has(mark)) {
    return false
  }

  presentationsSeen.add(mark)

  const shown = PRESENTED.get()
  if (Number.isFinite(presentedAt) && shown[gameId]?.t != null && presentedAt < shown[gameId].t) {
    return false
  }
  const seq = (shown[gameId]?.seq ?? 0) + 1

  const presentation = { seq, note: typeof note === 'string' && note.trim() ? note.trim() : null, t: presentedAt ?? null }

  PRESENTED.set({ ...shown, [gameId]: presentation })
  emit('emulator.presented', { gameId, ...presentation, fromHistory, sessionId, conversationId })
  BUILD_TICK.set(BUILD_TICK.get() + 1)

  if (fromBuild || buildShowing() === gameId) {
    return false
  }

  return openSideEmulator(ctx, { id: gameId, title: typeof title === 'string' && title ? title : 'Game' })
}

/** A gateway with tool progress off sends no `tool.complete`, so each turn end also asks the backend for presentations
 *  since the last one seen. */
export function watchBuilds(ctx) {
  const listen = typeof ctx.onEvent === 'function' ? ctx.onEvent : typeof host.onEvent === 'function' ? host.onEvent : null

  if (!listen) {
    return
  }

  const startedAt = performance.now()
  let since = null
  let pending = null
  const stops = []

  const stopComplete = listen('tool.complete', event => {
    const payload = event?.payload

    if (!payload || event.replayed) {
      return
    }

    // Hermes runs deferred tools through `tool_call`: act on the call inside it.
    const inner = payload.name === 'tool_call' ? unwrapCalls(payload.tool_id ?? null, 'tool_call', payload.args)[0] : null
    const name = inner?.name ?? payload.name

    if (BUILD_TOOLS.has(name)) {
      BUILD_TICK.set(BUILD_TICK.get() + 1)
    } else if (name === PRESENT_TOOL) {
      const studio = presentedGame(payload)

      if (studio) {
        presentGame(ctx, studio, { fromBuild: studio.buildConversation === true || isBuildSession(event.session_id), sessionId: event.session_id })
      }
    }
  })
  if (typeof stopComplete === 'function') stops.push(stopComplete)

  const stopMessage = listen('message.complete', event => {
    if (event?.replayed) {
      return
    }

    pending?.()

    const run = async () => {
      BUILD_TICK.set(BUILD_TICK.get() + 1)

      let answer
      const after = since

      try {
        answer = (await callBackend(RPC_PRESENTATIONS, { since: after ?? 0 })).data
      } catch {
        return // an older backend without the RPC, or none running
      }

      if (!answer?.ok) {
        return
      }

      if (Number.isFinite(answer.now)) {
        since = Math.max(since ?? 0, answer.now - 1) // overlapping replies can arrive out of order
      }

      // On the first lookup, use the backend's clock and the duration since registration.
      const earliest = after ?? (Number.isFinite(answer.now) ? answer.now - (performance.now() - startedAt) / 1000 - 5 : 0)
      const list = Array.isArray(answer.presentations) ? answer.presentations : []
      // Only the newest presentation per game counts, and only one made in this profile.
      const newest = new Map()

      for (const item of list) {
        if (item && typeof item.gameId === 'string' && item.thisProfile !== false && item.t > earliest) {
          newest.set(item.gameId, item)
        }
      }

      for (const item of newest.values()) {
        // Whether the chat that presented it is the game's Build conversation: that presentation's own chat (as the
        // backend records it, which outlasts a restart), not the chat whose turn just ended.
        const fromBuild = item.buildConversation === true || isBuildSession(item.sessionId) || isBuildSession(item.conversationId)
        presentGame(ctx, { gameId: item.gameId, title: item.title, note: item.note, presentedAt: item.t },
          { fromBuild, fromHistory: true, sessionId: item.sessionId, conversationId: item.conversationId })
      }
    }

    const cancel = ctx.setTimeout?.(() => void run(), 600)

    pending = typeof cancel === 'function' ? cancel : null
  })
  if (typeof stopMessage === 'function') stops.push(stopMessage)

  ctx.onDispose?.(() => {
    pending?.()
    pending = null

    for (const stop of stops) {
      try {
        stop()
      } catch {
        // already gone
      }
    }

    stops.length = 0
    presentationsSeen.clear()

    for (const close of [...sideTabs.values()]) {
      try {
        close()
      } catch {
        // already gone
      }
    }
  })
}
