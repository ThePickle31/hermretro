import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isCurrent } from '../../page/pages/build/viewer/current-version.js'

const marked = id => ({ versions: [{ id: '100', current: false }, { id, current: true }] })

test('the version marked current is current', () => {
  assert.equal(isCurrent({ versionId: '200' }, marked('200')), true)
})

test('a live file rewritten with the same bytes as its last kept copy is current', () => {
  assert.equal(isCurrent({ versionId: '300' }, marked('200')), true)
})

test('an earlier or older picture is not current', () => {
  assert.equal(isCurrent({ versionId: '100', earlier: true }, marked('200')), false)
  assert.equal(isCurrent({ versionId: '100' }, marked('200')), false)
})

test('nothing is current before the info arrives or when the file is gone', () => {
  assert.equal(isCurrent({ versionId: '200' }, null), false)
  assert.equal(isCurrent({ versionId: '200' }, { ok: false }), false)
  assert.equal(isCurrent(null, marked('200')), false)
})
