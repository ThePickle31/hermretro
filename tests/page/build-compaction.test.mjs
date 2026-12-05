// Run alone: node tests/page/build-compaction.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { historyItems } = await import('#pages/build/chat/history.js')
const { reduceChat } = await import('#pages/build/chat/reducer.js')
const { withCompactions } = await import('#pages/build/chat/compactions.js')
const { deriveTurns, turnParts } = await import('#pages/build/transcript/turns.js')

const carrier = '[CONTEXT SUMMARY]: hermretro compacted this chat (section mark 0a1b2c3d).\n==== 0a1b2c3d Working rules ===='
const call = { id: 'c1', function: { name: 'chromatic_project_inspect', arguments: '{}' } }

test('a compaction summary is a row of the trace with its text, never a message of the user', () => {
  for (const summary of [
    { role: 'user', content: carrier, _compressed_summary: true, display_kind: 'hidden', timestamp: 3 },
    { role: 'user', content: carrier, timestamp: 3 },
    { role: 'user', content: '[CONTEXT COMPACTION — REFERENCE ONLY] Earlier turns were compacted.', _compressed_summary: true, timestamp: 3 }
  ]) {
    const items = historyItems([
      { role: 'user', content: 'Make Bolt Bounce.', timestamp: 1 },
      { role: 'assistant', content: '', tool_calls: [call], timestamp: 2 },
      { role: 'tool', tool_call_id: 'c1', content: '{}', timestamp: 2 },
      summary,
      { role: 'assistant', content: 'Done.', timestamp: 4 }
    ])
    const turns = deriveTurns(items)

    assert.deepEqual(items.filter(item => item.kind === 'user').map(item => item.text), ['Make Bolt Bounce.'])
    assert.equal(turns.length, 1, 'the compaction does not start a turn')
    assert.deepEqual(turnParts(turns[0], null).entries.map(entry => entry.type), ['step', 'compaction'])
    assert.equal(items.find(item => item.kind === 'compaction').text, summary.content)
  }
})

test('another hidden row is still left out', () => {
  assert.deepEqual(historyItems([{ role: 'user', content: 'model only', display_kind: 'hidden', timestamp: 1 }]), [])
})

test('a compaction seen live adds its row when Hermes says it is saved', () => {
  const busy = { items: [], busy: true, activity: 'thinking' }
  const compacting = reduceChat(busy, { type: 'status.update', payload: { kind: 'compacting' } })

  assert.equal(compacting.activity, 'compacting')
  assert.deepEqual(compacting.items, [])
  assert.deepEqual(reduceChat(compacting, { type: 'status.update', payload: { kind: 'ready' } }).items, [], 'nothing was saved')

  const after = reduceChat(compacting, { type: 'status.update', payload: { kind: 'compacted' } })

  assert.equal(after.activity, 'thinking')
  assert.deepEqual(after.items.map(item => [item.kind, item.text]), [['compaction', '']])
  assert.deepEqual(reduceChat(after, { type: 'status.update', payload: { kind: 'ready' } }).items, after.items)
})

test('the rows of compactions seen live get the text the backend read, newest to newest', () => {
  const step = { kind: 'assistant', text: 'Working.' }
  const known = { kind: 'compaction', text: 'first', at: 1 }
  const live = { kind: 'compaction', text: '', at: 2 }
  const read = [{ at: 1, text: 'first' }, { at: 2, text: 'second' }]

  assert.deepEqual(withCompactions([known, step, live], read), [known, step, { ...live, text: 'second' }])
  assert.deepEqual(withCompactions([live], read), [{ kind: 'compaction', ...read[0] }, { ...live, text: 'second' }])
  assert.deepEqual(withCompactions([known, step, live], read.slice(0, 1)), [known, step], 'a compaction that saved nothing')
})

test('a compaction no row is left for gets its row where its time falls', () => {
  const items = [{ kind: 'user', text: 'Make it.', at: 1 }, { kind: 'assistant', text: 'Built.', at: 5 }, { kind: 'end', at: 6 }]
  const read = [{ at: 3, text: 'first' }, { at: 9, text: 'second' }]

  assert.deepEqual(withCompactions(items, read).map(item => item.text ?? item.kind), ['Make it.', 'first', 'Built.', 'end', 'second'])
  assert.deepEqual(withCompactions(withCompactions(items, read), read).length, 5, 'read again, nothing is added twice')
})

test('a compaction between two steps of one group gets its row between them, the steps the objects they were', () => {
  const steps = [1, 2, 4, 5].map(startedAt => ({ id: `s${startedAt}`, name: 'chromatic_scene_inspect', startedAt }))
  const items = [{ kind: 'user', text: 'Make it.', at: 0 }, { kind: 'tools', tools: steps }, { kind: 'assistant', text: 'Built.', at: 6 }]
  const settled = withCompactions(items, [{ at: 3, text: 'first' }])

  assert.deepEqual(settled.map(item => item.text ?? item.tools.map(step => step.id).join(' ')), ['Make it.', 's1 s2', 'first', 's4 s5', 'Built.'])
  assert.ok(settled[1].tools[0] === steps[0] && settled[3].tools[1] === steps[3])
  assert.deepEqual(withCompactions(items, [{ at: 0.5, text: 'early' }]).map(item => item.kind), ['user', 'compaction', 'tools', 'assistant'])
  assert.deepEqual(withCompactions(items, [{ at: 5.5, text: 'late' }]).map(item => item.kind), ['user', 'tools', 'compaction', 'assistant'])
})

test('the backend\'s read places each compaction, also where the gateway leaves the summary rows out', () => {
  const rows = [
    { role: 'user', content: 'Make Bolt Bounce.', timestamp: 1 },
    { role: 'assistant', content: 'Planning.', timestamp: 2 },
    { role: 'assistant', content: 'Built.', timestamp: 4 }
  ]
  const read = [{ at: 3000, text: carrier }, { at: 9000, text: 'later' }]

  for (const messages of [rows, [...rows.slice(0, 2), { role: 'user', content: carrier, _compressed_summary: true, display_kind: 'hidden', timestamp: 3 }, rows[2]]]) {
    const items = historyItems(messages, false, null, read)

    assert.deepEqual(items.map(item => item.kind), ['user', 'assistant', 'compaction', 'assistant', 'compaction', 'end'])
    assert.deepEqual(items.filter(item => item.kind === 'compaction').map(item => item.text), [carrier, 'later'])
  }
})

test('a message Hermes folded a summary around is shown as Hermes shows it', () => {
  const folded = '[PRIOR CONTEXT — reference only]\nA summary.\n--- END ---\nNow add a boss.'
  const messages = [
    { role: 'user', content: 'Make Bolt Bounce.', timestamp: 1, row_id: 1 },
    { role: 'assistant', content: '[CONTEXT COMPACTION — REFERENCE ONLY] A summary.', _compressed_summary: true, timestamp: 2, row_id: 2 },
    { role: 'user', content: folded, timestamp: 3, row_id: 3 },
    { role: 'assistant', content: 'Added.', timestamp: 4, row_id: 4 }
  ]
  const display = [{ row_id: 1, role: 'user', text: 'Make Bolt Bounce.' }, { row_id: 3, role: 'user', text: 'Now add a boss.' }, { row_id: 4, role: 'assistant', text: 'Added.' }]
  const items = historyItems(messages, false, display, [])

  assert.deepEqual(items.filter(item => item.kind === 'user').map(item => item.text), ['Make Bolt Bounce.', 'Now add a boss.'])
  assert.equal(items.some(item => item.kind === 'compaction'), false, 'the backend read none')
  assert.deepEqual(historyItems(messages, false, display).filter(item => item.kind === 'compaction').length, 2)
})

test('a compacted chat reads in the order it happened, the kept request first', () => {
  // As a resume lists it: the newest summary, the rows it replaced, then the request kept through it and the tail.
  const items = historyItems([
    { role: 'user', content: carrier, _compressed_summary: true, display_kind: 'hidden', timestamp: 30 },
    { role: 'assistant', content: 'Planning.', timestamp: 11 },
    { role: 'assistant', content: '', tool_calls: [call], timestamp: 12 },
    { role: 'tool', tool_call_id: 'c1', content: '{}' },
    { role: 'user', content: 'Make Bolt Bounce.', timestamp: 10 },
    { role: 'assistant', content: 'Built.', timestamp: 31 }
  ])

  assert.deepEqual(items.map(item => item.kind), ['user', 'assistant', 'tools', 'compaction', 'assistant', 'end'])
  assert.equal(deriveTurns(items).length, 1)
})

test('a chat without a compaction keeps the order it was given in', () => {
  const items = historyItems([
    { role: 'user', content: 'Second.', timestamp: 20 },
    { role: 'assistant', content: 'Yes.', timestamp: 5 }
  ])

  assert.deepEqual(items.map(item => item.text ?? item.kind), ['Second.', 'Yes.', 'end'])
})
