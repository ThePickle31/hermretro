import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { stacksThatFit } = await import('#pages/benchmark/batch-shelf.js')

test('the floor keeps one place for All batches and holds six stacks at most', () => {
  assert.deepEqual([0, 172, 383, 384, 596, 1020, 1232, 1444, 4000].map(stacksThatFit), [0, 0, 0, 1, 2, 4, 5, 6, 6])
})
