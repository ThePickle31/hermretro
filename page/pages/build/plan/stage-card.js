import { jsx, jsxs, useEffect, useRef } from '#sdk'
import { ArtCard } from './art-card.js'
import { BriefCard } from './brief-card.js'
import { OptionsCard } from './options-card.js'
import { PICKED_STAGES } from './plan-view.js'

export function LevelCard({ tuning }) {
  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Tuning' }),
      jsx('dl', { className: 'cs-b-pm-rows', children: tuning.flatMap((row, index) => [jsx('dt', { children: row.name }, `n${index}`), jsx('dd', { children: row.value }, `v${index}`)]) })
    ]
  })
}

export function StageCard({ plan, game, pick, onPick, notes, onNotes }) {
  const stage = plan.shown
  const shown = plan.cards[stage] ?? {}

  if (stage === 'brief') {
    return shown.title ? jsx(BriefCard, { brief: shown }) : null
  }

  if (stage === 'art') {
    return jsx(ArtCard, { game, notes, onNotes })
  }

  if (stage === 'level') {
    return shown.tuning?.length ? jsx(LevelCard, { tuning: shown.tuning }) : null
  }

  return shown.options?.length ? jsx(OptionsCard, { onPick: PICKED_STAGES.includes(stage) ? onPick : null, options: shown.options, pick, stage }) : null
}

export function PlanTail({ children }) {
  const tail = useRef(null)

  useEffect(() => {
    tail.current?.scrollIntoView?.({ block: 'end' })
  }, [])

  return jsx('div', { className: 'cs-b-pm-tail', ref: tail, children })
}
