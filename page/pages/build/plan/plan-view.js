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
const APPROVAL = new RegExp(`^${APPROVED}(${PLAN_STEPS.slice(1, -1).map(([, name]) => name.toLowerCase()).join('|')})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`)

export const isApproval = text => APPROVAL.test(text)

export function planStep(plan) {
  if (plan.building) {
    return 'build'
  }

  const open = plan.all.find(stage => !plan.approved.includes(stage))

  return open === 'brief' && plan.shown !== 'brief' ? 'questions' : open
}

export const pickedOption = (plan, stage) => plan.cards[stage]?.options?.[plan.picked[stage]] ?? null
