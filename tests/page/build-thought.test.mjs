import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><div id="root"></div>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const watches = []

globalThis.ResizeObserver = class {
  constructor(callback) { watches.push(callback) }
  observe() {}
  disconnect() {}
}

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { jsx } = await import('react/jsx-runtime')
const { Said } = await import('#pages/build/transcript/worked.js')

const lines = (scrollHeight, clientHeight) => {
  Object.defineProperty(dom.window.HTMLElement.prototype, 'scrollHeight', { configurable: true, get: () => scrollHeight })
  Object.defineProperty(dom.window.HTMLElement.prototype, 'clientHeight', { configurable: true, get: () => clientHeight })
}

const thought = async ({ scrollHeight, clientHeight }) => {
  lines(scrollHeight, clientHeight)
  const node = document.createElement('div')
  document.body.append(node)
  await act(async () => createRoot(node).render(jsx(Said, { item: { kind: 'thought', text: ' Sprites first, then the map. ' }, thought: true })))
  return node.querySelector('.cs-b-said-text')
}

const click = node => act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
const press = (node, key) => act(async () => { node.dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key })) })

test('a thought shows the thinking bubble and its words', async () => {
  const text = await thought({ scrollHeight: 40, clientHeight: 40 })

  assert.equal(text.textContent, 'Sprites first, then the map.')
  assert.ok(text.parentNode.querySelector('[data-icon="thinking"]') !== null)
})

test('a thought that fits its two lines is plain text', async () => {
  const text = await thought({ scrollHeight: 40, clientHeight: 40 })

  assert.equal(text.dataset.open, 'false')
  assert.equal(text.getAttribute('role'), null)
  await click(text)
  assert.equal(text.dataset.open, 'false')
})

test('a longer thought starts on two lines and opens and folds by click or key', async () => {
  const text = await thought({ scrollHeight: 60, clientHeight: 40 })

  assert.equal(text.getAttribute('role'), 'button')
  assert.equal(text.getAttribute('aria-expanded'), 'false')
  await click(text)
  assert.equal(text.dataset.open, 'true')
  assert.equal(text.getAttribute('aria-expanded'), 'true')
  await click(text)
  assert.equal(text.dataset.open, 'false')
  await press(text, 'Enter')
  assert.equal(text.dataset.open, 'true')
  await press(text, ' ')
  assert.equal(text.dataset.open, 'false')
})

test('a click that ends a text selection leaves a longer thought as it is', async () => {
  const text = await thought({ scrollHeight: 60, clientHeight: 40 })

  dom.window.getSelection().selectAllChildren(text)
  await click(text)
  assert.equal(text.dataset.open, 'false')
  dom.window.getSelection().removeAllRanges()
})

test('a thought that no longer fits once its column narrows becomes one to open', async () => {
  const text = await thought({ scrollHeight: 40, clientHeight: 40 })

  lines(60, 40)
  await act(async () => watches.at(-1)())
  assert.equal(text.getAttribute('role'), 'button')
})
