// A fold's body stays for its closing transition and moves only once it has opened or closed in view
// (page/pages/build/transcript/fold-body.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><div id="root"></div>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { jsx } = await import('react/jsx-runtime')
const { useFoldBody } = await import('../../page/pages/build/transcript/fold-body.js')

let seen = null

function Fold({ shown }) {
  seen = useFoldBody(shown)

  return seen.drawn ? jsx('div', { className: 'body', onTransitionEnd: seen.onTransitionEnd }) : null
}

async function fold(reduce) {
  dom.window.matchMedia = reduce === undefined ? undefined : () => ({ matches: reduce })
  const root = createRoot(document.getElementById('root'))
  const show = shown => act(async () => root.render(jsx(Fold, { shown })))

  return { show, close: () => act(async () => root.unmount()) }
}

test('a closing fold keeps its body until its transition ends', async () => {
  const { show, close } = await fold(false)

  await show(true)
  assert.deepEqual([seen.drawn, seen.moved], [true, false])
  await show(false)
  assert.deepEqual([seen.drawn, seen.moved], [true, true])
  await act(async () => document.querySelector('.body').dispatchEvent(new dom.window.Event('transitionend', { bubbles: true })))
  assert.equal(seen.drawn, false)
  await close()
})

test('with reduced motion, or where the browser cannot say, the body goes at once', async () => {
  for (const reduce of [true, undefined]) {
    const { show, close } = await fold(reduce)

    await show(true)
    await show(false)
    assert.equal(seen.drawn, false)
    await close()
  }
})
