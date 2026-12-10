// Kept until the game is started, so leaving the Build page or a reload never loses what the user wrote.
import { atom, useValue } from '#sdk'

// { idea, plan, rev }: rev changes on every change, so a start clears only the draft it sent.
export const NEW_GAME_DRAFT = atom({ idea: '', plan: false, rev: 0 })
// A start in flight, kept outside the screen: leaving Build and coming back must not start the same game twice.
export const NEW_GAME_STARTING = atom(false)

const KEY = 'buildNewGame'
const START_KEY = 'buildStartWith'
const START_PLAN = atom(false)
let storage = null

const clean = value => ({
  idea: typeof value?.idea === 'string' ? value.idea : '',
  plan: value?.plan === true,
  rev: Number.isFinite(value?.rev) ? value.rev : 0
})

function save(draft) {
  try {
    storage?.set(KEY, draft.idea || draft.plan !== START_PLAN.get() ? { idea: draft.idea, plan: draft.plan } : null)
  } catch {
    // this visit only
  }
}

export function restoreNewGameDraft(ctx) {
  storage = ctx?.storage ?? null

  try {
    START_PLAN.set(storage?.get(START_KEY, null) === 'plan')

    const saved = storage?.get(KEY, null)

    NEW_GAME_DRAFT.set({ ...clean(saved && typeof saved === 'object' ? saved : { plan: START_PLAN.get() }), rev: NEW_GAME_DRAFT.get().rev })
  } catch {
    // nothing saved
  }
}

export function editNewGameDraft(change) {
  const current = NEW_GAME_DRAFT.get()
  const next = { ...current, ...change, rev: current.rev + 1 }

  NEW_GAME_DRAFT.set(next)
  save(next)
}

/** A draft changed since `rev` is a newer idea: it is kept. */
export function clearNewGameDraft(rev) {
  if (NEW_GAME_DRAFT.get().rev === rev) {
    editNewGameDraft({ idea: '', plan: START_PLAN.get() })
  }
}

export function useStartPlan() {
  const choose = plan => {
    START_PLAN.set(plan)

    try {
      storage?.set(START_KEY, plan ? 'plan' : 'build')
    } catch {
      // this visit only
    }

    if (!NEW_GAME_DRAFT.get().idea) {
      editNewGameDraft({ plan })
    }
  }

  return [useValue(START_PLAN), choose]
}

