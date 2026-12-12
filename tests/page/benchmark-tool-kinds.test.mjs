import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { kindOf, toolKinds } = await import('#pages/benchmark/tool-kinds.js')

test('representative HermRetro tools map to expected benchmark kinds and unknown tools default to Other', () => {
  assert.equal(kindOf('chromatic_rom_build'), 'Builds and playtests')
  assert.equal(kindOf('chromatic_emulator_step'), 'Builds and playtests')
  assert.equal(kindOf('chromatic_scene_create'), 'Scenes and scripts')
  assert.equal(kindOf('chromatic_sprite_edit'), 'Art and sound')
  assert.equal(kindOf('chromatic_future_tool_example'), 'Other')
})

test('Hermes\'s own tools have their kinds, and a tool no kind names is Other', () => {
  assert.deepEqual(
    ['skill_view', 'tool_describe', 'terminal', 'read_file', 'patch', 'vision_analyze', 'delegate_task', 'web_search'].map(kindOf),
    ['Guides', 'Guides', 'Files and terminal', 'Files and terminal', 'Files and terminal', 'Art and sound', 'Helpers', 'Other']
  )
})

test('the kinds hold their tools in the kinds\' order, each with every run\'s calls', () => {
  const runs = [{ result: { tools: { chromatic_rom_build: 2, skill_view: 3, chromatic_emulator_step: 5 } } }, { result: { tools: { skill_view: 1, todo: 4 } } }, { result: null }]

  assert.deepEqual(toolKinds(runs), [
    { name: 'Guides', tools: [{ name: 'skill_view', counts: [3, 1, 0] }], counts: [3, 1, 0] },
    {
      name: 'Builds and playtests',
      tools: [{ name: 'chromatic_emulator_step', counts: [5, 0, 0] }, { name: 'chromatic_rom_build', counts: [2, 0, 0] }],
      counts: [7, 0, 0]
    },
    { name: 'Other', tools: [{ name: 'todo', counts: [0, 4, 0] }], counts: [0, 4, 0] }
  ])
})
