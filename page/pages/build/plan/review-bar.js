import { jsx, jsxs, useState } from '#sdk'
import { STAGE_NAMES } from './plan-view.js'

function SkipDialog({ stage, rest, onCancel, onSkip }) {
  return jsx('div', {
    className: 'cs-b-pm-veil',
    onClick: onCancel,
    children: jsxs('div', {
      'aria-label': 'Skip the rest',
      'aria-modal': true,
      className: 'cs-b-pm-pop',
      onClick: event => event.stopPropagation(),
      role: 'dialog',
      children: [
        jsx('h3', { children: `Approve the ${STAGE_NAMES[stage].toLowerCase()} and skip the rest?` }),
        jsx('ul', { children: rest.map(later => jsxs('li', { children: [jsx('i', {}), STAGE_NAMES[later]] }, later)) }),
        jsxs('div', {
          className: 'cs-b-pm-row',
          children: [
            jsx('span', { className: 'cs-grow' }),
            jsx('button', { className: 'cs-b-pm-btn quiet', onClick: onCancel, type: 'button', children: 'Cancel' }),
            jsx('button', { autoFocus: true, className: 'cs-b-pm-btn go', onClick: onSkip, type: 'button', children: 'Skip the rest' })
          ]
        })
      ]
    })
  })
}

export function ReviewBar({ plan, ready, notes, onApprove, onNotes }) {
  const [asking, setAsking] = useState(false)
  const stage = plan.shown
  const rest = plan.all.slice(plan.all.indexOf(stage) + 1)

  return jsxs('div', {
    className: 'cs-b-pm-review',
    children: [
      jsx('b', { children: STAGE_NAMES[stage] }),
      jsx('span', { className: 'cs-grow' }),
      rest.length ? jsx('button', { className: 'cs-b-pm-btn quiet', disabled: !ready, onClick: () => setAsking(true), type: 'button', children: 'Skip the rest' }) : null,
      notes
        ? jsx('button', { className: 'cs-b-pm-btn go', onClick: onNotes, type: 'button', children: notes === 1 ? 'Send 1 note' : `Send ${notes} notes` })
        : jsx('button', { className: 'cs-b-pm-btn go', disabled: !ready, onClick: () => onApprove(false), type: 'button', children: 'Approve' }),
      asking
        ? jsx(SkipDialog, {
            onCancel: () => setAsking(false),
            onSkip: () => {
              setAsking(false)
              onApprove(true)
            },
            rest,
            stage
          })
        : null
    ]
  })
}
