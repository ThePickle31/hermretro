// A turn's helpers as the Build chat shows them: one group for the turn, with one helper for each task of each of its
// `delegate_task` spawns. A helper reads, newest first: its live state (`chat.helpers`, from the events and the
// roster), the gateway's completion messages, the spawn's own result. A spawn nothing is known about beyond its
// arguments keeps its plain step row (an older Hermes).
import { DELEGATE_TOOL } from '#app/tools.js'
import { noticedTask, noticesOf } from '#pages/build/chat/helpers.js'

const spawns = tool => tool.name === DELEGATE_TOOL && (!tool.args?.action || tool.args.action === 'spawn')
const spawnSteps = turn => turn.items.flatMap(item => (item.kind === 'tools' ? item.tools.filter(spawns) : []))
const plain = value => String(value ?? '').replace(/\s+/g, ' ').trim()
// A step's goals are kept to 400 characters (chat/steps.js).
const sameGoal = (a, b) => Boolean(plain(a)) && plain(a).slice(0, 400) === plain(b).slice(0, 400)

/** The helper as a row shows it. `found` is its live state, `task` the completions' word on it, `result` what the
 *  spawn returned, `id` its subagent id as the spawn named it, `origin` the spawn's task it is (`spawnHelpers`).
 *  `waited`: the spawn's step still runs (the agent waits on it). */
function helperOf(key, index, goal, { found = null, task = null, result = null, id = null, origin = null, tool = {} }) {
  const status = found && found.status !== 'working'
    ? found.status
    : task?.status ?? result?.status ?? (found || tool.state === 'running' ? 'working' : 'unknown')

  return {
    key,
    index,
    origin,
    id: found?.id ?? id,
    title: plain(goal || found?.goal).split(/(?<=[.!?])\s/)[0] || `Helper ${index + 1}`,
    goal: found?.goal || goal,
    model: found?.model ?? result?.model ?? null,
    status,
    activity: status === 'working' ? (found?.activity ?? null) : null,
    summary: found?.summary ?? task?.summary ?? result?.summary ?? null,
    tail: found?.tail ?? [],
    startedAt: found?.startedAt ?? tool.startedAt ?? null,
    endedAt: found?.endedAt ?? null,
    duration: found?.duration ?? task?.duration ?? result?.duration ?? null,
    waited: tool.state === 'running',
    live: Boolean(found),
    noticed: Boolean(task)
  }
}

/** One spawn's helpers, keyed by its step (so a helper keeps its key when the spawn's result comes), or null when
 *  nothing is known about them. `named` is the subagent ids the conversation's spawns named, each its own task's only.
 *  Each helper's `origin` is its task as neither a reconnect nor Hermes trimming older history changes: the spawn's
 *  delegation id (once its result names one), the gateway's id for its call (a live step's id, a history step's
 *  `gatewayId`), its task index and goal. */
function spawnHelpers(tool, { live, claimed, named, notices }) {
  const delegation = tool.info?.helpers ?? null
  const ids = new Set([delegation?.delegationId, ...(delegation?.units.map(unit => unit.delegationId) ?? [])].filter(Boolean))
  const goals = tool.args?.goals?.length ? tool.args.goals : tool.args?.goal ? [tool.args.goal] : (delegation?.goals ?? [])
  const count = Math.max(goals.length, delegation?.results.length ?? 0, delegation?.subagentIds.length ?? 0)
  const delegationId = delegation?.delegationId ?? null
  const callId = tool.gatewayId ?? tool.id
  const helpers = []

  for (let index = 0; index < count; index++) {
    const refused = delegation?.refused.find(entry => entry.index === index) ?? null
    const result = delegation?.results.find(entry => entry.index === index) ?? refused
    const id = delegation?.subagentIds[index] ?? result?.subagentId ?? null
    const goal = goals[index] ?? ''
    // By id when the spawn named it; else, never a helper another task was named for, its delegation's task (a roster
    // row has no task index: by goal), else the goal of a spawn still starting. A refused task started none.
    const matches = helper => (id
      ? helper.id === id
      : !named.has(helper.id) && (ids.size
        ? ids.has(helper.delegationId) && (helper.taskIndex == null ? sameGoal(helper.goal, goal) : helper.taskIndex === index)
        : (helper.taskIndex == null || helper.taskIndex === index) && sameGoal(helper.goal, goal)))
    const found = refused ? null : (live.find(helper => !claimed.has(helper.id) && matches(helper)) ?? null)

    if (found) {
      claimed.add(found.id)
    }

    const task = delegation ? noticedTask(notices, delegation, index) : null

    const origin = { delegationId, callId, index, goal }

    helpers.push(helperOf(`${tool.id}:${index}`, index, goal, { found, task, result, id, origin, tool }))
  }

  const known = Boolean(delegation) || helpers.some(helper => helper.live || helper.noticed)

  return known && helpers.length ? { stepId: tool.id, ids, delegation, helpers } : null
}

/** The helper a completion is about: the first task it names (an early failure names one), else its unit's first. */
function noticedHelper(spawnsOf, notice) {
  const spawn = spawnsOf.find(entry => entry.ids.has(notice.delegationId))
  const index = notice.tasks[0]?.index ?? spawn?.delegation?.units.find(unit => unit.delegationId === notice.delegationId)?.indexes[0] ?? 0

  return spawn?.helpers.find(helper => helper.index === index) ?? null
}

/** The subagent ids the spawns' results named (by task). */
function namedIds(turns) {
  const named = turns.flatMap(spawnSteps).flatMap(tool => {
    const delegation = tool.info?.helpers

    return delegation ? [...delegation.subagentIds, ...delegation.results.map(result => result.subagentId)] : []
  })

  return new Set(named.filter(Boolean))
}

/** Turn key → `{ key, helpers, stepIds, notice }`: the turn's helpers in one group (every spawn's, oldest first), the
 *  spawn steps they stand for, and for a turn a completion opened, that completion with the helper it is about. Only
 *  turns with helpers or a completion are in the map. */
export function helperGroups(turns, helpers = {}) {
  // Top-level helpers only: a helper's own helpers are part of its work.
  const live = Object.values(helpers ?? {}).filter(helper => !helper.parentId || !helpers[helper.parentId])
  const join = { live, claimed: new Set(), named: namedIds(turns), notices: noticesOf(turns.map(turn => turn.user).filter(Boolean)) }
  const spawnsByTurn = new Map()

  // Newest first: a live helper belongs to the latest spawn that matches it.
  for (const turn of [...turns].reverse()) {
    const found = spawnSteps(turn)
      .reverse()
      .map(tool => spawnHelpers(tool, join))
      .filter(Boolean)
      .reverse()

    if (found.length) {
      spawnsByTurn.set(turn.key, found)
    }
  }

  const allSpawns = [...spawnsByTurn.values()].flat()
  // Helpers no step of the conversation names (a roster read after the spawn's turn scrolled away): on the last turn.
  const stray = live.filter(helper => !join.claimed.has(helper.id)).map((helper, index) => helperOf(`stray:${helper.id}`, index, helper.goal, { found: helper }))
  const byTurn = new Map()

  for (const turn of turns) {
    const own = spawnsByTurn.get(turn.key) ?? []
    const turnHelpers = [...own.flatMap(spawn => spawn.helpers), ...(turn === turns.at(-1) ? stray : [])]
    const notice = turn.user?.notice ? { ...turn.user.notice, helper: noticedHelper(allSpawns, turn.user.notice) } : null

    if (turnHelpers.length || notice) {
      byTurn.set(turn.key, { key: turn.key, helpers: turnHelpers, stepIds: own.map(spawn => spawn.stepId), notice })
    }
  }

  return byTurn
}

// The same task of the same spawn: by its delegation id when both know it (a spawn picked before its result came
// does not), else by the gateway's id for its call; its goal tells apart a call id a provider used again.
const sameOrigin = (a, b) =>
  a.index === b.index && a.goal === b.goal && (a.delegationId && b.delegationId ? a.delegationId === b.delegationId : a.callId === b.callId)

/** The one helper picked (`{ id, origin }`, as the panel keeps it) in what `helperGroups` returned, or null: a helper
 *  picked with a subagent id is the row with that id; one picked without (a refused task, a task not yet named) is the
 *  one row of its origin. A helper that cannot be told is none, never another helper. Its row, its panel, the panel's
 *  Stop and the completion row's opener all use this one row. */
export function findHelper(byTurn, picked) {
  const rows = [...byTurn.values()].flatMap(group => group.helpers)

  if (picked?.id) {
    return rows.find(helper => helper.id === picked.id) ?? null
  }

  const matches = picked?.origin ? rows.filter(helper => helper.origin && sameOrigin(helper.origin, picked.origin)) : []

  return matches.length === 1 ? matches[0] : null
}

/** A turn's parts without the spawn steps its helpers stand for. */
export function withoutHelperSteps(parts, stepIds) {
  const grouped = new Set(stepIds)

  if (!grouped.size) {
    return parts
  }

  const entries = parts.entries.filter(entry => entry.type !== 'step' || !grouped.has(entry.tool.id))
  const steps = parts.steps.filter(tool => !grouped.has(tool.id))

  return { ...parts, entries, steps, running: steps.find(tool => tool.state === 'running') ?? null }
}
