import { jsx, jsxs } from '#sdk'
import { AGENT } from '#app/ids.js'
import { PICKED_STAGES, pickedOption, STAGE_NAMES } from './plan-view.js'

function sections(lines) {
  const found = new Map()

  for (const line of lines) {
    found.set(line.section, [...(found.get(line.section) ?? []), line])
  }

  return [...found]
}

export function PlanSheet({ plan }) {
  const picks = PICKED_STAGES.map(stage => [stage, plan.approved.includes(stage) ? pickedOption(plan, stage) : null]).filter(([, option]) => option?.image)

  return jsxs('aside', {
    'aria-label': 'The plan',
    className: 'cs-b-pm-sheet',
    children: [
      jsx('h3', { children: 'The plan' }),
      ...sections(plan.sheet).map(([name, lines]) =>
        jsxs('div', {
          className: 'cs-b-pm-sec',
          children: [jsx('span', { className: 'cs-b-pm-eyebrow', children: name }), ...lines.map((line, index) => jsx('p', { className: line.by, children: line.text }, index))]
        }, name)
      ),
      ...picks.map(([stage, option]) =>
        jsxs('div', {
          className: 'cs-b-pm-sec',
          children: [
            jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
            jsx('img', { alt: option.name, src: option.image }),
            jsx('p', { className: 'user', children: option.name })
          ]
        }, stage)
      ),
      jsxs('div', { className: 'cs-b-pm-key', children: [jsx('span', { children: 'From you' }), jsx('span', { children: `Decided by ${AGENT}` })] })
    ]
  })
}
