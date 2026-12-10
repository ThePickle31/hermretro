import { createContext } from '#sdk'

export const PlanView = createContext({ aside: null, quiet: false, tail: null })

export const PLAN_STEPS = [
  ['questions', 'Questions'],
  ['brief', 'Brief'],
  ['style', 'Style'],
  ['art', 'Art'],
  ['title', 'Title'],
  ['cover', 'Cover'],
  ['level', 'First level'],
  ['levels', 'Levels'],
  ['build', 'Build']
]
export const STAGE_NAMES = Object.fromEntries(PLAN_STEPS)
export const PICKED_STAGES = ['style', 'title', 'cover']
export const APPROVED = 'Approved: '

export function planStep(plan) {
  if (plan.building) {
    return 'build'
  }

  const open = plan.all.find(stage => !plan.approved.includes(stage))

  return open === 'brief' && plan.shown !== 'brief' ? 'questions' : open
}

export const pickedOption = (plan, stage) => plan.cards[stage]?.options?.[plan.picked[stage]] ?? null
