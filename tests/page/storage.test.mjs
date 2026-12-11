import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { remember, stored } = await import('#shared/storage.js')

const broken = { storage: { get: () => { throw new Error('denied') }, set: () => { throw new Error('denied') } } }

test('stored() reads a kept value, and the fallback when the storage throws or is missing', () => {
  const kept = { page: 'games' }
  const ctx = { storage: { get: (key, fallback) => kept[key] ?? fallback } }

  assert.equal(stored(ctx, 'page', 'build'), 'games')
  assert.equal(stored(ctx, 'tab:games'), null)
  assert.equal(stored(broken, 'page', 'build'), 'build')
  assert.deepEqual(stored(undefined, 'setup', {}), {})
})

test('remember() says whether the value was kept', () => {
  const kept = {}

  assert.equal(remember({ storage: { set: (key, value) => { kept[key] = value } } }, 'page', 'games'), true)
  assert.deepEqual(kept, { page: 'games' })
  assert.equal(remember(broken, 'page', 'games'), false)
  assert.equal(remember(null, 'page', 'games'), false)
})
