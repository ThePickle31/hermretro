// Build conversations as the page holds them, and the requests that reach their sessions.
import { atom, host, randomUuid } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { routeProfile, StudioProfileMissing, studioTarget } from '#app/routing.js'
import { HELPER_EVENTS } from './helpers.js'
import { settledThoughts } from './thoughts.js'

// The game the Build page is showing (its pane plays presentations), or null.
export const BUILD_VIEWING = atom(null)
// Game id → its latest presentation by the agent, from the Emulator page's
// `emulator.presented` event (build/index.js listens): the Build page plays it in the conversation.
export const BUILD_PRESENTED = atom({})

export function notePresented({ gameId, ...presentation }) {
  BUILD_PRESENTED.set({ ...BUILD_PRESENTED.get(), [gameId]: presentation })
}

/** The game the Build page is showing, or null (for the emulator tab: that game plays here instead). */
export const buildShowing = () => BUILD_VIEWING.get()
// Stored session id → { seq, text } to add to that Build conversation's composer (not sent).
export const BUILD_INJECT = atom({})

export function injectBuildDraft(stored, text) {
  const all = BUILD_INJECT.get()

  BUILD_INJECT.set({ ...all, [stored]: { seq: (all[stored]?.seq ?? 0) + 1, text } })
}

// The Build page drives an ordinary Hermes session itself: `session.create` / `session.resume`,
// `prompt.submit`, and the gateway's event stream (`host.onEvent`, filtered by session). The
// session is hidden from the Hermes sidebar; the game switcher is the way in, and "Open in full chat"
// shows the same session in the app's own thread. Stop editing un-hides it.
// The game ↔ session binding is the backend's (`build` RPC, `games[].session`, `pending`).

// Stored session id (a game's `session.storedId`) → the conversation as the Build page renders it: `items` (the
// transcript), `busy` (true while a turn runs), `turnStartedAt`, `lastCompleteAt` (when the last turn ended),
// `seenAt`, `runtime`/`seq`/`epoch` (the live session), `activity`, `segments` (see `patchChat` and chat/reducer.js).
export const BUILD_CHATS = atom({})

export const buildChatIdle = chat => Boolean(chat?.runtime && !chat.busy && !chat.opening && !chat.queued?.length && !chat.lost?.length)
// Games opening their first or replacement thread. Keep the guard when leaving the Build page.
export const BUILD_STARTING = atom(new Set())
// Runtime session id (what events carry) → stored session id.
export const buildRuntime = new Map()

/** Whether a runtime session id (what gateway events carry) is one of the Build page's conversations. */
export const isBuildSession = runtime => buildRuntime.has(runtime)
// Profile routes retained for Build sessions: a pooled socket that closes between calls takes
// the sessions it opened with it.
const buildRetained = new Map()

export const BUILD_EVENTS = [
  'message.start', 'message.delta', 'message.interim', 'message.complete', 'reasoning.delta', 'reasoning.available', 'thinking.delta',
  'status.update', 'tool.generating', 'tool.start', 'tool.progress', 'tool.complete',
  'approval.request', 'clarify.request', 'approval.settled', 'clarify.settled', 'error', 'session.replay_gap', 'session.info',
  ...HELPER_EVENTS
]

// The helper whose own chat is open beside the Build chat, or null: { stored, key, id, origin } of a helper from
// transcript/helpers/helper-groups.js (`findHelper` finds its one row again after the transcript is read again or
// Hermes trims older history; `key` mounts it).
export const BUILD_HELPER_PANEL = atom(null)

export const openHelperPanel = (stored, { key, id, origin }) => BUILD_HELPER_PANEL.set({ stored, key, id, origin })
export const closeHelperPanel = () => BUILD_HELPER_PANEL.set(null)

export const newId = () => (typeof randomUuid === 'function' ? randomUuid() : globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`)

export async function retainChatRoute() {
  const route = studioTarget()?.route

  if (!route || typeof host.retainProfile !== 'function') {
    return
  }

  const key = routeProfile(route) ?? 'default'

  if (buildRetained.has(key)) {
    return
  }

  try {
    buildRetained.set(key, await host.retainProfile(route, { spawnPriority: 'foreground' }))
  } catch (error) {
    console.warn('[hermretro] could not keep the studio profile connection open:', describeRequestError(error).message)
  }
}

/** An attached session's stored thoughts, drawn or dropped by the flag Hermes streams this session's reasoning by
 *  (its `/reasoning show|hide`, else the launch's Reasoning Blocks setting). They stay held while it is not known:
 *  the page asks again each time the conversation comes on screen (build-page.js). */
export async function settleThoughts(stored, runtime) {
  if (!BUILD_CHATS.get()[stored]?.items.some(item => item.held)) {
    return
  }

  const shown = (await chatRequest('config.get', { key: 'show_reasoning', session_id: runtime }, 10_000).catch(() => null))?.value

  if (shown === '1' || shown === '0') {
    patchChat(stored, chat => ({ ...chat, items: settledThoughts(chat.items, shown === '1') }))
  }
}

/** A gateway call for Build sessions: in the hermretro profile and nowhere else. */
export async function chatRequest(method, params = {}, timeoutMs) {
  const target = studioTarget()

  if (!target) {
    throw new StudioProfileMissing()
  }

  const { route } = target

  return route
    ? host.requestProfile(route, method, params, timeoutMs, { spawnPriority: 'foreground' })
    : host.request(method, params, timeoutMs)
}

/** Let go of the chats a delete removed (games.removed's `deleted`): their runtimes go, and each one Build holds is
 *  gone (`missing`, `deleted`: never opened again) until its selection falls back to New game. */
export function forgetDeletedChats(stored = []) {
  const gone = new Set(stored)

  for (const [runtime, owner] of buildRuntime) {
    if (gone.has(owner)) {
      buildRuntime.delete(runtime)
    }
  }

  for (const id of gone) {
    if (BUILD_CHATS.get()[id]) {
      patchChat(id, chat => ({ ...chat, runtime: null, opening: false, busy: false, missing: true, deleted: true }))
    }
  }
}

export function patchChat(stored, change) {
  const all = BUILD_CHATS.get()
  const current = all[stored] ?? { stored, items: [], busy: false, segments: {} }
  const next = change(current)

  if (next !== current) {
    BUILD_CHATS.set({ ...all, [stored]: next })
  }
}
