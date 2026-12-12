import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { RUN_CSS } = await import('#pages/benchmark/run/run.css.js')

test('a run\'s facts wrap onto rows 12 px apart', () => {
  const dom = new JSDOM(`<!doctype html><style>${RUN_CSS}</style><div class="cs-bm-hero"><div class="cs-bm-stats"></div></div>`)
  const style = dom.window.getComputedStyle(dom.window.document.querySelector('.cs-bm-stats'))

  assert.equal(style.getPropertyValue('flex-wrap'), 'wrap')
  assert.equal(style.getPropertyValue('row-gap'), '12px')
})
