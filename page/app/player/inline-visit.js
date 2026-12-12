import { atom } from '#sdk'
import { callStudioOnly, describeRequestError } from '#app/backend.js'
import { RPC_PRESENTATIONS } from '#app/rpc.js'
import { leaveLive } from '#shared/player/live.js'

// Game id → its latest presentation by the agent, from the Emulator page's
// `emulator.presented` event (build/index.js listens): the Build page plays it in the conversation.
export const BUILD_PRESENTED = atom({})

export function notePresented({ gameId, ...presentation }) {
  BUILD_PRESENTED.set({ ...BUILD_PRESENTED.get(), [gameId]: presentation })
}

function selectionState(startedChat = null, createdAt = undefined) {
  // undefined until the first reply, null on a failed read. A live-only older backend has no history cutoff.
  const since = atom(Number.isFinite(createdAt) ? createdAt : undefined)
  let pending = null
  const capture = () => {
    if (since.get() == null && !pending) {
      pending = callStudioOnly(RPC_PRESENTATIONS, { cursorOnly: true }, 3000)
        .then(answer => {
          since.set(answer?.ok && Number.isFinite(answer.now) ? answer.now : null)
        })
        .catch(error => since.set(describeRequestError(error).notLoaded ? -Infinity : null))
        .finally(() => { pending = null })
    }
    return pending
  }
  return { openFor: null, seen: BUILD_PRESENTED.get(), since, capture, startedChat }
}

export async function playerSelection(startedChat, createdAt) {
  const selection = selectionState(startedChat, createdAt)
  await selection.capture()
  return selection
}

// Owned by the shell for one visit to Build, including backend reconnects.
export function createBuildPlayerVisit() {
  const state = atom(selectionState())
  const mountedGame = atom(null)
  let pending = null
  // Another game, a new one or closing the player takes the player's frame away: after its save.
  const leave = change => leaveLive(`build:${mountedGame.get()}`, change)
  const accept = (selection, then = () => {}) => {
    pending = null
    leave(() => {
      state.set(selection)
      then()
    })
  }
  return {
    state, mountedGame, accept, leave,
    async choose(onSelect) {
      // A second choice or an accepted New Game supersedes an outstanding switch.
      const request = onSelect ? playerSelection() : null
      pending = request
      if (request) {
        const selection = await request
        if (pending === request) {
          accept(selection, onSelect)
        }
      }
    }
  }
}
