import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<div id="root"></div><iframe></iframe>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { usePlayerBridge } = await import('../../page/shared/player/bridge.js')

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
    dom.window.close()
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
