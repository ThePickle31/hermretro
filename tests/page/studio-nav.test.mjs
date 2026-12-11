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
const { StudioNav } = await import('#app/nav.js')

const PAGES = [{ id: 'build', label: 'Build' }, { id: 'games', label: 'Games' }, { id: 'emulator', label: 'Emulator' }]
const SPANS = { 'Studio pages': [0, 200], Build: [0, 90], Games: [90, 180], Emulator: [180, 290] }

test('a page change scrolls only the tab strip, so the current page\'s tab is in view', async () => {
  dom.window.HTMLElement.prototype.getBoundingClientRect = function () {
    const [left, right] = SPANS[this.getAttribute('aria-label') ?? this.textContent] ?? [0, 0]
    const shift = this.matches('nav') ? 0 : this.closest('nav').scrollLeft

    return { left: left - shift, right: right - shift }
  }
  const node = document.createElement('div')
  const root = createRoot(node)
  const draw = page => act(async () => root.render(jsx(StudioNav, { pages: PAGES, nav: { page }, onGo: () => {}, onRefresh: () => {}, options: { open: false, toggle: () => {} } })))
  const strip = () => node.querySelector('nav[aria-label="Studio pages"]')

  document.body.append(node)
  await draw('build')
  assert.equal(strip().scrollLeft, 0)
  await draw('emulator')
  assert.equal(strip().scrollLeft, 90)
  await draw('build')
  assert.equal(strip().scrollLeft, 0)
  await act(async () => root.unmount())
})
