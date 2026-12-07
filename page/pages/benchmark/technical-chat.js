import { Codicon, jsx, jsxs } from '#sdk'
import { AgentText, messageText, StepRow, storedThought, unwrapCalls } from '#pages/build/index.js'
import { clock } from '#shared/ui/time.js'
import { Exchange, stepSeconds } from './exchange.js'

const NO_ASSETS = []
const NO_PATHS = []
const parsedCalls = new WeakMap()

const msOf = row => (Number.isFinite(row?.timestamp) && row.timestamp > 0 ? row.timestamp * 1000 : null)

function callsOf(row) {
  if (!parsedCalls.has(row)) {
    const calls = row.role === 'tool' ? [{ id: row.tool_call_id, name: row.name ?? row.tool_name, args: row.args }] : Array.isArray(row.tool_calls) ? row.tool_calls : []

    parsedCalls.set(row, calls.flatMap(call => unwrapCalls(call?.id ?? null, call?.function?.name ?? call?.name, call?.function?.arguments ?? call?.args).map(inner => ({ ...inner, outer: call?.id ?? null }))))
  }

  return parsedCalls.get(row)
}

function traceOf(rows, items) {
  const steps = new Map(items.flatMap(item => (item.kind === 'tools' ? item.tools.map(tool => [tool.gatewayId, tool]) : [])))
  const results = new Map(rows.filter(row => row?.role === 'tool' && messageText(row)).map(row => [row.tool_call_id, messageText(row)]))
  const placed = new Set()
  const trace = []
  let previous = null
  let n = 0

  const place = row => {
    for (const call of callsOf(row)) {
      const step = steps.get(call.id)

      if (step && !placed.has(step)) {
        placed.add(step)
        trace.push({ type: 'step', step, call, result: results.get(call.outer) ?? null })
      }
    }
  }

  for (const row of rows) {
    if (!row || row.display_kind === 'hidden') {
      continue
    }

    const at = msOf(row)

    if (row.role === 'assistant') {
      const thought = storedThought(row, null)
      const text = messageText(row)

      n += 1
      trace.push({ type: 'call', n, waited: at && previous ? at - previous : null })

      if (thought) {
        trace.push({ type: 'thought', n, at, text: thought })
      }

      if (text.trim()) {
        trace.push({ type: 'words', n, at, item: { text } })
      }

      place(row)
    } else if (row.role === 'tool') {
      place(row)
    }

    previous = at ?? previous
  }

  return trace
}

const Row = ({ at, since, children }) =>
  jsxs('div', { className: 'cs-b-tr', children: [jsx('span', { className: 'cs-b-tr-at', children: at && since ? clock(at - since) : '' }), children] })

const Said = ({ thought, children }) =>
  jsx('div', {
    className: thought ? 'cs-b-tool cs-b-thought' : 'cs-b-tool cs-b-note',
    children: jsxs('div', {
      className: 'cs-b-tool-line cs-b-said',
      children: [jsx('span', { className: 'cs-b-ico', children: jsx(Codicon, { name: thought ? 'ellipsis' : 'comment', size: 12 }) }), children]
    })
  })

function entryView(entry, since) {
  if (entry.type === 'call') {
    return jsxs('div', {
      className: 'cs-bm-call',
      children: [jsx('b', { children: `Model call ${entry.n}` }), entry.waited === null ? null : jsx('span', { children: `thought ${stepSeconds(entry.waited / 1000)}` })]
    }, `c${entry.n}`)
  }

  if (entry.type === 'thought') {
    return jsx(Row, { at: entry.at, since, children: jsx(Said, { thought: true, children: jsx('span', { className: 'cs-b-said-text', children: entry.text }) }) }, `t${entry.n}`)
  }

  if (entry.type === 'words') {
    return jsx(Row, { at: entry.at, since, children: jsx(Said, { children: jsx(AgentText, { featuredPaths: NO_PATHS, item: entry.item, onOpenAsset: null, root: null }) }) }, `w${entry.n}`)
  }

  const { step, call, result } = entry

  return jsx(Row, {
    at: step.startedAt,
    since,
    children: jsxs('div', {
      className: 'cs-bm-step',
      children: [
        jsx(StepRow, { assets: NO_ASSETS, named: true, tool: step }),
        jsx(Exchange, { args: call.args, name: call.name, result, startedAt: step.startedAt, state: step.state, took: step.startedAt < step.finishedAt ? step.duration : null })
      ]
    })
  }, step.id)
}

export function TechnicalChat({ rows, items, running }) {
  const since = msOf(rows.find(row => row?.role === 'user'))

  return jsx('div', {
    className: `cs-b-wk${running ? ' live' : ''}`,
    'data-open': 'true',
    children: jsx('div', { className: 'cs-b-wk-body', children: traceOf(rows, items).map(entry => entryView(entry, since)) })
  })
}
