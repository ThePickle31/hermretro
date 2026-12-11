import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { scenario } = await import('./sdk-stub.mjs')
const { revealOrCopy } = await import('#shared/ui/links.js')

const MESSAGE = 'The file is on the computer running Hermes. Its path is copied.'
const COPIED = `info: ${MESSAGE}`

async function notices(os) {
  scenario.notices.length = 0
  await revealOrCopy({ os }, '/games/frog', MESSAGE)
  return scenario.notices.map(({ kind, message }) => `${kind}: ${message}`)
}

test('revealOrCopy() shows the path, else copies it and says so, else shows the path in a notice', async () => {
  const copied = []
  const writeClipboard = async text => { copied.push(text); return true }

  assert.deepEqual(await notices({ revealPath: async () => true, writeClipboard }), [])
  assert.deepEqual(await notices({ revealPath: async () => false, writeClipboard }), [COPIED])
  assert.deepEqual(await notices({ revealPath: async () => { throw new Error('remote') }, writeClipboard }), [COPIED])
  assert.deepEqual(await notices({ writeClipboard }), [COPIED])
  assert.deepEqual(copied, ['/games/frog', '/games/frog', '/games/frog'])
  assert.deepEqual(await notices({ revealPath: async () => false, writeClipboard: async () => false }), ['info: /games/frog'])
  assert.deepEqual(await notices({}), ['info: /games/frog'])
})
