import assert from 'node:assert/strict'
import { test } from 'node:test'

import { eslintTools } from '../../tools/bundle/eslint-run.mjs'
import { domAssertions } from '../../tools/bundle/lint-dom-assertions.mjs'

const { eslint } = eslintTools([]) ?? {}

test('the DOM rule catches object diffs and lets small assertions through', { skip: !eslint }, () => {
  const linter = new eslint.Linter()
  const rules = {
    plugins: { hermretro: { rules: { 'dom-assertions': domAssertions } } },
    rules: { 'hermretro/dom-assertions': 'error' }
  }

  const findings = linter.verify([
    "import assert, { strictEqual as same } from 'node:assert/strict'",
    "const frame = () => document.querySelector('iframe')",
    'const loaded = frame()',
    'assert.equal(frame(), loaded)',
    'assert.notEqual(loaded, expected)',
    "same(document.querySelector('iframe'), null)",
    "assert.deepEqual(Array.from(document.querySelectorAll('iframe')), expected)",
    "assert.equal(frame()?.contentWindow, expected)",
    "assert.ok(frame() === loaded, 'the iframe survives')",
    "assert.equal(frame()?.src, 'about:blank')",
    "assert.equal(document.querySelectorAll('iframe').length, 1)",
    "assert.deepEqual(Array.from(document.querySelectorAll('iframe'), frame => frame.src), expected)",
    "assert.deepEqual({ source: 'about:blank' }, expected)",
    "function other(assert) { assert.equal(frame(), loaded) }",
    "const button = () => [...document.querySelectorAll('button')].find(node => node.textContent === 'Open')",
    'assert.equal(button(), undefined)',
    "assert.equal(Array.from(document.querySelectorAll('button')).at(-1), expected)",
    "assert.equal(['a', 'b'].find(value => value === 'a'), 'a')"
  ].join('\n'), rules)

  assert.deepEqual(findings.map(({ ruleId, line }) => [ruleId, line]),
    [4, 5, 6, 7, 8, 16, 17].map(line => ['hermretro/dom-assertions', line]))
})
