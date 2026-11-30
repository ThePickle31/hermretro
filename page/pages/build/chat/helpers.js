// Helpers: the sub-agents a turn's agent hands tasks to (Hermes's `delegate_task`), as the Build chat holds them.
// Live, from the parent session's `subagent.*` events and its `subagent.list` roster (`chat.helpers`, by subagent id);
// from history, from the `delegate_task` step's own result and the gateway's completion message.

// The parent session's events about its helpers (Hermes's `tools/delegate_tool_progress.py` relay; `subagent.text`
// never reaches the parent).
export const HELPER_EVENTS = [
  'subagent.spawn_requested', 'subagent.start', 'subagent.tool', 'subagent.thinking', 'subagent.progress', 'subagent.complete'
]
// The completion Hermes injects as a user-role turn when background helpers finish.
export const HELPER_NOTICE_KIND = 'async_delegation_complete'
const NOTICE_PREFIX = '[ASYNC DELEGATION'
// Helpers kept per conversation, and output lines kept per helper.
const MAX_HELPERS = 60
const MAX_TAIL = 4

const text = value => (typeof value === 'string' ? value : '')
const number = value => (typeof value === 'number' && Number.isFinite(value) ? value : null)
const oneLine = (value, max = 220) => {
  const line = text(value).replace(/\s+/g, ' ').trim()

  return line.length > max ? `${line.slice(0, max - 1)}…` : line
}

/** Hermes's status → working, done, failed or stopped. A completion is terminal whatever it says. */
export function helperStatus(status, complete = false) {
  if (status === 'completed' || status === 'success') {
    return 'done'
  }

  if (['interrupted', 'cancelled', 'canceled'].includes(status)) {
    return 'stopped'
  }

  if (complete || ['failed', 'error', 'timeout', 'rejected', 'stalled'].includes(status)) {
    return 'failed'
  }

  return 'working'
}

const settled = helper => helper.status !== 'working'

function withTail(tail, entry) {
  const last = tail.at(-1)

  return last && last.name === entry.name && last.text === entry.text ? tail : [...tail, entry].slice(-MAX_TAIL)
}

/** One `subagent.*` event into the conversation's helpers (keyed by subagent id). A settled helper stays settled. */
export function reduceHelpers(helpers = {}, event, now = Date.now()) {
  const payload = event.payload ?? {}
  const id = text(payload.subagent_id)

  if (!id) {
    return helpers
  }

  const known = helpers[id]
  const starts = event.type === 'subagent.spawn_requested' || event.type === 'subagent.start'

  if ((!known && !starts && event.type !== 'subagent.complete') || (known && settled(known))) {
    return helpers
  }

  const complete = event.type === 'subagent.complete'
  const status = complete ? helperStatus(text(payload.status), true) : 'working'
  const tool = event.type === 'subagent.tool' && text(payload.tool_name) ? { name: payload.tool_name, text: oneLine(payload.tool_preview ?? payload.text, 160) } : null
  const said = (event.type === 'subagent.thinking' || event.type === 'subagent.progress') && oneLine(payload.text) ? { text: oneLine(payload.text) } : null
  const duration = number(payload.duration_seconds)
  const next = {
    id,
    parentId: text(payload.parent_id) || known?.parentId || null,
    depth: number(payload.depth) ?? known?.depth ?? 1,
    goal: text(payload.goal) || known?.goal || '',
    model: text(payload.model) || known?.model || null,
    delegationId: text(payload.delegation_id) || known?.delegationId || null,
    childSession: text(payload.child_session_id) || known?.childSession || null,
    taskIndex: number(payload.task_index) ?? known?.taskIndex ?? 0,
    taskCount: number(payload.task_count) ?? known?.taskCount ?? 1,
    status,
    // The latest thing it did (a tool, else what it said) while it works; its summary once it is done.
    activity: tool ?? (said && !known?.activity?.name ? said : known?.activity ?? null),
    tail: tool ? withTail(known?.tail ?? [], tool) : (known?.tail ?? []),
    summary: complete ? oneLine(payload.summary || payload.text, 400) || null : null,
    startedAt: known?.startedAt ?? now,
    endedAt: complete ? now : null,
    duration: complete ? duration : null
  }
  const all = { ...helpers, [id]: next }
  const ids = Object.keys(all)

  // A long conversation keeps its newest helpers.
  for (const old of ids.slice(0, Math.max(0, ids.length - MAX_HELPERS))) {
    delete all[old]
  }

  return all
}

/** The `subagent.list` roster folded in (the page opened or reconnected while helpers run): a row adds or refreshes a
 *  running helper; one the events already settled stays as it is. */
export function rosterHelpers(helpers = {}, rows = [], now = Date.now()) {
  let next = helpers

  for (const row of Array.isArray(rows) ? rows : []) {
    const id = text(row?.subagent_id)
    const known = next[id]

    if (!id || (known && settled(known))) {
      continue
    }

    const status = helperStatus(text(row.status))
    const started = number(row.started_at)
    const last = text(row.last_tool)

    next = {
      ...next,
      [id]: {
        tail: [],
        activity: last ? { name: last, text: '' } : null,
        summary: null,
        endedAt: status === 'working' ? null : now,
        duration: null,
        ...known,
        id,
        parentId: text(row.parent_id) || known?.parentId || null,
        depth: number(row.depth) ?? known?.depth ?? 1,
        goal: text(row.goal) || known?.goal || '',
        model: text(row.model) || known?.model || null,
        delegationId: text(row.delegation_id) || known?.delegationId || null,
        childSession: text(row.child_session_id) || known?.childSession || null,
        taskIndex: known?.taskIndex ?? null,
        taskCount: known?.taskCount ?? null,
        status,
        startedAt: started ? started * 1000 : (known?.startedAt ?? now)
      }
    }
  }

  return next
}

/** What a `delegate_task` spawn returned: its delegation id, goals, helper ids and (when it waited for them) each
 *  helper's outcome. Null for anything else (a control action, a refusal). */
export function delegationOf(result) {
  if (!result || typeof result !== 'object') {
    return null
  }

  const results = Array.isArray(result.results) ? result.results.filter(entry => entry && typeof entry === 'object') : []
  const delegationId = text(result.delegation_id) || null

  if (!delegationId && !results.length) {
    return null
  }

  return {
    delegationId,
    goals: Array.isArray(result.goals) ? result.goals.map(goal => oneLine(goal, 400)) : [],
    subagentIds: Array.isArray(result.subagent_ids) ? result.subagent_ids.map(id => text(id) || null) : [],
    results: results.map((entry, position) => ({
      index: number(entry.task_index) ?? position,
      status: helperStatus(text(entry.status) || (entry.error ? 'failed' : 'completed'), true),
      summary: oneLine(entry.summary || entry.error, 400) || null,
      duration: number(entry.duration_seconds),
      subagentId: text(entry.subagent_id) || null,
      model: text(entry.model) || null
    }))
  }
}

// The display text's outcome label (Hermes's `async_delegation_display_text`) → a helper status.
const NOTICE_OUTCOMES = { Completed: 'done', Incomplete: 'done', Cancelled: 'stopped', Interrupted: 'stopped' }
const NOTICE_TITLE = /^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/
// One task's block in a batch completion, and its status.
const TASK_HEADER = /^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm

function metadataOf(message) {
  const value = message?.display_metadata

  if (typeof value === 'string') {
    try {
      return JSON.parse(value) ?? {}
    } catch {
      return {}
    }
  }

  return value && typeof value === 'object' ? value : {}
}

/** Each task's outcome in a completion's model text (a batch names every task; a single one has one result). */
function noticeTasks(body) {
  if (body.startsWith(`${NOTICE_PREFIX} BATCH COMPLETE`)) {
    const headers = [...body.matchAll(TASK_HEADER)]

    return headers.map((match, position) => {
      const end = headers[position + 1]?.index ?? body.length
      const result = body.slice(match.index + match[0].length, end).replace(/\nFull live transcript[^\n]*/g, '')

      const seconds = /, ([\d.]+)s(?:,|\) ---)/.exec(match[0])?.[1]

      return { index: Number(match[1]) - 1, status: helperStatus(match[2], true), summary: oneLine(result, 400) || null, duration: seconds ? Number(seconds) : null }
    })
  }

  const status = /^Status: ([a-z_]+)/m.exec(body)?.[1]
  // One task of a batch still running failed early ("…, task 2/3]"): its error is its line.
  const task = /^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.exec(body)?.[1]
  const result = task ? (/^Error: (.*)$/m.exec(body)?.[1] ?? '') : (/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(body)?.[1] ?? '')
  const seconds = /Duration: ([\d.]+)s/.exec(body)?.[1]

  return status ? [{ index: task ? Number(task) - 1 : 0, status: helperStatus(status, true), summary: oneLine(result, 400) || null, duration: seconds ? Number(seconds) : null }] : []
}

/** Whether a user-role row or a waiting message is the gateway's helper completion (never the user's words). */
export function isHelperNotice(message) {
  return message?.display_kind === HELPER_NOTICE_KIND || text(message?.text ?? message?.content).startsWith(NOTICE_PREFIX)
}

/** The completion as the Build chat shows it: `{ delegationId, title, outcome, line, count, tasks }`. From a stored
 *  row (`display_kind`, `display_metadata`, the model text as `content`) or a live `message.start` (`display_text`,
 *  `text`). */
export function helperNotice(message, body = text(message?.text) || text(message?.content)) {
  const metadata = metadataOf(message)
  const display = text(message?.display_text) || text(metadata.display_text)
  const named = NOTICE_TITLE.exec(display.trim())
  const tasks = noticeTasks(body)
  const count = number(metadata.task_count) ?? (tasks.length || 1)
  const failed = number(metadata.failed_count) ?? tasks.filter(task => task.status === 'failed').length
  // "Finished with Issues": some failed, some did not.
  const mixed = failed < count ? 'done' : 'failed'
  const outcome = named ? (NOTICE_OUTCOMES[named[1]] ?? (/Issues/.test(named[1]) ? mixed : 'failed')) : tasks.length ? mixed : 'done'

  return {
    delegationId: text(metadata.delegation_id) || /^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(body)?.[1]?.trim() || null,
    title: oneLine(named?.[2] ?? /^Original goal: (.*)$/m.exec(body)?.[1] ?? '', 200),
    outcome,
    line: count === 1 ? (tasks[0]?.summary ?? null) : null,
    count,
    tasks
  }
}
