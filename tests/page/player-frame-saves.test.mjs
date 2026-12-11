import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { installStorage } = await import('../../page/frame/sandbox.js')
const { batterySave } = await import('../../page/frame/saves.js')

const settled = () => new Promise(resolve => setTimeout(resolve, 0))

/** A frame whose shim tag carries `data`; the player server answers each write when told, with `statuses` in turn
 *  (200 and the next revision by default, 'offline' for a request that never reaches it). `held`: what holds the game. */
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

    return new Promise((resolve, reject) => waiting.push(() => (status === 'offline'
      ? reject(new TypeError('Failed to fetch'))
      : resolve({ ok: status === 200, status, json: async () => ({ ok: true, revision }) }))))
  }
  const held = new Set()
  const saves = batterySave(data, (reason, on) => (on ? held.add(reason) : held.delete(reason)))

  installStorage(new URLSearchParams(), 'hermes-midnight', 'color-key', saves)

  const answer = async () => {
    waiting.shift()()
    await settled()
  }

  return { answer, dom, held, posted, saves }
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

test('a player whose write the server refused sends nothing more, and has nothing left to keep', async () => {
  const { answer, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [409])

  localStorage.setItem('extram', '[1]')
  await answer()
  localStorage.setItem('extram', '[2]')
  assert.deepEqual(posted.map(({ body }) => body), [[1]])
  assert.equal(await saves.flush(), true)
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

/** The player's RAM as `vm` (the engine bootstrap's handoff) writes it, marked changed. */
function runtime(dom, ram) {
  const vm = { extRamUpdated: true, updateExtRam: () => localStorage.setItem('extram', JSON.stringify(ram())) }

  dom.window.dispatchEvent(new dom.window.CustomEvent('hermretro-player-runtime', { detail: { vm } }))

  return vm
}

test('a flush holds the game, then sends the RAM the player has not written yet, and says it is kept; the game stays held until resumed', async () => {
  const { answer, dom, held, posted, saves } = frame({ save: '', saveRevision: 'r0' })
  const takenHeld = []
  const vm = runtime(dom, () => {
    takenHeld.push(held.size)

    return [9, 9]
  })
  let kept = null

  void saves.flush().then(value => { kept = value })
  assert.deepEqual([takenHeld, posted.map(({ body }) => body), vm.extRamUpdated], [[1], [[9, 9]], false], 'the RAM is taken once the game is held')
  await settled()
  assert.equal(kept, null)
  await answer()
  assert.equal(kept, true)
  assert.equal(held.size, 1, 'held through the handoff')
  saves.resume()
  assert.equal(held.size, 0)
})

test('a save that failed or never reached the server is not kept, and the next flush sends it again', async () => {
  const { answer, dom, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [500, 'offline'])

  runtime(dom, () => [3])
  const failed = saves.flush()
  await answer()
  assert.equal(await failed, false)
  const offline = saves.flush()
  await answer()
  assert.equal(await offline, false)
  const retried = saves.flush()
  await answer()
  assert.equal(await retried, true)
  assert.deepEqual(posted.map(({ url, body }) => [url, body]), [['./codex-save?revision=r0', [3]], ['./codex-save?revision=r0', [3]], ['./codex-save?revision=r0', [3]]])
})

test('Restart waits, the game held, until the RAM it reloads from is kept; leaving flushes too', async () => {
  const { answer, dom, held, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [200, 500])
  let ram = [5]
  const vm = runtime(dom, () => ram)
  const restart = dom.window.document.querySelector('[data-action="restart"]')
  const restarted = []

  // The engine's Restart takes the RAM once more and reloads at once.
  restart.addEventListener('click', () => {
    restarted.push(held.size)
    vm.updateExtRam()
  })
  restart.click()
  assert.deepEqual(restarted, [], 'Restart waits for the save it would lose')
  assert.deepEqual(posted.map(({ body }) => body), [[5]])
  await answer()
  assert.deepEqual(restarted, [1], 'it goes ahead with the game still held')
  assert.equal(posted.length, 1, 'its last take of the RAM is the one kept')
  await settled()
  assert.equal(held.size, 0, 'a page that did not reload plays on')

  ram = [6]
  vm.extRamUpdated = true
  restart.click()
  await answer()
  await settled()
  assert.deepEqual([restarted, held.size], [[1], 0], 'a failed save keeps the game running')

  ram = [7]
  vm.extRamUpdated = true
  dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  assert.deepEqual(posted.at(-1), { url: './codex-save?revision=r1', body: [7], keepalive: true })
})
