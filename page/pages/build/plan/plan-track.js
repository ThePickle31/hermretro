import { Codicon, jsx, jsxs } from '#sdk'
import { PLAN_STEPS, planStep } from './plan-view.js'

export function PlanTrack({ plan, work, onWork }) {
  const now = PLAN_STEPS.findIndex(([id]) => id === planStep(plan))

  return jsxs('div', {
    className: 'cs-b-pm-head',
    children: [
      jsx('span', { className: 'cs-b-pm-tag', children: 'Planning' }),
      jsx('ol', {
        'aria-label': 'Planning steps',
        className: 'cs-b-pm-track',
        children: PLAN_STEPS.map(([id, name], index) =>
          jsxs('li', {
            'aria-current': index === now ? 'step' : undefined,
            className: index < now ? 'done' : index === now ? 'now' : '',
            children: [index < now ? jsx(Codicon, { name: 'check', size: 10 }) : jsx('i', {}), name]
          }, id)
        )
      }),
      jsx('button', { 'aria-pressed': work, className: 'cs-b-pm-quiet', onClick: onWork, type: 'button', children: work ? 'Hide work' : 'Show work' })
    ]
  })
}
