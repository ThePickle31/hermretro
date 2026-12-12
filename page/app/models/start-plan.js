import { atom, useValue } from '#sdk'
import { remember } from '#shared/storage.js'

const START_KEY = 'buildStartWith'
export const START_PLAN = atom(false)
let page = null
let onPlanChange = null

export function setStartPlanListener(listener) {
  onPlanChange = listener
}

export function restoreStartPlan(ctx) {
  page = ctx ?? null

  try {
    START_PLAN.set(page?.storage?.get(START_KEY, null) === 'plan')
  } catch {
    // nothing saved
  }
}

export function useStartPlan() {
  const choose = plan => {
    START_PLAN.set(plan)
    remember(page, START_KEY, plan ? 'plan' : 'build')
    onPlanChange?.(plan)
  }

  return [useValue(START_PLAN), choose]
}
