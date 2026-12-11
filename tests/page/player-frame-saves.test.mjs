import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { installStorage } = await import('../../page/frame/sandbox.js')

function frame(save) {
  const posted = []

  globalThis.window = globalThis
  globalThis.fetch = (url, init) => {
    posted.push({ url, method: init.method, body: Array.from(init.body), keepalive: init.keepalive })
    return Promise.resolve()
  }
  installStorage(new URLSearchParams(), 'hermes-midnight', 'color-key', save)

  return posted
}

test('a library game\'s player starts on its battery save and keeps what it writes', () => {
  const posted = frame(btoa('\x01\x02\xff'))

  assert.equal(localStorage.getItem('extram'), '[1,2,255]')
  assert.equal(localStorage.getItem('color-key'), 'hermes-midnight')
  localStorage.setItem('extram', '[4,5,6]')
  localStorage.setItem('color-key', 'other')
  localStorage.setItem('extram', '[]')
  assert.deepEqual(posted, [{ url: './codex-save', method: 'POST', body: [4, 5, 6], keepalive: true }])
  assert.equal(localStorage.getItem('extram'), '[]')
})

test('a save past what a closing frame sends still goes, and a frame of no library game keeps none', () => {
  const kept = frame('')
  const large = new Array(128 * 1024).fill(7)

  assert.equal(localStorage.getItem('extram'), null)
  localStorage.setItem('extram', JSON.stringify(large))
  assert.deepEqual(kept.map(({ body, keepalive }) => [body.length, keepalive]), [[large.length, false]])

  const memory = frame(undefined)

  localStorage.setItem('extram', '[1,2,3]')
  assert.equal(localStorage.getItem('extram'), '[1,2,3]')
  assert.deepEqual(memory, [])
})
