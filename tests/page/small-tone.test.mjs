import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { Small, Facts } = await import('#shared/ui/text.jsx')
const { JSDOM } = await import('jsdom')
const { PAGES } = await import('#pages/index.js')
const { composeStyles } = await import('#app/style.js')
const { DeviceSoftwareBody } = await import('#app/setup/hardware-steps.js')

test('small print stays readable and an unsupported device uses the warning colour', () => {
  assert.equal(Small({ children: 'plain' }).props.className, 'cs-small')
  assert.equal(Small({ children: 'plain', tone: 'unknown' }).props.className, 'cs-small')
  const cli = { state: 'unsupported', detail: 'Unavailable' }
  const warning = DeviceSoftwareBody({ status: { data: { deps: { device_cli: cli } } }, step: {} })
  assert.equal(warning.type, Small)
  assert.equal(Small(warning.props).props.className, 'cs-small cs-warn')
  assert.equal(Small(warning.props).props.children, cli.detail)
})

test('the page stylesheet defines real warning, error and success colours', t => {
  const dom = new JSDOM(`<!doctype html><style>${composeStyles(PAGES)}</style>`)
  t.after(() => dom.window.close())
  const rules = [...dom.window.document.styleSheets[0].cssRules]

  for (const [tone, colour] of [['warn', 'yellow'], ['bad', 'red'], ['good', 'green']]) {
    const rule = rules.find(item => item.selectorText === `.cs-${tone}`)
    assert.equal(rule?.style.getPropertyValue('color'), `var(--ui-${colour})`, tone)
  }
})

test('JSX source renders through the same React runtime as the page', () => {
  const [term, detail] = Facts({ rows: [['version', '1.0']] }).props.children
  assert.deepEqual([term.type, term.key, term.props.children], ['dt', 't-version', 'version'])
  assert.deepEqual([detail.type, detail.key, detail.props.children], ['dd', 'd-version', '1.0'])
})
