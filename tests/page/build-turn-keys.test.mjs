// A turn keeps its key when what came before it changes (page/pages/build/transcript/turns.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { deriveTurns } = await import('../../page/pages/build/transcript/turns.js')
const { keepPlace, keptPlace } = await import('../../page/pages/build/transcript/reading-place.js')

test('dropping a thought from an earlier turn leaves every turn its key', () => {
  const held = { kind: 'thought', text: 'hm', held: true }
  const items = [{ kind: 'user', text: 'one' }, held, { kind: 'assistant', text: 'done' }, { kind: 'end' }, { kind: 'user', text: 'two' }, { kind: 'assistant', text: 'ok' }]
  const keys = list => deriveTurns(list).map(turn => turn.key)

  assert.deepEqual(keys(items), ['t0', 't1'])
  assert.deepEqual(keys(items.filter(item => item !== held)), keys(items))
})

test('a conversation left above its end is returned to there, one followed to its end is not', () => {
  keepPlace('st-a', { scrollTop: 420 }, false, 16)
  assert.deepEqual(keptPlace('st-a'), { top: 420, limit: 16 })
  keepPlace('st-a', { scrollTop: 900 }, true, 16)
  assert.equal(keptPlace('st-a'), null)
  assert.equal(keptPlace('st-b'), null)
})
