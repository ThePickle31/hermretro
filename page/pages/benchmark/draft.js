// The Benchmark page's drafts, one per store as one connection answers it (backend/benchmark: a machine, user and
// folder; two machines set up alike share that id, never a connection): the prompt chosen, the text in the box, the
// models and the effort. A draft outlives a visit to another page (the page reopens as it was left, even before its
// last save has answered) and is saved to the store it was read from, one request at a time. A save names only the
// groups edited since the store last kept them (the prompt with its text; the models; the effort), so another
// window's edit of a different group is not put back. What is still unsaved is sent again when the store is next
// read.
import { RPC_BENCHMARK_SETUP_SAVE } from '#app/rpc.js'

export const DRAFT_SAVE_AFTER_MS = 600
// A save answered with one of these is the last sent until the store is read again.
const REFUSED = new Set(['STORE_CHANGED', 'FLAG_OFF'])
// The fields saved together, and whether an answered setup holds a group as it was sent. A gateway from before the
// models answers a setup without them: that group was not kept. (The store may answer no prompt for one that is
// gone, so the prompt's group goes by its text.)
const GROUPS = {
  prompt: { fields: ['prompt', 'text'], kept: (setup, sent) => setup.text === sent.text },
  models: { fields: ['models'], kept: (setup, sent) => JSON.stringify(setup.models) === JSON.stringify(sent.models) },
  effort: { fields: ['effort'], kept: (setup, sent) => setup.effort === sent.effort }
}
const groupOf = field => Object.keys(GROUPS).find(group => GROUPS[group].fields.includes(field))
const DEFAULTS = { prompt: null, text: '', models: [], effort: 'high' }

const drafts = new Map() // a connection and its store's id → the draft

function makeDraft(store, setup) {
  const listeners = new Set()
  const unsaved = new Set() // the groups edited since the store last kept them
  let value = { ...DEFAULTS, ...setup }
  let problem = null // why the store would not keep the draft
  let view = { ...value, problem, taken: 0, alone: 0 }
  let call = null // asks the backend this store was last read from
  let reread = () => {}
  let refused = false
  let sending = false
  let asked = false // a save was asked for while one was on its way
  let choices = 0 // how many times a prompt was chosen
  let taken = 0 // how many times the store's models replaced the ones here
  let alone = 0 // when a save's answer last did: it brings another window's models without the lineups it saved
  let settled = 0 // when the last save ended: a read asked for before then may hold what that save replaced
  let timer = null

  const show = () => {
    view = { ...value, problem, taken, alone }
    listeners.forEach(listener => listener())
  }
  /** Take from `setup` (what the store holds) every group that has no edit of its own waiting. */
  const refresh = setup => {
    const before = JSON.stringify(value.models)

    for (const [group, { fields }] of Object.entries(GROUPS)) {
      if (!unsaved.has(group)) {
        value = { ...value, ...Object.fromEntries(fields.filter(field => field in setup).map(field => [field, setup[field]])) }
      }
    }

    taken += JSON.stringify(value.models) === before ? 0 : 1
  }

  async function send() {
    if (sending) {
      asked = true

      return
    }

    if (refused || !call || !unsaved.size) {
      return
    }

    const groups = [...unsaved]
    const sent = Object.fromEntries(groups.flatMap(group => GROUPS[group].fields.map(field => [field, value[field]])))
    let again = []
    unsaved.clear()
    sending = true
    asked = false

    try {
      const answer = await call(RPC_BENCHMARK_SETUP_SAVE, { store, ...sent })

      if (answer?.ok) {
        problem = null
        // A group the answered setup does not hold as sent was not kept (a gateway from before it).
        again = groups.filter(group => !GROUPS[group].fields.every(field => field in answer.setup) || !GROUPS[group].kept(answer.setup, sent))
        const had = taken
        refresh(Object.fromEntries(Object.entries(answer.setup).filter(([field]) => !groups.includes(groupOf(field)))))
        alone = taken === had ? alone : Date.now()
      } else {
        again = groups

        if (REFUSED.has(answer?.code)) {
          // Another Hermes answers now, or the flag went off: this store takes no more until it is read again.
          refused = true
          reread()
        } else {
          problem = answer?.error || 'The benchmark could not be saved.'
        }
      }

      show()
    } catch {
      // No answer (the gateway is away, or the app moved to another), so what the store holds is not known: these
      // groups are sent again when this store is next read.
      again = groups
    } finally {
      sending = false
      settled = Date.now()
    }

    // An edit made meanwhile, or a save asked for meanwhile, goes now; what was not kept waits for the next read.
    const more = unsaved.size > 0 || asked
    again.forEach(group => unsaved.add(group))

    if (more) {
      void send()
    }
  }

  const later = () => {
    clearTimeout(timer)
    timer = setTimeout(() => void send(), DRAFT_SAVE_AFTER_MS)
  }

  return {
    /** The draft now, with `problem`, `taken` (a number that changes when the store's models replace these) and
     *  `alone` (when a save's answer last replaced them: the saved lineups read before then may be older). */
    get: () => view,
    listen: listener => {
      listeners.add(listener)

      return () => listeners.delete(listener)
    },
    /** Merge `patch` into the newest draft and save it after a pause. */
    change: patch => {
      choices += 'prompt' in patch ? 1 : 0
      Object.keys(patch).forEach(field => unsaved.add(groupOf(field)))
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
    /** The store answered a read, asked for at `asked`, with `setup`: the groups with no edit waiting take what it
     *  holds, unless a save was on its way or ended since the read was asked for (the read may be older than it);
     *  what is unsaved is sent again. */
    answered: (setup, asked) => {
      refused = false

      if (!sending && asked > settled) {
        refresh(setup)
        show()
      }

      if (unsaved.size) {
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
