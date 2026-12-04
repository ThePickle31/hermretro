// The Benchmark page's drafts, one per store as one connection answers it (backend/benchmark: a machine, user and
// folder; two machines set up alike share that id, never a connection): the prompt chosen and the text in the box. A draft outlives a visit to another page (the box reopens as it was left, even before its
// last save has answered) and is saved to the store it was read from, one request at a time, each carrying the
// newest draft. What is still unsaved is sent again when that store is next read.
import { RPC_BENCHMARK_SETUP_SAVE } from '#app/rpc.js'

export const DRAFT_SAVE_AFTER_MS = 600
// A save answered with one of these is the last sent until the store is read again.
const REFUSED = new Set(['STORE_CHANGED', 'FLAG_OFF'])

const drafts = new Map() // a connection and its store's id → the draft

function makeDraft(store, setup) {
  const listeners = new Set()
  let value = { prompt: setup.prompt, text: setup.text }
  let saved = value // what the store last said it kept; null once a save got no answer (it may hold either)
  let problem = null // why the store would not keep the draft
  let view = { ...value, problem }
  let call = null // asks the backend this store was last read from
  let reread = () => {}
  let refused = false
  let sending = false
  let asked = false // a save was asked for while one was on its way
  let choices = 0 // how many times a prompt was chosen
  let timer = null

  const show = () => {
    view = { ...value, problem }
    listeners.forEach(listener => listener())
  }
  const unsaved = () => !saved || value.prompt !== saved.prompt || value.text !== saved.text

  async function send() {
    if (sending) {
      asked = true

      return
    }

    if (refused || !call || !unsaved()) {
      return
    }

    const sent = value
    sending = true
    asked = false

    try {
      const answer = await call(RPC_BENCHMARK_SETUP_SAVE, { store, ...sent })

      if (answer?.ok) {
        saved = sent
        problem = null
      } else if (REFUSED.has(answer?.code)) {
        // Another Hermes answers now, or the flag went off: this store takes no more until it is read again.
        refused = true
        reread()
      } else {
        problem = answer?.error || 'The prompt could not be saved.'
      }

      show()
    } catch {
      // No answer (the gateway is away, or the app moved to another), so what the store holds is not known: the
      // newest draft is sent again when this store is next read.
      saved = null
    } finally {
      sending = false
    }

    // The newest draft follows a save that was kept, and one asked for meanwhile whatever became of this one.
    if (saved === sent || asked) {
      void send()
    }
  }

  const later = () => {
    clearTimeout(timer)
    timer = setTimeout(() => void send(), DRAFT_SAVE_AFTER_MS)
  }

  return {
    get: () => view,
    listen: listener => {
      listeners.add(listener)

      return () => listeners.delete(listener)
    },
    /** Merge `patch` into the newest draft and save it after a pause. */
    change: patch => {
      choices += 'prompt' in patch ? 1 : 0
      value = { ...value, ...patch }
      show()
      later()
    },
    /** A number that changes each time a prompt is chosen (or none is). */
    choices: () => choices,
    /** Save what is waiting now: the page is being left. */
    flush: () => {
      clearTimeout(timer)
      void send()
    },
    /** How the page reaches this store now: saves go through `nextCall`, and `onRefused` reads the store again
     *  when it refuses one. */
    reach: (nextCall, onRefused) => {
      call = nextCall
      reread = onRefused
    },
    /** The store answered a read: what is unsaved is sent again. */
    answered: () => {
      refused = false

      if (unsaved()) {
        later()
      }
    }
  }
}

/** The draft of the store that answered `state` (a `benchmark` answer) over the connection `target` names,
 *  started from its setup the first time. */
export function draftFor(target, state) {
  const key = JSON.stringify([target, state.store])

  if (!drafts.has(key)) {
    drafts.set(key, makeDraft(state.store, state.setup))
  }

  return drafts.get(key)
}
