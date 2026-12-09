import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><style>.cs-b-said-text { line-height: 20px; }</style><div id="root"></div>')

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

let measures = 0

const lines = count => {
  Object.defineProperty(dom.window.HTMLElement.prototype, 'scrollHeight', {
    configurable: true,
    get: () => {
      measures += 1

      return count * 20
    }
  })
}

const streamed = async count => {
  lines(count)
  const node = document.createElement('div')
  const root = createRoot(node)
  const say = text => act(async () => root.render(jsx(Said, { item: { kind: 'thought', text }, thought: true })))

  document.body.append(node)
  await say('Sprites first')

  return { say, text: node.querySelector('.cs-b-said-text') }
}

const thought = async count => {
  lines(count)
  const node = document.createElement('div')
  document.body.append(node)
  await act(async () => createRoot(node).render(jsx(Said, { item: { kind: 'thought', text: ' Sprites first, then the map. ' }, thought: true })))
  return node.querySelector('.cs-b-said-text')
}

const click = node => act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
const press = (node, key) => act(async () => { node.dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key })) })

test('a thought shows the thinking bubble and its words', async () => {
  const text = await thought(2)

  assert.equal(text.textContent, 'Sprites first, then the map.')
  assert.ok(text.parentNode.querySelector('[data-icon="thinking"]') !== null)
})

test('a thought that fits its two lines is plain text', async () => {
  const text = await thought(2)

  assert.equal(text.dataset.open, 'false')
  assert.equal(text.getAttribute('role'), null)
  await click(text)
  assert.equal(text.dataset.open, 'false')
})

test('a longer thought starts folded and opens and folds by click or key', async () => {
  const text = await thought(3)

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
  const text = await thought(3)

  dom.window.getSelection().selectAllChildren(text)
  await click(text)
  assert.equal(text.dataset.open, 'false')
  dom.window.getSelection().removeAllRanges()
})

test('a thought that no longer fits once its column narrows becomes one to open', async () => {
  const text = await thought(2)

  lines(3)
  await act(async () => watches.at(-1)())
  assert.equal(text.getAttribute('role'), 'button')
})

test('an open thought that fits once its column widens is plain text again', async () => {
  const text = await thought(3)

  await click(text)
  lines(2)
  await act(async () => watches.at(-1)())
  assert.equal(text.getAttribute('role'), null)
})

test('opening or folding a thought tells the conversation around it', async () => {
  const text = await thought(3)
  const folds = []

  document.body.addEventListener('cs-b-fold', event => folds.push([event.target === text, event.detail.closing]))
  await click(text)
  await press(text, 'Enter')
  assert.deepEqual(folds, [[true, false], [true, true]])
})

test('a thought that streams past its two lines becomes one to open', async () => {
  const { say, text } = await streamed(1)

  lines(3)
  await say('Sprites first, then the map, then the title screen.')
  assert.equal(text.getAttribute('role'), 'button')
})

test('a long thought is not measured again for each piece that streams in', async () => {
  const { say, text } = await streamed(3)

  const watching = watches.length

  measures = 0
  await say('Sprites first, then')
  await say('Sprites first, then the map.')
  assert.equal(measures, 0)
  assert.equal(watches.length, watching)
  assert.equal(text.getAttribute('role'), 'button')
  lines(1)
  await act(async () => watches.at(-1)())
  assert.equal(text.getAttribute('role'), null)
})

test('a long thought replaced by other words is measured again', async () => {
  const { say, text } = await streamed(3)

  lines(1)
  await say('Done.')
  assert.equal(text.getAttribute('role'), null)
})
