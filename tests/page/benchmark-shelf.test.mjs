import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { stacksThatFit } = await import('#pages/benchmark/batches/batch-shelf.js')
const { SETUP_CSS } = await import('#pages/benchmark/setup/setup.css.js')

const styled = html => {
  const dom = new JSDOM(`<!doctype html><style>${SETUP_CSS}</style>${html}`)

  return selector => dom.window.getComputedStyle(dom.window.document.querySelector(selector))
}

test('the floor keeps one place for All batches and holds six stacks at most', () => {
  assert.deepEqual([0, 172, 383, 384, 596, 1020, 1232, 1444, 4000].map(stacksThatFit), [0, 0, 0, 1, 2, 4, 5, 6, 6])
})

test('the shelf is as wide as what stands on it, so the level stays flat only there', () => {
  const style = styled('<div class="cs-bm-setup"><div class="cs-bm-box"></div><nav class="cs-bm-shelf"></nav></div>')

  assert.equal(style('.cs-bm-box').getPropertyValue('width'), '100%')
  assert.equal(style('.cs-bm-shelf').getPropertyValue('width'), 'auto')
})

test('a row of All batches keeps room for its title whatever its cartridges need', () => {
  const style = styled('<ol><li class="cs-bm-listed"></li><li class="cs-bm-listed picking"></li></ol>')

  assert.equal(style('.cs-bm-listed').getPropertyValue('grid-template-columns'), 'minmax(0, 1fr) fit-content(45%) 130px')
  assert.equal(style('.cs-bm-listed.picking').getPropertyValue('grid-template-columns'), 'auto minmax(0, 1fr) fit-content(45%) 130px')
})

test('a menu is never wider than the page, and a long name wraps in it', () => {
  const style = styled('<div class="cs-bm-menu"><div class="cs-bm-choices"><button role="menuitemradio"></button></div></div>')

  assert.equal(style('.cs-bm-menu').getPropertyValue('max-width'), 'min(380px, calc(100cqi - 64px))')
  assert.equal(style('.cs-bm-menu button').getPropertyValue('overflow-wrap'), 'anywhere')
  assert.notEqual(style('.cs-bm-menu button').getPropertyValue('white-space'), 'nowrap')
})

test('only the saved ones scroll in a menu, so its actions and a refusal stay in view', () => {
  const style = styled('<div class="cs-bm-menu"><div class="cs-bm-choices"></div></div>')

  assert.equal(style('.cs-bm-choices').getPropertyValue('overflow-y'), 'auto')
  assert.equal(style('.cs-bm-choices').getPropertyValue('max-height'), '204px')
  assert.equal(style('.cs-bm-menu').getPropertyValue('overflow-y'), 'visible')
})
