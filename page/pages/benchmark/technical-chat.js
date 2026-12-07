import { jsx, jsxs } from '#sdk'
import { Said, StepRow, TraceRow } from '#pages/build/index.js'
import { Exchange, stepSeconds } from './exchange.js'

const NO_ASSETS = []

function stepView(step, since, stored) {
  const cut = stored?.cut[step.call]
  const took = stored?.seconds[step.call] ?? (step.startedAt < step.finishedAt ? step.duration : null)

  return jsx(TraceRow, {
    at: step.startedAt,
    since,
    children: jsxs('div', {
      className: 'cs-bm-step',
      children: [
        jsx(StepRow, { assets: NO_ASSETS, named: true, tool: step }),
        jsx(Exchange, { args: step.sent, held: Boolean(cut?.sent) && (cut.members?.includes(step.member) ?? true), load: cut ? () => stored.whole(step) : null, name: step.name, result: step.returned, size: cut?.returned, startedAt: step.startedAt, state: step.state, took })
      ]
    })
  }, step.id)
}

function callView(item) {
  return jsx(TraceRow, {
    children: jsxs('div', {
      className: 'cs-bm-call',
      children: [jsx('b', { children: `Model call ${item.number}` }), typeof item.took === 'number' ? jsx('span', { children: `thought ${stepSeconds(item.took)}` }) : null]
    })
  }, `call${item.number}`)
}

function itemView(item, index, since, stored) {
  if (item.kind === 'tools') {
    return item.tools.map(step => stepView(step, since, stored))
  }

  if (item.kind === 'call') {
    return callView(item)
  }

  return item.kind === 'thought' || item.kind === 'assistant'
    ? jsx(TraceRow, { at: item.at, since, children: jsx(Said, { item, onOpenAsset: null, root: null, thought: item.kind === 'thought' }) }, `${item.kind}${index}`)
    : []
}

export function TechnicalChat({ items, running, since, stored }) {
  return jsx('div', {
    className: `cs-b-wk${running ? ' live' : ''}`,
    'data-open': 'true',
    children: jsx('div', { className: 'cs-b-wk-body', children: items.flatMap((item, index) => itemView(item, index, since, stored)) })
  })
}
