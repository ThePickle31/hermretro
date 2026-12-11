import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { installStorage } = await import('../../page/frame/sandbox.js')
const { batterySave } = await import('../../page/frame/saves.js')

const settled = () => new Promise(resolve => setTimeout(resolve, 0))

/** A frame whose shim tag carries `data`; the player server answers each write when told, with `statuses` in turn
 *  (200 and the next revision by default). */
function frame(data, statuses = []) {
  const dom = new JSDOM('<div class="codex-game-view"><button data-action="restart">Restart</button></div>')
  const posted = []
  const waiting = []

  globalThis.window = globalThis
  globalThis.document = dom.window.document
  globalThis.addEventListener = dom.window.addEventListener.bind(dom.window)
  globalThis.fetch = (url, init) => {
    posted.push({ url, body: Array.from(init.body), keepalive: init.keepalive })
    const status = statuses.shift() ?? 200
    const revision = `r${posted.length}`

    return new Promise(resolve => waiting.push(() => resolve({ ok: status === 200, status, json: async () => ({ ok: true, revision }) })))
  }
  const saves = batterySave(data)

  installStorage(new URLSearchParams(), 'hermes-midnight', 'color-key', saves)

  const answer = async () => {
    waiting.shift()()
    await settled()
  }

  return { answer, dom, posted, saves }
}

test('a library game\'s player starts on its battery save and keeps its writes one at a time, each on the revision it replaces', async () => {
  const { answer, posted } = frame({ save: btoa('\x01\x02\xff'), saveRevision: 'r0' })

  assert.equal(localStorage.getItem('extram'), '[1,2,255]')
  assert.equal(localStorage.getItem('color-key'), 'hermes-midnight')
  localStorage.setItem('extram', '[4,5,6]')
  localStorage.setItem('extram', '[7]')
  localStorage.setItem('extram', '[8]')
  assert.deepEqual(posted, [{ url: './codex-save?revision=r0', body: [4, 5, 6], keepalive: true }])
  await answer()
  assert.deepEqual(posted.at(-1), { url: './codex-save?revision=r1', body: [8], keepalive: true })
  await answer()
  localStorage.setItem('extram', '[8]')
  localStorage.setItem('color-key', 'other')
  localStorage.setItem('extram', '[]')
  assert.equal(posted.length, 2, 'the bytes the server holds, another key and an empty RAM are not sent')
  assert.equal(localStorage.getItem('extram'), '[]')
})

test('a player whose write the server refused sends nothing more', async () => {
  const { answer, posted } = frame({ save: '', saveRevision: 'r0' }, [409])

  localStorage.setItem('extram', '[1]')
  await answer()
  localStorage.setItem('extram', '[2]')
  assert.deepEqual(posted.map(({ body }) => body), [[1]])
})

test('a save past what a closing frame sends still goes, and a frame of no library game keeps none', () => {
  const kept = frame({ save: '', saveRevision: 'r0' })
  const large = new Array(128 * 1024).fill(7)

  assert.equal(localStorage.getItem('extram'), null)
  localStorage.setItem('extram', JSON.stringify(large))
  assert.deepEqual(kept.posted.map(({ body, keepalive }) => [body.length, keepalive]), [[large.length, false]])

  const memory = frame({})

  assert.equal(memory.saves, null)
  localStorage.setItem('extram', '[1,2,3]')
  assert.equal(localStorage.getItem('extram'), '[1,2,3]')
  assert.deepEqual(memory.posted, [])
})

test('a flush sends the RAM the player has not written yet and ends with its answer; Restart and leaving wait on it', async () => {
  const { answer, dom, posted, saves } = frame({ save: '', saveRevision: 'r0' })
  const vm = { extRamUpdated: true, updateExtRam: () => localStorage.setItem('extram', '[9,9]') }
  let flushed = false

  dom.window.dispatchEvent(new dom.window.CustomEvent('hermretro-player-runtime', { detail: { vm } }))
  void saves.flush().then(() => { flushed = true })
  assert.deepEqual(posted.map(({ body }) => body), [[9, 9]])
  assert.equal(vm.extRamUpdated, false)
  await settled()
  assert.equal(flushed, false)
  await answer()
  assert.equal(flushed, true)

  const restart = dom.window.document.querySelector('[data-action="restart"]')
  const restarted = []

  restart.addEventListener('click', () => restarted.push(posted.length))
  vm.extRamUpdated = true
  vm.updateExtRam = () => localStorage.setItem('extram', '[5]')
  restart.click()
  assert.deepEqual(restarted, [], 'Restart waits for the save it would lose')
  assert.deepEqual(posted.at(-1).body, [5])
  await answer()
  assert.deepEqual(restarted, [2])

  vm.extRamUpdated = true
  vm.updateExtRam = () => localStorage.setItem('extram', '[6]')
  dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  assert.deepEqual(posted.at(-1), { url: './codex-save?revision=r2', body: [6], keepalive: true })
})
