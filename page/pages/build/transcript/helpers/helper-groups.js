// A turn's helpers as the Build chat shows them: one group for the turn, with one helper for each task of each of its
// `delegate_task` spawns. A helper reads, newest first: its live state (`chat.helpers`, from the events and the
// roster), the gateway's completion messages, the spawn's own result. A spawn nothing is known about beyond its
// arguments keeps its plain step row (an older Hermes).
import { DELEGATE_TOOL } from '#app/tools.js'
import { noticedTask, noticesOf } from '#pages/build/chat/helpers.js'

const spawns = tool => tool.name === DELEGATE_TOOL && (!tool.args?.action || tool.args.action === 'spawn')
const plain = value => String(value ?? '').replace(/\s+/g, ' ').trim()
// A step's goals are kept to 400 characters (chat/steps.js).
const sameGoal = (a, b) => Boolean(plain(a)) && plain(a).slice(0, 400) === plain(b).slice(0, 400)

/** The helper as a row shows it. `found` is its live state, `task` the completions' word on it, `result` what the
 *  spawn returned, `id` its subagent id as the spawn named it. `waited`: the spawn's step still runs (the agent waits
 *  on it). */
function helperOf(key, index, goal, { found = null, task = null, result = null, id = null, tool = {} }) {
  const status = found && found.status !== 'working'
    ? found.status
    : task?.status ?? result?.status ?? (found || tool.state === 'running' ? 'working' : 'unknown')

  return {
    key,
    index,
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
 *  nothing is known about them. */
function spawnHelpers(tool, live, claimed, notices) {
  const delegation = tool.info?.helpers ?? null
  const ids = new Set([delegation?.delegationId, ...(delegation?.units.map(unit => unit.delegationId) ?? [])].filter(Boolean))
  const goals = tool.args?.goals?.length ? tool.args.goals : tool.args?.goal ? [tool.args.goal] : (delegation?.goals ?? [])
  const count = Math.max(goals.length, delegation?.results.length ?? 0, delegation?.subagentIds.length ?? 0)
  const helpers = []

  for (let index = 0; index < count; index++) {
    const result = delegation?.results.find(entry => entry.index === index) ?? delegation?.refused.find(entry => entry.index === index) ?? null
    const id = delegation?.subagentIds[index] ?? result?.subagentId ?? null
    const goal = goals[index] ?? ''
    // By id when the spawn named it; else its delegation's task (a roster row has no task index: by goal), else the
    // goal of a spawn still starting.
    const matches = helper => (id
      ? helper.id === id
      : ids.size
        ? ids.has(helper.delegationId) && (helper.taskIndex == null ? sameGoal(helper.goal, goal) : helper.taskIndex === index)
        : (helper.taskIndex == null || helper.taskIndex === index) && sameGoal(helper.goal, goal))
    const found = live.find(helper => !claimed.has(helper.id) && matches(helper)) ?? null

    if (found) {
      claimed.add(found.id)
    }

    const task = delegation ? noticedTask(notices, delegation, index) : null

    helpers.push(helperOf(`${tool.id}:${index}`, index, goal, { found, task, result, id, tool }))
  }

  const known = Boolean(delegation) || helpers.some(helper => helper.live || helper.noticed)

  return known && helpers.length ? { stepId: tool.id, ids, delegation, helpers } : null
}

/** The helper a completion is about: the first task it names (an early failure names one), else its unit's first. */
function noticedKey(spawnsOf, notice) {
  const spawn = spawnsOf.find(entry => entry.ids.has(notice.delegationId))
  const index = notice.tasks[0]?.index ?? spawn?.delegation?.units.find(unit => unit.delegationId === notice.delegationId)?.indexes[0] ?? 0

  return spawn?.helpers.find(helper => helper.index === index)?.key ?? null
}

/** Turn key → `{ key, helpers, stepIds, notice }`: the turn's helpers in one group (every spawn's, oldest first), the
 *  spawn steps they stand for, and for a turn a completion opened, that completion with the key of the helper it is
 *  about. Only turns with helpers or a completion are in the map. */
export function helperGroups(turns, helpers = {}) {
  // Top-level helpers only: a helper's own helpers are part of its work.
  const live = Object.values(helpers ?? {}).filter(helper => !helper.parentId || !helpers[helper.parentId])
  const notices = noticesOf(turns.map(turn => turn.user).filter(Boolean))
  const claimed = new Set()
  const spawnsByTurn = new Map()

  // Newest first: a live helper belongs to the latest spawn that matches it.
  for (const turn of [...turns].reverse()) {
    const found = turn.items
      .flatMap(item => (item.kind === 'tools' ? item.tools.filter(spawns) : []))
      .reverse()
      .map(tool => spawnHelpers(tool, live, claimed, notices))
      .filter(Boolean)
      .reverse()

    if (found.length) {
      spawnsByTurn.set(turn.key, found)
    }
  }

  const allSpawns = [...spawnsByTurn.values()].flat()
  // Helpers no step of the conversation names (a roster read after the spawn's turn scrolled away): on the last turn.
  const stray = live.filter(helper => !claimed.has(helper.id)).map((helper, index) => helperOf(`stray:${helper.id}`, index, helper.goal, { found: helper }))
  const byTurn = new Map()

  for (const turn of turns) {
    const own = spawnsByTurn.get(turn.key) ?? []
    const turnHelpers = [...own.flatMap(spawn => spawn.helpers), ...(turn === turns.at(-1) ? stray : [])]
    const notice = turn.user?.notice ? { ...turn.user.notice, key: noticedKey(allSpawns, turn.user.notice) } : null

    if (turnHelpers.length || notice) {
      byTurn.set(turn.key, { key: turn.key, helpers: turnHelpers, stepIds: own.map(spawn => spawn.stepId), notice })
    }
  }

  return byTurn
}

/** A helper by its key, in what `helperGroups` returned. */
export function findHelper(byTurn, key) {
  for (const { helpers } of byTurn.values()) {
    const helper = helpers.find(entry => entry.key === key)

    if (helper) {
      return helper
    }
  }

  return null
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
