import assert from 'node:assert/strict'
import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { ALIASES } from '../../tools/bundle/bundle.mjs'
import { eslintTools, ROOT } from '../../tools/bundle/eslint-run.mjs'
import { ALIAS, RULES } from '../../tools/bundle/lint-rules.mjs'

const { eslint } = eslintTools([]) ?? {}
const config = { plugins: { hermretro: { rules: RULES } }, rules: { 'hermretro/boundaries': 'error' } }
const PROBES = ['#app/studio-page.js', '#pages/index.js', '#pages/build/probe.js', '#shared/ui/probe.js', '#frame/view.js', '#sdk']

function reported(file, specs) {
  const source = specs.map((spec, index) => `import * as probe${index} from '${spec}'`).join('\n')

  return new eslint.Linter({ cwd: ROOT }).verify(source, config, { filename: path.join(ROOT, file) }).filter(found => found.ruleId === 'hermretro/boundaries').length
}

test('a forbidden import across layers is reported, an allowed one is not', { skip: !eslint }, () => {
  const imports = [
    ['page/pages/build/probe.js', '#pages/games/probe.js', 1],
    ['page/pages/build/probe.js', '#pages/games/index.js', 0],
    ['page/pages/build/probe.js', '#app/studio-page.js', 1],
    ['page/pages/build/probe.js', '#app/events.js', 0],
    ['page/shared/ui/probe.js', '#app/events.js', 1],
    ['page/shared/ui/probe.js', '#shared/styles/probe.js', 0],
    ['page/frame/probe.js', '#sdk', 1],
    ['page/frame/probe.js', '#shared/player/probe.js', 0]
  ]

  assert.deepEqual(imports.map(([file, spec]) => [file, spec, reported(file, [spec])]), imports)
})

test('every top-level folder of page/ has a layer', { skip: !eslint }, () => {
  const folders = readdirSync(path.join(ROOT, 'page'), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)

  for (const folder of folders) {
    assert.ok(reported(`page/${folder}/probe.js`, PROBES) > 0,
      `page/${folder}/ has no layer: its imports are never checked. FIX: give it one in zone() in tools/bundle/lint-rules.mjs, with the imports it may make`)
  }
})

test("the rule's aliases are the bundler's", () => {
  const folder = to => statSync(path.join(ROOT, to)).isDirectory()
  const expected = Object.fromEntries(Object.entries(ALIASES).map(([alias, to]) => folder(to) ? [`${alias}/`, `${to}/`] : [alias, to]))

  assert.deepEqual(ALIAS, expected, 'FIX: make ALIAS in tools/bundle/lint-rules.mjs match ALIASES in tools/bundle/bundle.mjs')
})
