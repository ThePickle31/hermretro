// The frame's first report of its player (which shows the frame on the page) waits for the handheld's picture.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { watchState } = await import('../../page/frame/engine.js')

function frame(html) {
  const dom = new JSDOM(`<body>${html}</body>`)
  const posted = []

  globalThis.document = dom.window.document
  globalThis.MutationObserver = dom.window.MutationObserver
  globalThis.parent = { postMessage: message => posted.push(message) }

  return { dom, posted, tick: () => new Promise(resolve => setTimeout(resolve, 0)) }
}

test('the report waits until the handheld picture is decoded', async () => {
  const { dom, posted, tick } = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')
  const decoded = Promise.withResolvers()

  dom.window.document.querySelector('img').decode = () => decoded.promise
  watchState()
  await tick()
  assert.deepEqual(posted, [])

  decoded.resolve()
  await tick()
  assert.deepEqual(posted.map(message => [message.cs, message.ready]), [['state', true]])
})

test('the bare screen, which hides the handheld, reports without its picture', async () => {
  const { dom, posted, tick } = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')

  dom.window.document.documentElement.dataset.hrView = 'screen'
  dom.window.document.querySelector('img').decode = () => new Promise(() => {})
  watchState()
  await tick()
  assert.equal(posted.length, 1)
})

test('a picture that cannot be decoded, or a player without one, still reports', async () => {
  const broken = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')

  broken.dom.window.document.querySelector('img').decode = () => Promise.reject(new Error('no picture'))
  watchState()
  await broken.tick()
  assert.equal(broken.posted.length, 1)

  const bare = frame('<section class="codex-game-view"></section>')

  watchState()
  await bare.tick()
  assert.equal(bare.posted.length, 1)
})
