// Which helper the open panel shows: findHelper in page/pages/build/transcript/helpers/helper-groups.js, over what
// openHelperPanel (page/pages/build/chat/store.js) keeps. Run alone: node tests/page/build-helper-pick.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { rosterHelpers } = await import('#pages/build/chat/helpers.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { reduceChat } = await import('#pages/build/chat/reducer.js')
const { BUILD_HELPER_PANEL, openHelperPanel } = await import('#pages/build/chat/store.js')
const { findHelper, helperGroups } = await import('#pages/build/transcript/helpers/helper-groups.js')
const { deriveTurns } = await import('#pages/build/transcript/turns.js')

const GOALS = ['Draw the lantern room and cover', 'Write the three letters', 'Compose the lighthouse tune']
const dispatched = { status: 'dispatched', mode: 'background', count: 3, delegation_id: 'dl-1', goals: GOALS, subagent_ids: ['sa-0', 'sa-1', 'sa-2'] }
const refusedFirst = { ...dispatched, count: 1, goals: [GOALS[1], GOALS[1]], subagent_ids: ['sa-1'], refused: [{ task_index: 0, status: 'error', error: 'No route for this model' }] }
const twice = { tasks: [{ goal: GOALS[1] }, { goal: GOALS[1] }] }
const toolCall = (id, name, args) => ({ id, function: { name, arguments: JSON.stringify(args) } })
// One turn of a spawn: its call and (when it returned) its result.
const spawnTurn = (n, callId, args, result) => [
  { role: 'user', content: `Part ${n} of the lighthouse game`, timestamp: n * 10 },
  { role: 'assistant', content: '', timestamp: n * 10 + 1, tool_calls: [toolCall(callId, 'delegate_task', args)] },
  ...(result ? [{ role: 'tool', tool_call_id: callId, content: JSON.stringify(result), timestamp: n * 10 + 2 }] : [])
]
const groupsOf = (items, helpers = {}) => helperGroups(deriveTurns(items), helpers)
const rows = byTurn => [...byTurn.values()].flatMap(group => group.helpers)
// What the panel keeps when a helper is opened.
const pick = helper => {
  openHelperPanel('st-1', helper)
  return BUILD_HELPER_PANEL.get()
}
const said = helper => helper && [helper.id, helper.status, helper.summary]

test('the open panel’s helper is found again when the transcript is read again (a reconnect)', () => {
  const live = result => {
    let chat = { items: [{ kind: 'user', text: 'Part 1 of the lighthouse game', at: 10 }], busy: false, segments: {} }

    chat = reduceChat(chat, { type: 'message.start', payload: { turn_id: 'T1' } })
    chat = reduceChat(chat, { type: 'tool.start', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', args: twice } })

    return reduceChat(chat, { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', result: JSON.stringify(result) } })
  }
  const reread = result => groupsOf(historyItems(spawnTurn(1, 'd1', twice, result)))
  const named = pick(rows(groupsOf(live(dispatched).items))[1])

  assert.equal(findHelper(reread(dispatched), named)?.id, 'sa-1', 'by its subagent id')

  // A helper with no id: by its call and task, though its step's id is a history one now.
  const unnamed = rows(groupsOf(live(refusedFirst).items))[0]
  const found = findHelper(reread(refusedFirst), pick(unnamed))

  assert.deepEqual([found?.index, found?.status], [0, 'failed'])
  assert.notEqual(found.key, unnamed.key)
})

test('after Hermes trims older history, the open panel keeps its own helper or closes, never another’s', () => {
  const first = spawnTurn(1, 'call-a', { goal: GOALS[0] }, { ...dispatched, delegation_id: 'dl-a', goals: [GOALS[0]], subagent_ids: ['sa-a'] })
  // A foreground batch whose first task Hermes refused: its result names no delegation.
  const refused = spawnTurn(2, 'call-b', { tasks: [{ goal: GOALS[1] }, { goal: GOALS[2] }] }, {
    results: [{ task_index: 0, status: 'error', error: 'No route for this model' }, { task_index: 1, status: 'completed', summary: 'The tune', subagent_id: 'sa-b' }]
  })
  // A later spawn of the same first goal, still working: its Stop would stop it.
  const working = spawnTurn(3, 'call-c', { goal: GOALS[1] }, { ...dispatched, delegation_id: 'dl-c', goals: [GOALS[1]], subagent_ids: ['sa-c'] })
  const roster = rosterHelpers({}, [{ subagent_id: 'sa-c', goal: GOALS[1], delegation_id: 'dl-c', status: 'running' }])
  const reread = (...turns) => groupsOf(historyItems(turns.flat()), roster)
  const picked = rows(reread(first, refused, working))[1]
  const panel = pick(picked)

  assert.deepEqual(said(picked), [null, 'failed', 'No route for this model'])
  assert.deepEqual(said(findHelper(reread(refused, working), panel)), said(picked), 'the oldest spawn trimmed: still the refused task')
  assert.equal(findHelper(reread(working), panel), null, 'its own spawn trimmed too: the panel closes')

  // A call id a provider used again: its goal tells the spawns apart, and the same task twice is no one's.
  const again = goal => spawnTurn(4, 'call-b', { goal }, { results: [{ task_index: 0, status: 'completed', summary: 'Again', subagent_id: 'sa-d' }] })

  assert.deepEqual(said(findHelper(reread(refused, working, again(GOALS[0])), panel)), said(picked))
  assert.equal(findHelper(reread(refused, working, again(GOALS[1])), panel), null)
})

test('the exact helper picked wins over a row of its old place: a refused sibling of the same goal', () => {
  // Opened during a foreground batch of one goal twice: the roster has no task index, so its goal puts the child first.
  let chat = { items: historyItems(spawnTurn(1, 'd1', twice, null), true), busy: true, turn: null, segments: {} }

  chat = { ...chat, helpers: rosterHelpers({}, [{ subagent_id: 'sa-1', goal: GOALS[1], delegation_id: 'dl-1', status: 'running' }]) }
  assert.deepEqual(rows(groupsOf(chat.items, chat.helpers)).map(helper => helper.id), ['sa-1', null])

  const panel = pick(rows(groupsOf(chat.items, chat.helpers))[0])

  // Its result: Hermes refused task 0, the child was task 1.
  chat = reduceChat(chat, { type: 'tool.complete', payload: { tool_id: 'd1', name: 'delegate_task', result: JSON.stringify({ delegation_id: 'dl-1', results: [
    { task_index: 0, status: 'error', error: 'No route for this model' },
    { task_index: 1, status: 'completed', summary: 'Three letters', subagent_id: 'sa-1' }
  ] }) } })
  const byTurn = groupsOf(chat.items, chat.helpers)

  assert.deepEqual(rows(byTurn).map(helper => [helper.id, helper.status]), [[null, 'failed'], ['sa-1', 'done']])
  assert.ok(findHelper(byTurn, panel) === rows(byTurn)[1], 'the child’s own row, the one row its group marks')
})
