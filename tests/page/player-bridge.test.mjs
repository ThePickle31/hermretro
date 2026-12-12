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
const { forwardsGameKey, usePlayerBridge } = await import('../../page/shared/player/bridge.js')
const { claimLive, LIVE_PLAYER } = await import('../../page/shared/player/live.js')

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

test('the game goes to another player once the frame that keeps its battery save kept it; a failed save keeps the frame, its game running', async t => {
  const root = createRoot(document.body.appendChild(document.createElement('div')))
  const frame = document.querySelector('iframe')
  const frameRef = { current: frame }
  const flushes = []
  const resumed = []
  frame.contentWindow.postMessage = message => (message.type === 'flush' ? flushes.push(message.id) : message.type === 'resume' && resumed.push(message))
  const says = data => act(async () => window.dispatchEvent(new window.MessageEvent('message', { source: frame.contentWindow, data })))

  function Host() {
    usePlayerBridge({ ctx: { setTimeout: () => () => {} }, frameKey: 'one', frameRef, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
  })

  await act(async () => root.render(createElement(Host)))
  LIVE_PLAYER.set('page')
  await says({ cs: 'listening', saves: false })
  claimLive('side:demo')
  assert.deepEqual([LIVE_PLAYER.get(), flushes], ['side:demo', []], 'a frame that keeps no save goes at once')

  await says({ cs: 'listening', saves: true })
  await act(async () => claimLive('page'))
  assert.deepEqual([LIVE_PLAYER.get(), flushes.length], ['side:demo', 1])
  await says({ cs: 'flushed', id: flushes[0], kept: false })
  assert.deepEqual([LIVE_PLAYER.get(), resumed.length], ['side:demo', 1], 'a save that failed keeps the frame')

  await act(async () => claimLive('page'))
  await says({ cs: 'flushed', id: flushes[1], kept: true })
  assert.deepEqual([LIVE_PLAYER.get(), resumed.length], ['page', 1])
})

test('W, A, S and D are forwarded in either case, but not with Ctrl, Cmd or Alt, nor while typing', () => {
  const root = document.getElementById('root')
  const field = root.appendChild(document.createElement('textarea'))
  const wasd = ['w', 'a', 's', 'd', 'W', 'A', 'S', 'D']

  assert.deepEqual(wasd.filter(key => forwardsGameKey({ key, target: root })), wasd)
  assert.deepEqual(
    wasd.flatMap(key => ['ctrlKey', 'metaKey', 'altKey'].filter(held => forwardsGameKey({ key, target: root, [held]: true }))),
    []
  )
  assert.deepEqual(wasd.filter(key => forwardsGameKey({ key, target: field })), [])
  field.remove()
})

test('with a scope, W, A, S and D reach the game only while the last pointer press was inside it', async t => {
  const host = document.body.appendChild(document.createElement('div'))
  const scope = document.body.appendChild(document.createElement('div'))
  const outside = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  const frame = document.querySelector('iframe')
  const keys = []
  frame.contentWindow.postMessage = message => message.type === 'key' && message.down && keys.push(message.key)
  const press = key => act(async () => {
    window.dispatchEvent(new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
    window.dispatchEvent(new window.KeyboardEvent('keyup', { key, bubbles: true, cancelable: true }))
  })
  const click = element => act(async () => element.dispatchEvent(new window.Event('pointerdown', { bubbles: true })))

  function Host() {
    usePlayerBridge({ ctx: { setTimeout: () => () => {} }, frameRef: { current: frame }, scopeRef: { current: scope }, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
    host.remove()
    scope.remove()
    outside.remove()
  })

  await act(async () => root.render(createElement(Host)))
  await press('w')
  assert.deepEqual(keys, [], 'nothing reaches the game before a click inside the scope')

  await click(scope)
  await press('w')
  await press('D')
  assert.deepEqual(keys, ['w', 'D'])

  await click(outside)
  await press('a')
  assert.deepEqual(keys, ['w', 'D'], 'a click elsewhere on the page keeps the keys there')
})

test('a key comes up in the game as it went down, though a modifier changed its value meanwhile', async t => {
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  const frame = document.querySelector('iframe')
  const sent = []
  frame.contentWindow.postMessage = message => message.type === 'key' && sent.push([message.key, message.code, message.down])
  const key = (type, init) => act(async () => window.dispatchEvent(new window.KeyboardEvent(type, { bubbles: true, cancelable: true, ...init })))

  function Host() {
    usePlayerBridge({ ctx: { setTimeout: () => () => {} }, frameRef: { current: frame }, visible: true })
    return null
  }

  t.after(async () => {
    await act(async () => root.unmount())
    host.remove()
  })

  await act(async () => root.render(createElement(Host)))

  const cases = [
    ['d', '\u2202', 'KeyD', { altKey: true }],
    ['d', 'D', 'KeyD', { shiftKey: true }],
    ['z', '\u03a9', 'KeyZ', { altKey: true }]
  ]

  for (const [pressed, released, code, modifier] of cases) {
    sent.length = 0
    await key('keydown', { key: pressed, code })
    await key('keyup', { key: released, code, ...modifier })
    assert.deepEqual(sent, [[pressed, code, true], [pressed, code, false]], `released as ${released}`)
  }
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

test('custom bindings replace stock keys and the engine always reserves P for Select', async () => {
  const { bindingsFor, gameKey } = await import('../../page/shared/player/keys.js')
  const bindings = bindingsFor({ a: ['u'], up: ['i'], start: [], select: ['Shift'] })
  const keys = ['ArrowUp', 'w', 'u', 'i', 'z', 'j', 'Enter', 'p', 'Shift']
  assert.deepEqual(keys.filter(key => forwardsGameKey({ key }, bindings)), ['u', 'i', 'Enter', 'p'])
  assert.equal(gameKey('u', bindings), 'U')
  assert.equal(gameKey('z', bindings), null)
})
