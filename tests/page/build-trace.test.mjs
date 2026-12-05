// A turn's trace (page/pages/build/transcript/turns.js): thoughts kept from the stream (chat/reducer.js) and from a
// stored session (chat/history.js, chat/thoughts.js), and where a turn's words, steps and thoughts go.
import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { reduceChat } = await import('#pages/build/chat/reducer.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { settledThoughts } = await import('#pages/build/chat/thoughts.js')
const { deriveTurns, madeAssets, turnParts } = await import('#pages/build/transcript/turns.js')

const stream = (...events) => events.reduce((chat, [type, payload]) => reduceChat(chat, { type, payload }), { items: [] })
const shape = items => items.map(item => (item.kind === 'tools' ? item.tools.map(tool => tool.name) : [item.kind, item.text ?? item.status]))

test('streamed reasoning is one thought per run of deltas, closed by the words or the step that follows', () => {
  const chat = stream(
    ['message.start', { turn_id: 'T1' }],
    ['reasoning.delta', { text: 'Sprites ' }],
    ['reasoning.delta', { text: 'first.' }],
    ['message.delta', { text: 'Drawing.' }],
    ['reasoning.delta', { text: 'Now the map.' }],
    ['tool.start', { tool_id: 'a', name: 'chromatic_tilemap_create' }]
  )

  assert.deepEqual(shape(chat.items), [['thought', 'Sprites first.'], ['assistant', 'Drawing.'], ['thought', 'Now the map.'], ['chromatic_tilemap_create']])
  assert.deepEqual(chat.items.slice(0, 3).map(item => item.open), [false, false, false])
  assert.ok(chat.items.slice(0, 3).every(item => Number.isFinite(item.at)), 'each block keeps when it began, for the trace’s clock')
})

test('a wait notice, reasoning without text and reasoning outside a turn are not thoughts', () => {
  const chat = stream(['message.start', {}], ['thinking.delta', { text: 'waiting for the model' }], ['reasoning.delta', {}])

  assert.deepEqual(chat.items, [])
  assert.equal(chat.activity, 'thinking')
  assert.deepEqual(stream(['reasoning.delta', { text: 'late' }]).items, [])
})

test('reasoning that comes in one piece, after its words streamed, is a thought before those words', () => {
  const chat = stream(
    ['message.start', {}],
    ['message.delta', { text: 'Drawing.' }],
    ['reasoning.available', { text: 'Sprites first.' }],
    ['tool.start', { tool_id: 'a', name: 'chromatic_sprite_edit' }],
    ['reasoning.available', { text: 'Now build.' }]
  )

  assert.deepEqual(shape(chat.items), [['thought', 'Sprites first.'], ['assistant', 'Drawing.'], ['chromatic_sprite_edit'], ['thought', 'Now build.']])
  assert.equal(chat.items[0].at, chat.items[1].at)
  assert.deepEqual(stream(['reasoning.available', { text: 'late' }]).items, [], 'outside a turn it is nothing')
})

test('a stored assistant row’s reasoning comes back as a thought before its words and its steps', () => {
  const items = historyItems([
    { role: 'user', text: 'make a bird', timestamp: 100 },
    { role: 'assistant', text: 'On it.', reasoning: 'A robin, three views.', timestamp: 101, tool_calls: [{ id: 'a', function: { name: 'chromatic_sprite_edit', arguments: '{}' } }] },
    { role: 'tool', tool_call_id: 'a', text: '{"ok":true}', timestamp: 103 },
    { role: 'assistant', text: '', reasoning_content: 'It reads well.', timestamp: 104 },
    { role: 'assistant', text: 'Done.', reasoning: '  ', timestamp: 105 }
  ])

  assert.deepEqual(shape(items), [['user', 'make a bird'], ['thought', 'A robin, three views.'], ['assistant', 'On it.'], ['chromatic_sprite_edit'], ['thought', 'It reads well.'], ['assistant', 'Done.'], ['end', 'complete']])
  assert.equal(items[1].at, 101_000)
})

test('stored reasoning is read as Hermes shows it: from its display row, and out of the blocks a provider nests', () => {
  const thoughts = (row, display) =>
    historyItems([{ role: 'user', text: 'go', timestamp: 1 }, { role: 'assistant', text: 'Done.', timestamp: 2, ...row }], false, display).filter(item => item.kind === 'thought').map(item => item.text)
  const raw = { row_id: 7, reasoning: 'Aside to the user. Then the plan.' }

  assert.deepEqual(thoughts({ ...raw, display_reasoning: 'Then the plan.' }), ['Then the plan.'])
  assert.deepEqual(thoughts({ reasoning: 'Only an aside.', display_reasoning: '' }), [], 'what the gateway withheld stays out')
  assert.deepEqual(thoughts(raw, [{ ...raw, display_reasoning: 'Then the plan.' }]), ['Then the plan.'], 'the resume’s display row says what shows')
  assert.deepEqual(thoughts(raw, [{ row_id: 8, reasoning: 'Another row.' }]), [], 'a row the display rows leave out shows nothing')
  assert.deepEqual(thoughts(raw, []), [], 'display rows that are empty leave it out too')
  assert.deepEqual(thoughts(raw), [raw.reasoning], 'a gateway that gave no display rows: the stored row itself')
  assert.deepEqual(thoughts({ reasoning_details: [{ type: 'reasoning.summary', summary: 'Plan the map.' }, { type: 'reasoning.encrypted', data: 'xx' }, { text: 'Then build.' }] }), ['Plan the map.\n\nThen build.'])
  assert.deepEqual(thoughts({ reasoning_details: JSON.stringify([
    { type: 'reasoning.summary', summary: 'Checked the lock.' },
    { type: 'demo.native_assistant', messages: [{ content: [{ type: 'thinking', thinking: 'Nested thought.', signature: 'sigxyz' }, { type: 'text', text: 'Public answer' }] }] }
  ]) }), ['Checked the lock.\n\nNested thought.'], 'a native record’s thinking is read, its answer and signature are not')
  assert.deepEqual(thoughts({ reasoning_details: '{"broken' }), [])
})

test('a stored thought is held, kept but not drawn, until Hermes says this session’s reasoning shows', () => {
  const items = historyItems([{ role: 'user', text: 'go', timestamp: 1 }, { role: 'assistant', text: '', reasoning: 'A plan.', timestamp: 2, tool_calls: [{ id: 'a', function: { name: 'chromatic_sprite_edit', arguments: '{}' } }] }])
  const drawn = list => turnParts(deriveTurns(list)[0], null).entries.map(entry => entry.type)

  assert.deepEqual(drawn(items), ['step'])
  assert.deepEqual(drawn(settledThoughts(items, true)), ['thought', 'step'])
  assert.deepEqual(settledThoughts(items, false).map(item => item.kind), ['user', 'tools', 'end'])
})

const partsOf = (...items) => {
  const parts = turnParts(deriveTurns(items)[0], null)

  return { intro: parts.intro.map(item => item.text), entries: parts.entries.map(entry => `${entry.type}:${entry.tool?.name ?? entry.item.text}`), outro: parts.outro.map(item => item.text) }
}
const said = text => ({ kind: 'assistant', text })
const thought = text => ({ kind: 'thought', text })
const step = name => ({ kind: 'tools', tools: [{ id: name, name, state: 'done' }] })
const ended = { kind: 'end', status: 'complete' }

test('the trace holds a turn’s steps, thoughts and the words between them, in the order they happened', () => {
  assert.deepEqual(partsOf(thought('plan'), said('Starting.'), step('rom_build'), thought('check'), said('Built.')), {
    intro: [], entries: ['thought:plan', 'note:Starting.', 'step:rom_build', 'thought:check'], outro: ['Built.']
  })
})

test('words before anything else lead the reply, and the words after the last step or thought close it', () => {
  assert.deepEqual(partsOf(said('Sure.'), step('rom_build'), said('Half way.'), thought('now the report'), said('Built.')), {
    intro: ['Sure.'], entries: ['step:rom_build', 'note:Half way.', 'thought:now the report'], outro: ['Built.']
  })
  assert.deepEqual(partsOf(step('rom_build'), said('Half way.'), thought('still thinking')), {
    intro: [], entries: ['step:rom_build', 'note:Half way.', 'thought:still thinking'], outro: []
  }, 'while the turn works nothing moves: the words stay where they were said')
  assert.deepEqual(partsOf(step('rom_build'), said('Built.'), thought('was that all?'), ended), {
    intro: [], entries: ['step:rom_build', 'thought:was that all?'], outro: ['Built.']
  }, 'a turn that ended on a thought still closes with its last words')
  assert.deepEqual(partsOf(thought('a short answer'), said('Yes.')), { intro: [], entries: ['thought:a short answer'], outro: ['Yes.'] })
  assert.deepEqual(partsOf(said('Yes.')), { intro: ['Yes.'], entries: [], outro: [] })
  assert.deepEqual(partsOf(thought('  ')), { intro: [], entries: [], outro: [] })
})

test('a picture delivered in a note counts as one the turn made', () => {
  const turn = deriveTurns([thought('show it'), { kind: 'assistant', text: 'Here:\nMEDIA:assets/sprites/bird.png', at: 5 }, step('rom_build'), said('Built.')])[0]

  assert.deepEqual(madeAssets(turnParts(turn, '/g'), '/g').map(asset => asset.path), ['/g/assets/sprites/bird.png'])
})
