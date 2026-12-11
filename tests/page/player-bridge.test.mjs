import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<div id="root"></div><iframe></iframe>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window) // the bridge reads the app's colours for the frame

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { afterSaves, forwardsGameKey, usePlayerBridge } = await import('../../page/shared/player/bridge.js')

test('the game keys typed on the page are forwarded, and Shift is left to the page', () => {
  const forwarded = key => forwardsGameKey({ key, target: document.getElementById('root') })

  assert.deepEqual(['ArrowUp', 'z', 'X', 'Enter', 'p', 'P', 'Shift'].filter(forwarded), ['ArrowUp', 'z', 'X', 'Enter', 'p', 'P'])
})

test('a new document in the same frame settles outstanding requests with their fallbacks', async t => {
  const root = createRoot(document.getElementById('root'))
  const frame = document.querySelector('iframe')
  const frameRef = { current: frame }
  const ctx = { setTimeout: () => () => {} } // only a reply or a reload can settle a request here
  const messages = []
  let bridge
  frame.contentWindow.postMessage = message => messages.push(message)

  function Host() {
    bridge = usePlayerBridge({ ctx, frameRef, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
  })

  await act(async () => root.render(createElement(Host)))
  const replies = []
  void bridge.snap().then(reply => replies.push(reply))
  void bridge.takeMarks().then(reply => replies.push(reply))
  assert.deepEqual(messages.slice(-2).map(({ type }) => type), ['snap', 'marks-take'])

  await act(async () => {
    window.dispatchEvent(new window.MessageEvent('message', { source: frame.contentWindow, data: { cs: 'listening' } }))
  })
  assert.deepEqual(replies, ['', null])
})

test('a player is closed, replaced or reloaded once a frame that keeps a battery save has saved what it had', async t => {
  const root = createRoot(document.body.appendChild(document.createElement('div')))
  const frame = document.querySelector('iframe')
  const frameRef = { current: frame }
  const flushes = []
  frame.contentWindow.postMessage = message => message.type === 'flush' && flushes.push(message.id)
  const says = data => act(async () => window.dispatchEvent(new window.MessageEvent('message', { source: frame.contentWindow, data })))

  function Host() {
    usePlayerBridge({ ctx: { setTimeout: () => () => {} }, frameKey: 'one', frameRef, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
  })

  await act(async () => root.render(createElement(Host)))
  const closed = []
  await says({ cs: 'listening', saves: false })
  afterSaves(() => closed.push('demo'))
  assert.deepEqual([closed, flushes], [['demo'], []], 'a frame that keeps no save is closed at once')

  await says({ cs: 'listening', saves: true })
  await act(async () => afterSaves(() => closed.push('game')))
  assert.deepEqual([closed, flushes.length], [['demo'], 1])
  await says({ cs: 'flushed', id: flushes[0] })
  assert.deepEqual(closed, ['demo', 'game'])
})

test('the frame hears the app colours as soon as it listens, and is ready only for the frame that said so', async t => {
  const root = createRoot(document.body.appendChild(document.createElement('div')))
  const frame = document.querySelector('iframe')
  const frameRef = { current: frame }
  const messages = []
  let bridge
  frame.contentWindow.postMessage = message => messages.push(message)
  const says = data => act(async () => window.dispatchEvent(new window.MessageEvent('message', { source: frame.contentWindow, data })))

  function Host({ frameKey }) {
    bridge = usePlayerBridge({ ctx: { setTimeout: () => () => {} }, frameKey, frameRef, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
    dom.window.close()
  })

  await act(async () => root.render(createElement(Host, { frameKey: 'one' })))
  await says({ cs: 'listening' })
  assert.equal(messages.at(-1).type, 'theme')
  assert.equal(bridge.frame.ready, false)

  await says({ cs: 'state', paused: false })
  assert.equal(bridge.frame.ready, true)

  await act(async () => root.render(createElement(Host, { frameKey: 'two' })))
  assert.equal(bridge.frame.ready, false)
})
