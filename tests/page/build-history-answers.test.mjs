// What a resume's history is drawn as once its open questions are answered (page/pages/build/chat/history-answers.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { answered, answersSoon } = await import('../../page/pages/build/chat/history-answers.js')
const { patchChat } = await import('../../page/pages/build/chat/store.js')

const build = { name: 'chromatic_rom_build', state: 'unknown' }
const other = { name: 'terminal', state: 'done' }
const items = () => [{ kind: 'user', text: 'go' }, { kind: 'thought', text: 'hm', held: true }, { kind: 'tools', tools: [build, other] }]

test('nothing known leaves the history as it is', () => {
  const history = items()

  assert.ok(answered(history, { shown: null, confirmed: new Set() }) === history)
})

test('thoughts are drawn or dropped once their flag is known', () => {
  assert.deepEqual(answered(items(), { shown: true, confirmed: new Set() })[1], { kind: 'thought', text: 'hm', held: false })
  assert.deepEqual(answered(items(), { shown: false, confirmed: new Set() }).map(item => item.kind), ['user', 'tools'])
})

test('a confirmed build is done, also in a transcript that has grown since', () => {
  const grown = [...items(), { kind: 'assistant', text: 'more' }]
  const settled = answered(grown, { shown: null, confirmed: new Set([build]) })

  assert.deepEqual(settled[2].tools.map(tool => tool.state), ['done', 'done'])
  assert.ok(settled[2].tools[1] === other); assert.ok(settled[1] === grown[1]); assert.equal(build.state, 'unknown')
})

test('an opening conversation is drawn as soon as a turn starts in it, whatever is still unanswered', async () => {
  const started = Date.now()
  const drawn = answersSoon('st-busy', [new Promise(() => {})])

  patchChat('st-other', chat => ({ ...chat, busy: true }))
  patchChat('st-busy', chat => ({ ...chat, busy: true }))
  await drawn
  assert.ok(Date.now() - started < 300, 'it waited out its deadline')
})

test('else it is drawn once every answer is in, or after its wait', async () => {
  await answersSoon('st-idle', [Promise.resolve({ shown: null, confirmed: new Set() })])

  const started = Date.now()

  await answersSoon('st-idle', [new Promise(() => {})])
  assert.ok(Date.now() - started >= 350)
})
