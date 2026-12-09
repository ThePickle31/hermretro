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

const flush = () => new Promise(resolve => setImmediate(resolve))

function waiting(stored, answers) {
  const wait = { drawn: false }

  void answersSoon(stored, answers).then(() => { wait.drawn = true })

  return wait
}

test('an opening conversation is drawn as soon as a turn starts in it, and not for another conversation', async context => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const wait = waiting('st-busy', [new Promise(() => {})])

  patchChat('st-other', chat => ({ ...chat, busy: true }))
  await flush()
  assert.equal(wait.drawn, false)
  patchChat('st-busy', chat => ({ ...chat, busy: true }))
  await flush()
  assert.equal(wait.drawn, true)
})

test('else once its last answer is in', async context => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const [first, last] = [Promise.withResolvers(), Promise.withResolvers()]
  const wait = waiting('st-idle', [first.promise, last.promise])

  first.resolve({ shown: true, confirmed: new Set() })
  await flush()
  assert.equal(wait.drawn, false)
  last.resolve({ shown: null, confirmed: new Set() })
  await flush()
  assert.equal(wait.drawn, true)
})

test('else after its wait', async context => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const wait = waiting('st-slow', [new Promise(() => {})])

  context.mock.timers.tick(399)
  await flush()
  assert.equal(wait.drawn, false)
  context.mock.timers.tick(1)
  await flush()
  assert.equal(wait.drawn, true)
})
