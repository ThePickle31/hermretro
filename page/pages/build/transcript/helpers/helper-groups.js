// A turn's helpers as the Build chat shows them: one group for each `delegate_task` spawn of the turn, with one
// helper for each of its tasks. A helper reads, newest first: its live state (`chat.helpers`, from the events and
// the roster), the gateway's completion message, the spawn's own result. A spawn nothing is known about beyond its
// arguments keeps its plain step row (an older Hermes).
import { DELEGATE_TOOL } from '#app/tools.js'

const spawns = tool => tool.name === DELEGATE_TOOL && (!tool.args?.action || tool.args.action === 'spawn')
const plain = value => String(value ?? '').replace(/\s+/g, ' ').trim()
// A step's goals are kept to 400 characters (chat/steps.js).
const sameGoal = (a, b) => Boolean(plain(a)) && plain(a).slice(0, 400) === plain(b).slice(0, 400)

/** The helper as a row shows it. `found` is its live state, `task` the completion's word on it, `result` what the
 *  spawn returned, `id` its subagent id as the spawn named it. */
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
    live: Boolean(found),
    noticed: Boolean(task)
  }
}

function spawnGroup(tool, live, claimed, notices) {
  const delegation = tool.info?.helpers ?? null
  const delegationId = delegation?.delegationId ?? null
  const goals = tool.args?.goals?.length ? tool.args.goals : tool.args?.goal ? [tool.args.goal] : (delegation?.goals ?? [])
  const notice = delegationId ? notices.get(delegationId) : null
  const count = Math.max(goals.length, delegation?.results.length ?? 0, delegation?.subagentIds.length ?? 0)
  const key = delegationId ?? tool.id
  const helpers = []

  for (let index = 0; index < count; index++) {
    const result = delegation?.results.find(entry => entry.index === index) ?? null
    const id = delegation?.subagentIds[index] ?? result?.subagentId ?? null
    const goal = goals[index] ?? ''
    // By id when the spawn named it; else its delegation's task (a roster row has no task index: by goal), else the
    // goal of a spawn still starting.
    const matches = helper => (id
      ? helper.id === id
      : delegationId
        ? helper.delegationId === delegationId && (helper.taskIndex == null ? sameGoal(helper.goal, goal) : helper.taskIndex === index)
        : (helper.taskIndex == null || helper.taskIndex === index) && sameGoal(helper.goal, goal))
    const found = live.find(helper => !claimed.has(helper.id) && matches(helper)) ?? null

    if (found) {
      claimed.add(found.id)
    }

    const task = notice?.tasks.find(entry => entry.index === index) ?? null

    helpers.push(helperOf(`${key}:${index}`, index, goal, { found, task, result, id, tool }))
  }

  const known = Boolean(delegation) || helpers.some(helper => helper.live || helper.noticed)

  return known && helpers.length ? { key, stepId: tool.id, stepRunning: tool.state === 'running', delegationId, helpers } : null
}

/** Helpers no step of the conversation names (a roster read after the spawn's turn scrolled away): one group per
 *  delegation, on the last turn. */
function strayGroups(live, claimed) {
  const groups = new Map()

  for (const helper of live) {
    if (claimed.has(helper.id)) {
      continue
    }

    const key = helper.delegationId ?? 'helpers'
    const group = groups.get(key) ?? { key, stepId: null, stepRunning: false, delegationId: helper.delegationId, helpers: [] }
    const index = group.helpers.length

    group.helpers.push(helperOf(`${key}:${index}`, index, helper.goal, { found: helper }))
    groups.set(key, group)
  }

  return [...groups.values()]
}

/** Turn key → `{ groups, notice }`: the turn's helper groups, and for a turn the completion opened, the notice with
 *  the key of the helper it is about (the first of its delegation). Only turns with either are in the map. */
export function helperGroups(turns, helpers = {}) {
  // Top-level helpers only: a helper's own helpers are part of its work.
  const live = Object.values(helpers ?? {}).filter(helper => !helper.parentId || !helpers[helper.parentId])
  const notices = new Map(turns.filter(turn => turn.user?.notice?.delegationId).map(turn => [turn.user.notice.delegationId, turn.user.notice]))
  const claimed = new Set()
  const byTurn = new Map()

  // Newest first: a live helper belongs to the latest spawn that matches it.
  for (const turn of [...turns].reverse()) {
    const groups = turn.items
      .flatMap(item => (item.kind === 'tools' ? item.tools.filter(spawns) : []))
      .reverse()
      .map(tool => spawnGroup(tool, live, claimed, notices))
      .filter(Boolean)
      .reverse()

    if (groups.length) {
      byTurn.set(turn.key, { groups, notice: null })
    }
  }

  const stray = strayGroups(live, claimed)
  const last = turns.at(-1)

  if (stray.length && last) {
    byTurn.set(last.key, { groups: [...(byTurn.get(last.key)?.groups ?? []), ...stray], notice: null })
  }

  for (const turn of turns) {
    const notice = turn.user?.notice

    if (notice) {
      const group = [...byTurn.values()].flatMap(entry => entry.groups).find(entry => entry.delegationId && entry.delegationId === notice.delegationId)

      byTurn.set(turn.key, { groups: byTurn.get(turn.key)?.groups ?? [], notice: { ...notice, key: group?.helpers[0]?.key ?? null } })
    }
  }

  return byTurn
}

/** A helper by its key, in what `helperGroups` returned. */
export function findHelper(byTurn, key) {
  for (const { groups } of byTurn.values()) {
    for (const group of groups) {
      const helper = group.helpers.find(entry => entry.key === key)

      if (helper) {
        return helper
      }
    }
  }

  return null
}

/** A turn's parts without the spawn steps its helper groups stand for. */
export function withoutHelperSteps(parts, groups) {
  const grouped = new Set(groups.map(group => group.stepId).filter(Boolean))

  if (!grouped.size) {
    return parts
  }

  const entries = parts.entries.filter(entry => entry.type !== 'step' || !grouped.has(entry.tool.id))
  const steps = parts.steps.filter(tool => !grouped.has(tool.id))

  return { ...parts, entries, steps, running: steps.find(tool => tool.state === 'running') ?? null }
}
