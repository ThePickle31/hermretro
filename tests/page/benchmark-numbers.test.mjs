import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { totals } = await import('#pages/benchmark/numbers.js')

const run = (state, seconds, usd) => ({ state, result: seconds === undefined ? null : { seconds, cost: { usd } } })

test('a batch\'s totals add up its started runs, a reported zero included, and leave out runs that never started', () => {
  assert.deepEqual(totals([run('finished', 60, 0), run('failed', 30, 1.5), run('waiting'), run('not_run')]), { finished: 1, seconds: 90, usd: 1.5 })
})

test('a total is unknown while a started run has not reported its number', () => {
  assert.deepEqual(totals([run('finished', 60, 2), run('failed', 30, null)]), { finished: 1, seconds: 90, usd: null })
  assert.deepEqual(totals([run('finished', 60, 2), run('stopped')]), { finished: 1, seconds: null, usd: null })
})

test('a batch with no run started yet has no totals', () => {
  assert.deepEqual(totals([run('waiting'), run('waiting')]), { finished: 0, seconds: null, usd: null })
})
