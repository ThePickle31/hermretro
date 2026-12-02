// The page tests' text assertions (harness.mjs): a failure shows the part of the page near the closest match.
import assert from 'node:assert/strict'
import test from 'node:test'

import path from 'node:path'

import { assertHides, assertShows, modulesFrom } from './harness.mjs'

const page = 'x'.repeat(50_000) + ' Node.js 26.13.0 (from Hermes) ' + 'y'.repeat(50_000)

test('a failure shows about 300 characters around the closest match, not the whole page', () => {
  const failure = (fn) => { try { fn() } catch (error) { return error.message } assert.fail('it passed') }
  for (const message of [
    failure(() => assertShows(page, /from Python/, 'the source')),
    failure(() => assertShows(page, 'Nothing like it')),
    failure(() => assertHides(page, 'from Hermes'))
  ]) {
    assert.ok(message.length < 500, `${message.length} chars`)
  }
  assert.match(failure(() => assertShows(page, /from Python/, 'the source')), /^the source: .*closest: "from " at 50018[^]*\(from Hermes\)/)
  // The closest match is the longest leading part of the string, or of the RegExp's text, that the page has.
  for (const expected of ['Node.js 26.13.0 (from Python)', /Node\.js 26\.13\.0 \(from Python\)/]) {
    assert.ok(failure(() => assertShows(page, expected)).includes('closest: "Node.js 26.13.0 (from " at 50001'), String(expected))
  }
  assert.ok(failure(() => assertShows(page, 'Nothing like it')).includes('nothing close; the start of the page'))
})

test('a relative node_modules argument is made absolute (the temp folder links to it); none means look it up', () => {
  assert.equal(modulesFrom(['node', 'page-a.test.mjs', 'tools/npm/node_modules']), path.resolve('tools/npm/node_modules'))
  assert.equal(modulesFrom(['node', 'page-a.test.mjs', '/abs/node_modules']), '/abs/node_modules')
  assert.equal(modulesFrom(['node', 'page-a.test.mjs']), null)
})
