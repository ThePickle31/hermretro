import { jsx, jsxs } from '#sdk'
import { Said, StepRow, TraceRow } from '#pages/build/index.js'
import { Exchange } from './exchange.js'

const NO_ASSETS = []

function stepView(step, since) {
  return jsx(TraceRow, {
    at: step.startedAt,
    since,
    children: jsxs('div', {
      className: 'cs-bm-step',
      children: [
        jsx(StepRow, { assets: NO_ASSETS, named: true, tool: step }),
        jsx(Exchange, { args: step.sent, name: step.name, result: step.returned, startedAt: step.startedAt, state: step.state, took: step.startedAt < step.finishedAt ? step.duration : null })
      ]
    })
  }, step.id)
}

function itemView(item, index, since) {
  if (item.kind === 'tools') {
    return item.tools.map(step => stepView(step, since))
  }

  return item.kind === 'thought' || item.kind === 'assistant'
    ? jsx(TraceRow, { at: item.at, since, children: jsx(Said, { item, onOpenAsset: null, root: null, thought: item.kind === 'thought' }) }, `${item.kind}${index}`)
    : []
}

export function TechnicalChat({ items, running }) {
  const since = items.find(item => item.kind === 'user')?.at

  return jsx('div', {
    className: `cs-b-wk${running ? ' live' : ''}`,
    'data-open': 'true',
    children: jsx('div', { className: 'cs-b-wk-body', children: items.flatMap((item, index) => itemView(item, index, since)) })
  })
}
