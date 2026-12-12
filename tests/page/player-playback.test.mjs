import assert from 'node:assert/strict'
import { test } from 'node:test'
import { installPlaybackHold } from '../../page/frame/playback.js'

function runtime(t) {
  const window = new EventTarget()
  const document = new EventTarget()
  document.hidden = false
  globalThis.addEventListener = window.addEventListener.bind(window)
  globalThis.document = document
  t.after(() => {
    delete globalThis.addEventListener
    delete globalThis.document
  })

  const context = {
    state: 'running',
    async suspend() { this.state = 'suspended' },
    async resume() { this.state = 'running' }
  }
  const player = {
    isPaused: false,
    windowBlur() {},
    cancelAnimationFrame() { this.isPaused = true },
    audio: { started: true, pause() { if (this.started) void context.suspend() } },
    resume() { this.isPaused = false; if (this.audio.started) void context.resume() }
  }
  const Emulator = { start() { player.isPaused = false } }
  const hold = installPlaybackHold()
  const setHeld = held => hold('page', held)

  window.dispatchEvent(new CustomEvent('hermretro-player-runtime', { detail: { Emulator, currentPlayer: () => player, context } }))

  return { context, document, hold, player, start: () => Emulator.start(), setHeld }
}

test('a hold received before start freezes the new player and its audio', t => {
  const { context, player, setHeld, start } = runtime(t)

  player.audio.started = false
  setHeld(true)
  start()
  assert.equal(player.isPaused, true)
  assert.equal(context.state, 'suspended')
  setHeld(false)
  assert.equal(player.isPaused, false)
  assert.equal(context.state, 'running')
})

test('a manual pause survives a visibility hold and release', t => {
  const { context, player, setHeld, start } = runtime(t)

  start()
  player.cancelAnimationFrame()
  player.audio.pause()
  setHeld(true)
  setHeld(true)
  setHeld(false)
  assert.equal(player.isPaused, true)
  assert.equal(context.state, 'suspended')
  player.resume()
  assert.equal(player.isPaused, false)
})

test('a resume requested while hidden waits for both the surface and the document', t => {
  const { context, document, player, setHeld, start } = runtime(t)

  start()
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  setHeld(true)
  player.resume()
  assert.equal(player.isPaused, true)
  assert.equal(context.state, 'suspended')
  setHeld(false)
  assert.equal(player.isPaused, true)
  document.hidden = false
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(player.isPaused, false)
  assert.equal(context.state, 'running')
})

test('the page letting go of the game leaves it held while its battery save holds it', t => {
  const { hold, player, setHeld, start } = runtime(t)

  start()
  setHeld(true)
  hold('battery-save', true)
  setHeld(false)
  assert.equal(player.isPaused, true)
  hold('battery-save', false)
  assert.equal(player.isPaused, false)
})
