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
 *  `exchanges`: each step also keeps what it sent and what came back whole (`sent`, `returned`) and the model's call
 *  it came in (`call`: `<n>:<id>`, the call id's nth use; `member`: its place among a wrapped call's), for a reader
 *  that shows them; a chat kept in the page's memory leaves them out. `modelCalls`: each assistant message, one model call, is also a `call` item with its number
 *  and the seconds since the message just before it (`took`, null where either has no time), for raw messages that
 *  keep every call. */
export function historyItems(messages, running = false, display = null, exchanges = false, modelCalls = false) {
  const items = []
  const shown = displayRows(display)
  const tools = new Map()
  let agentSinceUser = false
  let lastAt = null
  let stepCount = 0
  let callCount = 0
  let previousAt = null
  const used = exchanges ? new Map() : null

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
  const addTool = (call, at, outer, occurrence, member) => {
    const tool = { id: `history-${stepCount++}`, gatewayId: call.id, name: call.name, args: stepArgs(call.args), report: reportOf(call.name, call.args), state: call.name === ROM_BUILD_TOOL ? 'unknown' : 'done', startedAt: at }
    const last = items[items.length - 1]

    if (exchanges) {
      Object.assign(tool, { sent: call.args, call: `${occurrence}:${outer}`, member })
    }

    if (last?.kind === 'tools') {
      last.tools.push(tool)
    } else {
      items.push({ kind: 'tools', tools: [tool] })
    }

    return tool
  }

  for (const message of Array.isArray(messages) ? messages : []) {
    if (!message || message.display_kind === 'hidden') {
      continue
    }

    const text = messageText(message)
    const timestamp = Number.isFinite(message.timestamp) && message.timestamp > 0 ? message.timestamp : null
    const at = timestamp === null ? null : timestamp * 1000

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

      if (modelCalls) {
        items.push({ kind: 'call', number: ++callCount, at, took: at && previousAt ? (at - previousAt) / 1000 : null })
      }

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
        const occurrence = used?.get(id) ?? 0
        const steps = unwrapCalls(id, name, call?.function?.arguments ?? call?.args).map((inner, member) => addTool(inner, at, id, occurrence, member))

        used?.set(id, occurrence + 1)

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
          const step = matchingStep(pending, inner, index, calls.length) ?? addTool(inner, at, id, (used?.get(id) ?? 0) - 1)

          step.args = step.args ?? stepArgs(inner.args)

          if (exchanges) {
            step.sent = step.sent ?? inner.args
          }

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
          if (exchanges) {
            step.returned = payload
          }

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

    if (modelCalls) {
      previousAt = at
    }
  }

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
