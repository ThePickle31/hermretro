// A turn's trace (page/pages/build/transcript/turns.js): thoughts kept from the stream (chat/reducer.js) and from a
// stored session (chat/history.js), and where a turn's words, steps and thoughts go.
import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { reduceChat } = await import('#pages/build/chat/reducer.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { deriveTurns, turnParts } = await import('#pages/build/transcript/turns.js')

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

const partsOf = (...items) => {
  const parts = turnParts(deriveTurns(items)[0], null)

  return { intro: parts.intro.map(item => item.text), entries: parts.entries.map(entry => `${entry.type}:${entry.tool?.name ?? entry.item.text}`), outro: parts.outro.map(item => item.text) }
}
const said = text => ({ kind: 'assistant', text })
const thought = text => ({ kind: 'thought', text })
const step = name => ({ kind: 'tools', tools: [{ id: name, name, state: 'done' }] })

test('the trace holds a turn’s steps, thoughts and the words between them, in the order they happened', () => {
  assert.deepEqual(partsOf(thought('plan'), said('Starting.'), step('rom_build'), thought('check'), said('Built.')), {
    intro: [], entries: ['thought:plan', 'note:Starting.', 'step:rom_build', 'thought:check'], outro: ['Built.']
  })
})

test('words before anything else lead the reply; the words after the last step close it, whatever is thought around them', () => {
  assert.deepEqual(partsOf(said('Sure.'), step('rom_build'), said('Built.'), thought('was that all?')), {
    intro: ['Sure.'], entries: ['step:rom_build', 'thought:was that all?'], outro: ['Built.']
  })
  assert.deepEqual(partsOf(thought('a short answer'), said('Yes.')), { intro: [], entries: ['thought:a short answer'], outro: ['Yes.'] })
  assert.deepEqual(partsOf(said('Yes.')), { intro: ['Yes.'], entries: [], outro: [] })
  assert.deepEqual(partsOf(thought('  ')), { intro: [], entries: [], outro: [] })
})
