import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { RUN_CSS } = await import('#pages/benchmark/run.css.js')

test('a run\'s facts wrap beside its game, so all seven fit a pane of about 1,010 px', () => {
  const dom = new JSDOM(`<!doctype html><style>${RUN_CSS}</style><div class="cs-bm-hero"><div class="cs-bm-stats"></div></div>`)
  const style = dom.window.getComputedStyle(dom.window.document.querySelector('.cs-bm-stats'))

  assert.equal(style.getPropertyValue('flex-wrap'), 'wrap')
  assert.equal(style.getPropertyValue('row-gap'), '12px')
})
