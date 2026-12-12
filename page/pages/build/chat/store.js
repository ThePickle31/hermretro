import { atom, host, randomUuid } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { ambientConnection, routeProfile, StudioProfileMissing, studioTarget } from '#app/routing.js'
import { HELPER_EVENTS } from './helpers.js'

// The game the Build page is showing (its pane plays presentations), or null.
export const BUILD_VIEWING = atom(null)

export const buildShowing = () => BUILD_VIEWING.get()
// Stored session id → { seq, text } to add to that Build conversation's composer (not sent).
export const BUILD_INJECT = atom({})

export function injectBuildDraft(stored, text) {
  const all = BUILD_INJECT.get()

  BUILD_INJECT.set({ ...all, [stored]: { seq: (all[stored]?.seq ?? 0) + 1, text } })
}

// Stored session id (a game's `session.storedId`) → the conversation as the Build page renders it: `items` (the
// transcript), `busy` (true while a turn runs), `turnStartedAt`, `lastCompleteAt` (when the last turn ended),
// `seenAt`, `runtime`/`seq`/`epoch` (the live session), `activity`, `segments` (see `patchChat` and chat/reducer.js),
// `opening` (being attached) and `unsettled` (attached and idle, its history not drawn until its answers are in).
export const BUILD_CHATS = atom({})

export const buildChatIdle = chat => Boolean(chat?.runtime && !chat.busy && !chat.opening && !chat.queued?.length && !chat.lost?.length)
// Games opening their first or replacement thread. Keep the guard when leaving the Build page.
export const BUILD_STARTING = atom(new Set())
// Runtime session id (what events carry) → stored session id.
export const buildRuntime = new Map()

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

  const key = JSON.stringify([route.connectionId ?? ambientConnection(), routeProfile(route) ?? 'default'])
  const retained = buildRetained.get(key)
  if (retained) {
    await retained
    return
  }

  // Reserve the route before yielding. Concurrent opens share one acquisition and one release.
  const pending = Promise.resolve().then(() => host.retainProfile(route, { spawnPriority: 'foreground' }))
    .catch(error => {
      if (buildRetained.get(key) === pending) buildRetained.delete(key)
      console.warn('[hermretro] could not keep the studio profile connection open:', describeRequestError(error).message)
    })
  buildRetained.set(key, pending)
  await pending
}

export function detachedChat(chat) {
  return { ...chat, openId: null, runtime: null, seq: null, epoch: null, segments: {}, opening: false, unsettled: false, waiting: false, failure: null }
}

export function releaseBuildChats() {
  // A handle can arrive after disposal. Release exactly the acquisition owned by this registration.
  for (const pending of buildRetained.values()) {
    void pending.then(release => release?.()).catch(() => {}) // already released
  }
  buildRetained.clear()

  // Preserve the transcript, but let the next selection attach on its own studio connection.
  buildRuntime.clear()
  const chats = BUILD_CHATS.get()
  const attached = Object.entries(chats).filter(([, chat]) => chat.runtime || chat.opening)
  if (attached.length) {
    const next = { ...chats }
    for (const [stored, chat] of attached) next[stored] = detachedChat(chat)
    BUILD_CHATS.set(next)
  }
}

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

/** Each one Build holds is never opened again until its selection falls back to New game. */
export function forgetDeletedChats(stored = []) {
  const gone = new Set(stored)

  for (const [runtime, owner] of buildRuntime) {
    if (gone.has(owner)) {
      buildRuntime.delete(runtime)
    }
  }

  for (const id of gone) {
    if (BUILD_CHATS.get()[id]) {
      patchChat(id, chat => ({ ...detachedChat(chat), busy: false, missing: true, deleted: true }))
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
