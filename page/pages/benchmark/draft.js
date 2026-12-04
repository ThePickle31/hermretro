// The Benchmark page's draft: the prompt chosen and the text in the box. It outlives a visit to another page in this
// module (the box reopens as it was left, even before its last save has answered), and is saved to the backend one
// request at a time, each carrying the newest draft.
import { callStudio } from '#app/backend.js'
import { RPC_BENCHMARK_SETUP_SAVE } from '#app/rpc.js'

export const DRAFT_SAVE_AFTER_MS = 600
// A save answered with one of these is the last sent until the page has read again.
const REFUSED = new Set(['STORE_CHANGED', 'FLAG_OFF'])

let kept = null // { store, prompt, text }: what the box holds
let saved = null // the draft the backend last said it kept
let refused = false // the backend refused the store: nothing is sent until the next read
let timer = null
let sending = false

const same = (a, b) => Boolean(a && b) && a.store === b.store && a.prompt === b.prompt && a.text === b.text

/** The draft for `state` (a `benchmark` answer): the one this module holds for that store, else the store's own. */
export function draftFor(state) {
  if (kept?.store !== state.store) {
    kept = { store: state.store, prompt: state.setup.prompt, text: state.setup.text }
    saved = kept
  }

  refused = false

  return kept
}

async function send(onRefused) {
  if (sending || refused || !kept || same(kept, saved)) {
    return
  }

  const draft = kept
  sending = true

  try {
    const answer = await callStudio(RPC_BENCHMARK_SETUP_SAVE, draft)

    if (answer?.ok) {
      saved = draft
    } else if (REFUSED.has(answer?.code)) {
      // Another Hermes answers now, or the flag went off: this store takes no more of the draft.
      refused = true
      onRefused()
    }
  } catch {
    // The answer was lost: the next edit, or leaving the page, sends the newest draft again.
  } finally {
    sending = false
  }

  if (saved === draft && !same(kept, saved)) {
    void send(onRefused)
  }
}

/** Keep `draft` and save it after a pause; `onRefused` runs when the backend refuses the store it was read from (the page reads again). */
export function changeDraft(draft, onRefused) {
  kept = draft
  clearTimeout(timer)
  timer = setTimeout(() => void send(onRefused), DRAFT_SAVE_AFTER_MS)
}

/** Save what is waiting now: the page is being left. */
export function flushDraft(onRefused = () => {}) {
  clearTimeout(timer)
  void send(onRefused)
}
