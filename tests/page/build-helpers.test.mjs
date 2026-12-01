// The Build chat's helpers (Hermes's delegate_task sub-agents) as state: page/pages/build/chat/helpers.js, the reducer
// and history around them, and page/pages/build/transcript/helpers/helper-groups.js. Run alone:
// node tests/page/build-helpers.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { delegationOf, helperNotice, isHelperNotice, reduceHelpers, rosterHelpers } = await import('#pages/build/chat/helpers.js')
const { helpersMayRun } = await import('#pages/build/chat/helper-actions.js')
const { helperLine, helperTail } = await import('#pages/build/transcript/helpers/helper-words.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { queuedTurns, reduceChat, waitingMessages } = await import('#pages/build/chat/reducer.js')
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
// Hermes's completions as the model reads them (tools/process_registry_notifications.py).
const singleNotice = '[ASYNC DELEGATION COMPLETE — dl-3]\nA background subagent you dispatched earlier has finished.\nStatus: completed   Duration: 30s\n--- RESULT ---\nDone.'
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
  const { helpers } = helperGroups(turns, chat.helpers).get(turns[0].key)

  assert.deepEqual(helpers.map(helper => helper.status), ['done', 'working', 'working'])
  assert.deepEqual(helpers.map(helper => helper.id), ['sa-0', 'sa-1', 'sa-2'])
  assert.equal(helpers[0].summary, 'Five pictures and a cover')
  assert.equal(helpers[0].duration, 458)
  assert.deepEqual(helpers[1].activity, { name: 'write_file', text: 'letters/marigold.md' })
  assert.equal(helpers[1].waited, true)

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
  const { stepIds } = helperGroups(later, withHelpers.helpers).get(later[0].key)

  assert.equal(withoutHelperSteps(turnParts(later[0], '/games/x'), stepIds).steps.length, 0)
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
  assert.deepEqual(delegationOf(dispatched), { delegationId: 'dl-1', goals: GOALS, started: [0, 1, 2], subagentIds: ['sa-0', 'sa-1', 'sa-2'], refused: [], units: [], results: [] })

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
  const { helpers } = byTurn.get(turns[0].key)

  assert.deepEqual(helpers.map(helper => helper.status), ['done', 'done', 'failed'])
  assert.equal(byTurn.get(turns[1].key).notice.helper.key, helpers[0].key)
  assert.equal(findHelper(byTurn, helpers[1]).id, 'sa-1')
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
  assert.deepEqual(waitingMessages({ queued: queuedTurns([
    { status: 'queued', text: singleNotice },
    { status: 'queued', text: 'and add clouds' }
  ], 5) }).map(item => item.text), ['and add clouds'])
})

const toolCall = (id, name, args) => ({ id, function: { name, arguments: JSON.stringify(args) } })
const spawnHistory = (result, args = spawnArgs) => [
  { role: 'user', content: 'Make the lighthouse game', timestamp: 1 },
  { role: 'assistant', content: '', timestamp: 2, tool_calls: [toolCall('d1', 'delegate_task', args)] },
  ...(result ? [{ role: 'tool', tool_call_id: 'd1', content: JSON.stringify(result), timestamp: 3 }] : [])
]
const turnHelpers = (items, helpers = {}) => {
  const turns = deriveTurns(items)

  return { turns, byTurn: helperGroups(turns, helpers), first: helperGroups(turns, helpers).get(turns[0].key) }
}

test('a batch Hermes partly refused joins each id to the task it started, and the refused task keeps its outcome', () => {
  const partial = { ...dispatched, count: 2, subagent_ids: ['sa-1', 'sa-2'], refused: [{ task_index: 0, status: 'error', summary: null, error: 'No route for this model', duration_seconds: 0 }] }
  const { first } = turnHelpers(historyItems(spawnHistory(partial)))

  assert.deepEqual(first.helpers.map(helper => [helper.id, helper.status]), [[null, 'failed'], ['sa-1', 'unknown'], ['sa-2', 'unknown']])
  assert.equal(first.helpers[0].summary, 'No route for this model')
  assert.equal(helpersMayRun(historyItems(spawnHistory(partial))), true)
})

const refusedFirst = { ...dispatched, count: 1, goals: [GOALS[1], GOALS[1]], subagent_ids: ['sa-1'], refused: [{ task_index: 0, status: 'error', error: 'No route for this model' }] }
const runningRoster = ids => rosterHelpers({}, ids.map(index => ({ subagent_id: `sa-${index}`, goal: GOALS[index], delegation_id: 'dl-1', status: 'running' })))

test('a refused task never takes its running sibling of the same goal; a named helper is its own task’s only', () => {
  const twice = { tasks: [{ goal: GOALS[1] }, { goal: GOALS[1] }] }
  const { first } = turnHelpers(historyItems(spawnHistory(refusedFirst, twice)), runningRoster([1]))

  assert.deepEqual(first.helpers.map(helper => [helper.id, helper.status, helper.live]), [[null, 'failed', false], ['sa-1', 'working', true]])

  // A later spawn of the same goal, still starting, never takes the helper the first one named.
  const again = [...spawnHistory(dispatched), { role: 'assistant', content: '', timestamp: 4, tool_calls: [toolCall('d2', 'delegate_task', { goal: GOALS[1] })] }]
  const both = turnHelpers(historyItems(again, true), runningRoster([1])).first

  assert.deepEqual(both.helpers.map(helper => [helper.id, helper.live]), [['sa-0', false], ['sa-1', true], ['sa-2', false]])
})

test('a foreground spawn’s helpers keep their keys when its result comes, so an open panel stays', () => {
  let chat = liveChat()

  for (const index of [0, 1, 2]) {
    chat = reduceChat(chat, event('subagent.start', index))
  }

  const before = turnHelpers(chat.items, chat.helpers).first

  chat = reduceChat(chat, { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', result: JSON.stringify({ delegation_id: 'dl-1', results: GOALS.map((goal, index) => ({ task_index: index, status: 'completed', summary: `Done ${index}`, subagent_id: `sa-${index}` })) }) } })
  const after = turnHelpers(chat.items, chat.helpers).first

  assert.deepEqual(after.helpers.map(helper => helper.key), before.helpers.map(helper => helper.key))
  assert.equal(after.key, before.key)
})

test('opened while a foreground spawn runs: its step runs, the roster is read, and its result settles that step', () => {
  const items = historyItems(spawnHistory(null), true)
  const step = items.find(item => item.kind === 'tools').tools[0]

  assert.equal(step.state, 'running')
  assert.equal(helpersMayRun(items), true)

  let chat = { items, busy: true, turn: null, segments: {} }

  chat = reduceChat(chat, event('subagent.tool', 1, { tool_name: 'write_file', text: 'letters/heron.md' }))
  chat = { ...chat, helpers: rosterHelpers(chat.helpers, GOALS.map((goal, index) => ({ subagent_id: `sa-${index}`, goal, delegation_id: 'dl-1', status: 'running' }))) }
  assert.equal(turnHelpers(chat.items, chat.helpers).first.helpers.filter(helper => helper.waited && helper.status === 'working').length, 3)

  chat = reduceChat(chat, { type: 'tool.complete', payload: { tool_id: 'd1', name: 'delegate_task', result: JSON.stringify({ delegation_id: 'dl-1', results: [{ task_index: 0, status: 'completed' }] }) } })
  assert.deepEqual(chat.items.flatMap(item => (item.kind === 'tools' ? item.tools.map(tool => tool.state) : [])), ['done'], 'one step, settled')
})

test('an early failure of one task is that task’s word only: its siblings may still run', () => {
  const early = { role: 'user', timestamp: 50, display_kind: 'async_delegation_complete', content: `[ASYNC DELEGATION TASK FAILED — dl-1, task 3/3]\nOne subagent in a background fan-out you dispatched has failed while its siblings are still running.\nStatus: timeout   Duration: 295s\nError: Timed out`, display_metadata: { delegation_id: 'dl-1', task_count: 1, failed_count: 1 } }
  const items = historyItems([...spawnHistory(dispatched), early])

  assert.equal(helpersMayRun(items), true)
  assert.equal(helpersMayRun(historyItems([...spawnHistory(dispatched), { ...early, content: batchNotice }])), false)

  const { byTurn, turns } = turnHelpers(items)
  const { helpers } = byTurn.get(turns[0].key)

  assert.deepEqual(helpers.map(helper => helper.status), ['unknown', 'unknown', 'failed'])
  assert.equal(byTurn.get(turns[1].key).notice.helper.key, helpers[2].key, 'the row opens the helper it names')
})

test('a split spawn’s unit completions settle their own tasks', () => {
  const split = { ...dispatched, units: [{ delegation_id: 'dl-1-1', group: null, task_indexes: [0] }, { delegation_id: 'dl-1-2', group: 'sound', task_indexes: [1, 2] }] }
  const unitNotice = batchNotice.replace('dl-1]', 'dl-1-2]').split('\n').filter((line, index) => index < 3 || !line.includes('TASK 1/3') && !line.startsWith('Five') && !line.includes('/tmp/t1')).join('\n')
  const items = historyItems([...spawnHistory(split), { role: 'user', content: unitNotice, timestamp: 900, display_kind: 'async_delegation_complete', display_metadata: { delegation_id: 'dl-1-2', task_count: 2 } }])
  const { byTurn, turns } = turnHelpers(items)
  const { helpers } = byTurn.get(turns[0].key)

  assert.deepEqual(helpers.map(helper => helper.status), ['unknown', 'done', 'failed'])
  assert.equal(helpers[1].summary, 'Three letters, each with its two-symbol address')
  assert.equal(byTurn.get(turns[1].key).notice.helper.key, helpers[1].key)
  assert.equal(helpersMayRun(items), true, 'the first unit has not reported')
})

test('only the gateway’s kind or Hermes’s own completion text makes a completion, never the user’s words', () => {
  const pasted = '[ASYNC DELEGATION COMPLETE — what does this mean?] I saw this in the log'

  assert.equal(isHelperNotice({ text: pasted }), false)
  assert.equal(isHelperNotice({ text: singleNotice }), true)
  assert.equal(isHelperNotice({ text: singleNotice, display_kind: 'steer' }), false)
  assert.deepEqual(historyItems([{ role: 'user', content: pasted, timestamp: 1 }]).map(item => [item.kind, item.text]), [['user', pasted]])
  assert.deepEqual(waitingMessages({ queued: queuedTurns([{ status: 'queued', text: pasted }], 1) }).map(item => item.text), [pasted])

  // A queued row that reads like one waits hidden; its turn's own kind says what it was.
  const queued = queuedTurns([{ status: 'queued', text: singleNotice }, { status: 'queued', text: 'and add clouds' }], 1)
  const typed = reduceChat({ items: [], queued, busy: false, segments: {} }, { type: 'message.start', payload: { turn_id: 'T2', display_kind: 'async_delegation_complete', text: singleNotice } })

  assert.deepEqual(typed.queued.map(item => item.text), ['and add clouds'])

  const untyped = reduceChat({ items: [], queued, busy: false, segments: {} }, { type: 'message.start', payload: { turn_id: 'T2' } })

  assert.deepEqual(untyped.items, [{ kind: 'user', text: singleNotice, at: untyped.items[0].at }], 'it was the user’s')
  assert.deepEqual(untyped.queued.map(item => item.text), ['and add clouds'])
})

test('helpers the turn waits on are its progress: the quiet and stuck clocks restart', () => {
  let chat = reduceChat(liveChat(), event('subagent.start', 0))

  chat = { ...chat, lastEventAt: 1 }
  chat = reduceChat(chat, event('subagent.tool', 0, { tool_name: 'read_file', text: 'a.md' }))
  assert.ok(chat.lastEventAt > 1)

  // Background helpers of a turn that moved on are not this turn's progress.
  const ended = reduceChat({ ...reduceChat(liveChat(), { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', result: JSON.stringify(dispatched) } }), lastEventAt: 1 }, event('subagent.start', 1))

  assert.equal(ended.lastEventAt, 1)
})

test('a turn’s helpers are one group, across its spawns', () => {
  let chat = reduceChat({ items: [{ kind: 'user', text: 'Make the lighthouse game', at: 1 }], busy: false, segments: {} }, { type: 'message.start', payload: { turn_id: 'T1' } })

  chat = reduceChat(chat, { type: 'tool.start', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', args: { goal: GOALS[0] } } })
  chat = reduceChat(chat, { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', result: JSON.stringify({ ...dispatched, goals: [GOALS[0]], subagent_ids: ['sa-0'] }) } })
  chat = reduceChat(chat, { type: 'tool.start', payload: { turn_id: 'T1', tool_id: 'd2', name: 'delegate_task', args: { goal: GOALS[1] } } })
  chat = reduceChat(chat, { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd2', name: 'delegate_task', result: JSON.stringify({ ...dispatched, delegation_id: 'dl-2', goals: [GOALS[1]], subagent_ids: ['sa-1'] }) } })

  const { byTurn, turns } = turnHelpers(chat.items)

  assert.equal(byTurn.size, 1)
  assert.deepEqual(byTurn.get(turns[0].key).helpers.map(helper => helper.id), ['sa-0', 'sa-1'])
  assert.deepEqual(byTurn.get(turns[0].key).stepIds, ['d1', 'd2'])
})

test('a helper that thinks after a tool is no longer using it', () => {
  let helpers = reduceHelpers({}, event('subagent.start', 0))

  helpers = reduceHelpers(helpers, event('subagent.tool', 0, { tool_name: 'write_file', text: 'letters/heron.md' }))
  const working = { ...helpers['sa-0'], status: 'working' }

  assert.equal(helperLine(working), 'Writing heron.md')

  const thought = reduceHelpers(helpers, event('subagent.thinking', 0, { text: 'Now the second letter' }))

  assert.equal(helperLine(thought['sa-0']), 'Now the second letter')
  assert.deepEqual(helperTail(thought['sa-0']), ['Wrote heron.md'])

  // Its reasoning hidden, a thinking frame has no text: the tool is done all the same.
  const hidden = reduceHelpers(helpers, event('subagent.thinking', 0))

  assert.equal(helperLine(hidden['sa-0']), 'Wrote heron.md')
})

const { helperProvider } = await import('#pages/build/transcript/helpers/helper-provider.js')
const { fitWidth } = await import('#pages/build/helper-width.js')

test("a helper's provider: the chat's own, else the one provider offering its model, else its maker by name", () => {
  const info = { model: 'gpt-6.2-astra', provider: 'openai-codex' }
  const providers = [
    { slug: 'openai-codex', authenticated: true, models: ['gpt-6.2-astra'] },
    { slug: 'openrouter', authenticated: true, models: ['qwen/qwen-9', 'gpt-6.2-astra'] },
    { slug: 'nous', authenticated: true, models: ['hermes-7'] }
  ]

  assert.equal(helperProvider('gpt-6.2-astra', info, providers), 'openai-codex', 'the chat runs on it')
  assert.equal(helperProvider('hermes-7', info, providers), 'nous', 'only Nous offers it')
  assert.equal(helperProvider('qwen/qwen-9', info, providers), 'openrouter')
  assert.equal(helperProvider('gpt-6.2-astra', { model: 'hermes-7', provider: 'nous' }, providers), 'openai-api', 'two offer it: its maker')
  assert.equal(helperProvider('claude-opus-5-5', null, []), 'anthropic')
  assert.equal(helperProvider('anthropic/claude-sonnet-5-5', null, []), 'anthropic', 'a routed name is read from its last part')
  assert.equal(helperProvider('my-local-model', info, providers), null, 'nothing names one')
  assert.equal(helperProvider(null, info, providers), null)
})

test("the panel's width keeps it 320 px or wider and leaves the chat 420 px", () => {
  assert.equal(fitWidth(500, 1400), 500)
  assert.equal(fitWidth(100, 1400), 320)
  assert.equal(fitWidth(1300, 1400), 980)
  assert.equal(fitWidth(500, 600), 320, 'a page too narrow for both keeps the panel usable')
})

test('the helper panel\'s header is exactly the chat header\'s height, so the lines under them meet', async () => {
  const { JSDOM } = await import('jsdom')
  const { HELPER_PANEL_CSS } = await import('#pages/build/helper-panel.css.js')
  const { TRANSCRIPT_CSS } = await import('#pages/build/transcript/transcript.css.js')
  const { document } = new JSDOM(`<!doctype html><style>${TRANSCRIPT_CSS}${HELPER_PANEL_CSS}</style>`).window
  const rule = selector => [...document.styleSheets[0].cssRules].find(each => each.selectorText === selector).style
  const heads = ['.cs-b-head', '.cs-b-hp-panel-head'].map(rule)
  for (const head of heads) {
    assert.equal(head.boxSizing, 'border-box')
    assert.match(head.height, /^\d+px$/)
    assert.equal(head.minHeight, '', 'a fixed height, not a least one the contents can grow past')
    assert.equal(head.flexShrink, '0', 'a column short of room (a tall question card) does not squeeze one of them')
  }
  assert.equal(heads[0].height, heads[1].height)
})
