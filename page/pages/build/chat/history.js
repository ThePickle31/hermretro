// A stored session's messages as conversation items.
import { ROM_BUILD_TOOL } from '#app/tools.js'
import { helperNotice, isHelperNotice } from './helpers.js'
import { reportOf } from './report.js'
import { stepArgs, stepInfo, toolFailed } from './steps.js'
import { displayRows, storedThought } from './thoughts.js'
import { toolResultObject, unwrapCalls } from './tool-results.js'

/** A stored message's text: projected rows carry `text`, raw rows `content` (a string or parts). */
function messageText(message) {
  if (typeof message.text === 'string' && message.text) {
    return message.text
  }

  if (typeof message.content === 'string') {
    return message.content
  }

  return Array.isArray(message.content)
    ? message.content.map(part => (part?.type === 'text' && typeof part.text === 'string' ? part.text : '')).join('')
    : ''
}

/** A compaction's summary: the row that took earlier rows' place for the model (Hermes's mark, or how such a row
 *  starts when a read leaves the mark out). Hermes's own compactor may fold the user's newest message or the
 *  agent's reply into it: the display row of the same id then holds that message alone. */
function isCompactionSummary(message, text) {
  return message._compressed_summary === true || ((message.role === 'user' || message.role === 'assistant') && /^\[(CONTEXT (SUMMARY|COMPACTION)|PRIOR CONTEXT)\b/.test(text))
}

/** The rows oldest first. A resume lists a compacted chat by what replaced what: the user's own message, kept
 *  through a compaction, comes after the work it started. Each row keeps its time (one without a time, the row's
 *  before it), so a compacted chat is put back in the order it happened. */
function inOrder(messages, compacted) {
  const rows = messages.filter(Boolean)

  if (!compacted && !rows.some(row => isCompactionSummary(row, messageText(row)))) {
    return rows
  }

  let last = 0
  const timed = rows.map((row, index) => {
    last = Number.isFinite(row.timestamp) && row.timestamp > 0 ? row.timestamp : last

    return { row, at: last, index }
  })

  return timed.sort((a, b) => a.at - b.at || a.index - b.index).map(entry => entry.row)
}

function matchingStep(occurrence, call, index, count) {
  if (!occurrence) {
    return null
  }

  const { steps, finished } = occurrence
  if (count === steps.length) {
    const step = steps[index]

    return !finished.has(step) && (step.name === call.name || call.name === 'tool') ? step : null
  }

  const unmatched = steps.filter(step => step.name === call.name && !finished.has(step))

  return unmatched.length === 1 ? unmatched[0] : null
}

/** The transcript as the gateway stores it, in the Build page's shape: turns end with an `end` item
 *  (from the timestamps, so "Worked for…" shows how long each one took). `running`: its last turn still runs.
 *  `display`: Hermes's display rows of the same messages, where the resume gave them. A thought comes back held:
 *  kept, and not drawn until Hermes says this session's reasoning shows (`settleThoughts` in chat/store.js).
 *  `compactions`: the chat's compactions as the backend read them (`{ at, text }`, oldest first), each a row where
 *  it happened; null where they could not be read, and then a summary row among the messages is the row. */
export function historyItems(messages, running = false, display = null, compactions = null) {
  const items = []
  const shown = displayRows(display)
  const compacted = [...(compactions ?? [])]
  const tools = new Map()
  let agentSinceUser = false
  let lastAt = null
  let stepCount = 0

  const closeTurn = () => {
    if (agentSinceUser) {
      const startedAt = items.findLast(item => item.kind === 'user' && !item.followup)?.at ?? null

      items.push({ kind: 'end', status: 'complete', at: lastAt, startedAt, history: true })
    }

    agentSinceUser = false
    tools.clear()
  }

  // `id` is the step's display key; `gatewayId` the gateway's id for this one call (a batch member's is `id:index`),
  // so a running step's completion knows it is this exact call's.
  const addTool = (call, at) => {
    const tool = { id: `history-${stepCount++}`, gatewayId: call.id, name: call.name, args: stepArgs(call.args), report: reportOf(call.name, call.args), state: call.name === ROM_BUILD_TOOL ? 'unknown' : 'done', startedAt: at }
    const last = items[items.length - 1]

    if (last?.kind === 'tools') {
      last.tools.push(tool)
    } else {
      items.push({ kind: 'tools', tools: [tool] })
    }

    return tool
  }

  for (const stored of inOrder(Array.isArray(messages) ? messages : [], compacted.length > 0)) {
    const timestamp = Number.isFinite(stored.timestamp) && stored.timestamp > 0 ? stored.timestamp : null
    const at = timestamp === null ? null : timestamp * 1000
    let message = stored
    let text = messageText(message)

    while (at !== null && compacted.length && compacted[0].at <= at) {
      items.push({ kind: 'compaction', ...compacted.shift() })
    }

    if (isCompactionSummary(message, text)) {
      const own = shown?.get(message.row_id)

      if (!compactions) {
        items.push({ kind: 'compaction', text, at })
      }

      // What a person wrote stays theirs: Hermes's display row is that message without the summary around it.
      if (typeof own?.text !== 'string' || !own.text.trim()) {
        continue
      }

      message = { ...message, role: own.role ?? message.role, text: own.text, display_kind: null }
      text = own.text
    }

    if (message.display_kind === 'hidden') {
      continue
    }

    if (message.role === 'user') {
      if (!text.trim()) {
        continue
      }

      // Helpers finished: the gateway's completion message, never a bubble of the user's.
      if (isHelperNotice({ ...message, text })) {
        const notice = helperNotice(message, text)

        closeTurn()
        items.push({ kind: 'user', text: notice.title, at, notice })
        continue
      }

      const followup = message.display_kind === 'steer'
      if (!followup) {
        closeTurn()
      }
      items.push({ kind: 'user', text, at, followup })
    } else if (message.role === 'assistant') {
      agentSinceUser = true

      const thought = storedThought(message, shown)

      if (thought) {
        items.push({ kind: 'thought', open: false, held: true, text: thought, at })
      }

      if (text.trim()) {
        items.push({ kind: 'assistant', open: false, text, at })
      }

      for (const call of Array.isArray(message.tool_calls) ? message.tool_calls : []) {
        const id = call?.id ?? null
        const name = call?.function?.name ?? call?.name
        const steps = unwrapCalls(id, name, call?.function?.arguments ?? call?.args).map(inner => addTool(inner, at))

        if (id) {
          tools.set(id, { name, steps, finished: new Set() })
        }
      }
    } else if (message.role === 'tool') {
      agentSinceUser = true
      const id = message.tool_call_id ?? null
      const name = message.name ?? message.tool_name
      const pending = tools.get(id)
      const calls = unwrapCalls(id, name, message.args)
      const payload = text || message.content
      const result = toolResultObject(payload)
      const failed = toolFailed({ result })
      const exactCall = calls.length === 1 && (!pending || pending.steps.length === 1)
      // A raw result can retain the wrapper's name and omit its arguments, including on validation errors.
      const outerResult = pending?.name === 'tool_call' && calls.length === 1 && ['tool_call', 'tool'].includes(calls[0].name)
      let steps

      if (outerResult && (exactCall || failed)) {
        steps = pending.steps.filter(step => !pending.finished.has(step))
      } else {
        // A compact row can stand alone or describe a single member of the original batch.
        steps = calls.map((inner, index) => {
          const step = matchingStep(pending, inner, index, calls.length) ?? addTool(inner, at)

          step.args = step.args ?? stepArgs(inner.args)

          return step
        })
      }

      for (const step of steps) {
        step.finishedAt = at

        if (at && step.startedAt) {
          step.duration = Math.max(0, (at - step.startedAt) / 1000)
        }

        if (exactCall && typeof id === 'string' && timestamp !== null) {
          step.resultCall = { id, timestamp }
        }

        if (payload) {
          step.info = stepInfo(step.name, payload, exactCall) ?? step.info

          if (failed) {
            step.state = 'failed'
          } else if (step.state === 'unknown' && (step.info?.buildRef || result?.ok === true || result?.structuredContent?.success === true)) {
            step.state = 'done'
          }
        }

        if (pending?.steps.includes(step)) {
          pending.finished.add(step)
        }
      }

      if (pending && (outerResult || pending.finished.size === pending.steps.length)) {
        tools.delete(id)
      }
    }

    if (at) {
      lastAt = at
    }
  }

  // Compactions newer than every row read (a gateway that leaves the summary rows out lists none at their time).
  items.push(...compacted.map(entry => ({ kind: 'compaction', ...entry })))

  if (running) {
    // The running turn's calls without a result yet still run: live, their result settles the same step.
    for (const [callId, { steps, finished }] of tools) {
      for (const step of steps.filter(entry => !finished.has(entry))) {
        Object.assign(step, { state: 'running', callId, turn: null })
      }
    }
  } else {
    closeTurn()
  }

  return items
}
