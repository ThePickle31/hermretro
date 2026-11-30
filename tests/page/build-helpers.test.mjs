// The Build chat's helpers (Hermes's delegate_task sub-agents) as state: page/pages/build/chat/helpers.js, the reducer
// and history around them, and page/pages/build/transcript/helpers/helper-groups.js. Run alone:
// node tests/page/build-helpers.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { delegationOf, helperNotice, reduceHelpers, rosterHelpers } = await import('#pages/build/chat/helpers.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { queuedTurns, reduceChat } = await import('#pages/build/chat/reducer.js')
const { findHelper, helperGroups, withoutHelperSteps } = await import('#pages/build/transcript/helpers/helper-groups.js')
const { deriveTurns, turnParts } = await import('#pages/build/transcript/turns.js')

const GOALS = ['Draw the lantern room and cover', 'Write the three letters', 'Compose the lighthouse tune']
const spawnArgs = { tasks: GOALS.map(goal => ({ goal, context: 'Dead Letter Lighthouse' })) }
// As Hermes's relay sends them (tui_gateway/tool_progress.py `_subagent_payload`).
const event = (type, index, extra = {}) => ({
  type,
  session_id: 'rt-1',
  payload: { subagent_id: `sa-${index}`, goal: GOALS[index], task_index: index, task_count: 3, delegation_id: 'dl-1', depth: 1, model: 'gpt-6.2-astra', ...extra }
})
const dispatched = { status: 'dispatched', mode: 'background', count: 3, delegation_id: 'dl-1', goals: GOALS, subagent_ids: ['sa-0', 'sa-1', 'sa-2'] }
const batchNotice = [
  '[ASYNC DELEGATION BATCH COMPLETE — dl-1]',
  'A background fan-out unit you dispatched earlier — 3 subagent(s) — has finished.',
  '',
  `--- ✓ TASK 1/3: ${GOALS[0]}  (status=completed, api_calls=4, 458.2s) ---`,
  'Five 160×144 pictures in art/backgrounds and art/cover',
  'Full live transcript (complete tool/assistant trace): /tmp/t1.log',
  '',
  `--- ✓ TASK 2/3: ${GOALS[1]}  (status=completed, 370.1s) ---`,
  'Three letters, each with its two-symbol address',
  '',
  `--- ✗ TASK 3/3: ${GOALS[2]}  (status=timeout, 295s) ---`,
  '(no summary — status=timeout)'
].join('\n')

function liveChat() {
  let chat = { items: [{ kind: 'user', text: 'Make the lighthouse game', at: 1 }], busy: false, segments: {} }

  chat = reduceChat(chat, { type: 'message.start', payload: { turn_id: 'T1' } })
  chat = reduceChat(chat, { type: 'tool.start', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', args: spawnArgs } })

  return chat
}

test('helper events fold into one group per spawn, with each helper working, then settled', () => {
  let chat = liveChat()

  for (const index of [0, 1, 2]) {
    chat = reduceChat(chat, event('subagent.spawn_requested', index))
    chat = reduceChat(chat, event('subagent.start', index))
  }

  chat = reduceChat(chat, event('subagent.tool', 1, { tool_name: 'write_file', tool_preview: 'letters/marigold.md', text: 'letters/marigold.md' }))
  chat = reduceChat(chat, event('subagent.complete', 0, { status: 'completed', summary: 'Five pictures\nand a cover', duration_seconds: 458 }))

  const turns = deriveTurns(chat.items)
  const { groups } = helperGroups(turns, chat.helpers).get(turns[0].key)

  assert.equal(groups.length, 1)
  assert.deepEqual(groups[0].helpers.map(helper => helper.status), ['done', 'working', 'working'])
  assert.deepEqual(groups[0].helpers.map(helper => helper.id), ['sa-0', 'sa-1', 'sa-2'])
  assert.equal(groups[0].helpers[0].summary, 'Five pictures and a cover')
  assert.equal(groups[0].helpers[0].duration, 458)
  assert.deepEqual(groups[0].helpers[1].activity, { name: 'write_file', text: 'letters/marigold.md' })
  assert.equal(groups[0].stepRunning, true)

  // A settled helper stays settled: a late frame changes nothing.
  const late = reduceChat(chat, event('subagent.tool', 0, { tool_name: 'read_file' }))

  assert.equal(late.helpers, chat.helpers)
})

test('the spawn step a group stands for is not a step as well; with nothing known it stays the step', () => {
  const chat = liveChat()
  const turns = deriveTurns(chat.items)
  const parts = turnParts(turns[0], '/games/x')

  assert.equal(helperGroups(turns, {}).size, 0, 'no events, no result: today’s step row')
  assert.equal(parts.steps.length, 1)

  const withHelpers = reduceChat(chat, event('subagent.start', 0))
  const later = deriveTurns(withHelpers.items)
  const { groups } = helperGroups(later, withHelpers.helpers).get(later[0].key)

  assert.equal(withoutHelperSteps(turnParts(later[0], '/games/x'), groups).steps.length, 0)
})

test('the roster (subagent.list rows) adds running helpers and leaves settled ones', () => {
  const settled = reduceHelpers({}, event('subagent.complete', 0, { status: 'interrupted' }))
  const roster = rosterHelpers(settled, [
    { subagent_id: 'sa-0', goal: GOALS[0], status: 'running', started_at: 100 },
    { subagent_id: 'sa-1', goal: GOALS[1], delegation_id: 'dl-1', model: 'm', status: 'running', started_at: 200, last_tool: 'read_file', child_session_id: 'child-1' }
  ])

  assert.equal(roster['sa-0'].status, 'stopped')
  assert.equal(roster['sa-1'].status, 'working')
  assert.equal(roster['sa-1'].startedAt, 200_000)
  assert.equal(roster['sa-1'].childSession, 'child-1')
  assert.equal(roster['sa-1'].taskIndex, null)
})

test('a spawn result names its delegation and helpers; one that waited has each outcome', () => {
  assert.deepEqual(delegationOf(dispatched), { delegationId: 'dl-1', goals: GOALS, subagentIds: ['sa-0', 'sa-1', 'sa-2'], results: [] })

  const waited = delegationOf({ delegation_id: 'dl-2', results: [{ task_index: 0, status: 'completed', summary: 'Done.', duration_seconds: 12, subagent_id: 'sa-9' }, { task_index: 1, status: 'timeout', error: 'Timed out' }] })

  assert.deepEqual(waited.results.map(result => [result.status, result.summary]), [['done', 'Done.'], ['failed', 'Timed out']])
  assert.equal(delegationOf({ status: 'ok', children: [] }), null, 'a control action is no delegation')
})

test('the completion message reads as each task’s outcome', () => {
  const notice = helperNotice({
    role: 'user',
    content: batchNotice,
    display_kind: 'async_delegation_complete',
    display_metadata: { display_text: `Subagent Tasks Finished with Issues: ${GOALS.join('; ')} (3 tasks)`, delegation_id: 'dl-1', task_count: 3, failed_count: 1 }
  })

  assert.equal(notice.delegationId, 'dl-1')
  assert.equal(notice.title, GOALS.join('; '))
  assert.equal(notice.outcome, 'done')
  assert.deepEqual(notice.tasks.map(task => [task.index, task.status, task.summary, task.duration]), [
    [0, 'done', 'Five 160×144 pictures in art/backgrounds and art/cover', 458.2],
    [1, 'done', 'Three letters, each with its two-symbol address', 370.1],
    [2, 'failed', '(no summary — status=timeout)', 295]
  ])

  const single = helperNotice({ display_text: `Subagent Task Completed: ${GOALS[0]}`, text: '[ASYNC DELEGATION COMPLETE — dl-3]\nStatus: completed   Duration: 30s\n--- RESULT ---\nFive pictures.' })

  assert.deepEqual([single.delegationId, single.title, single.outcome, single.line], ['dl-3', GOALS[0], 'done', 'Five pictures.'])

  // Hermes's early word that one task of a running batch failed names that task, not the first.
  const early = helperNotice({ display_text: `Subagent Task Failed: ${GOALS[2]}`, text: '[ASYNC DELEGATION TASK FAILED — dl-1, task 3/3]\nOne subagent failed.\nTask: x\nStatus: timeout   Duration: 295s\nError: Timed out' })

  assert.deepEqual([early.delegationId, early.outcome, early.tasks], ['dl-1', 'failed', [{ index: 2, status: 'failed', summary: 'Timed out', duration: 295 }]])
})

test('from history, the completion opens its own turn and is never a message of the user’s', () => {
  const toolCall = (id, name, args) => ({ id, function: { name, arguments: JSON.stringify(args) } })
  const items = historyItems([
    { role: 'user', content: 'Make the lighthouse game', timestamp: 1 },
    { role: 'assistant', content: 'Handing these out.', timestamp: 2, tool_calls: [toolCall('d1', 'delegate_task', spawnArgs)] },
    { role: 'tool', tool_call_id: 'd1', content: JSON.stringify(dispatched), timestamp: 3 },
    { role: 'assistant', content: 'Three helpers are on it.', timestamp: 4 },
    { role: 'user', content: batchNotice, timestamp: 900, display_kind: 'async_delegation_complete', display_metadata: { display_text: `Subagent Tasks Finished with Issues: ${GOALS.join('; ')} (3 tasks)`, delegation_id: 'dl-1', task_count: 3, failed_count: 1 } },
    { role: 'assistant', content: 'The art and letters are in; the tune timed out.', timestamp: 901 }
  ])
  const turns = deriveTurns(items)

  assert.equal(turns.length, 2)
  assert.equal(turns[1].user.notice.delegationId, 'dl-1')
  assert.ok(!items.some(item => item.kind === 'user' && item.text.includes('[ASYNC DELEGATION')))

  const byTurn = helperGroups(turns, {})
  const { groups } = byTurn.get(turns[0].key)

  assert.deepEqual(groups[0].helpers.map(helper => helper.status), ['done', 'done', 'failed'])
  assert.equal(byTurn.get(turns[1].key).notice.key, 'dl-1:0')
  assert.equal(findHelper(byTurn, 'dl-1:1').id, 'sa-1')
})

test('live, the completion’s turn starts with its row; a queued completion never waits as a user message', () => {
  const queued = { kind: 'user', text: 'and add clouds', at: 1 }
  const chat = reduceChat({ items: [], queued: [queued], busy: false, segments: {} }, {
    type: 'message.start',
    payload: { turn_id: 'T2', display_kind: 'async_delegation_complete', display_text: `Subagent Task Completed: ${GOALS[0]}`, text: '[ASYNC DELEGATION COMPLETE — dl-3]\nStatus: completed\n--- RESULT ---\nDone.' }
  })

  assert.equal(chat.items.length, 1)
  assert.equal(chat.items[0].notice.title, GOALS[0])
  assert.deepEqual(chat.queued, [queued], 'the user’s waiting message still waits')
  assert.deepEqual(queuedTurns([
    { status: 'queued', text: '[ASYNC DELEGATION COMPLETE — dl-3]\nStatus: completed' },
    { status: 'queued', text: 'and add clouds' }
  ], 5).map(item => item.text), ['and add clouds'])
})
