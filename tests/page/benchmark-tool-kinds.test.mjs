import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { kindOf, toolKinds } = await import('#pages/benchmark/batches/tool-kinds.js')

test('the original tool groups stay classified while future names can fall back to Other', () => {
  const manifest = readFileSync(new URL('../../plugin.yaml', import.meta.url), 'utf8')
  const declared = manifest.split('provides_tools:\n')[1].split('\n').filter(line => line.startsWith('  - ')).map(line => line.slice(4).trim())
  const expected = {
    Project: `
      game_info plan_ask plan_progress plan_review session_status project_discover project_select
      project_create project_create_blank project_inspect project_inventory project_refresh settings_update
      engine_field_inspect engine_field_update world_dependencies`,
    'Scenes and scripts': `
      scene_create scene_update actor_create dialogue_update tilemap_atlas_create tilemap_create
      tilemap_inspect tilemap_edit tilemap_compile scene_inspect scene_delete scene_apply actor_inspect
      actor_update actor_delete trigger_inspect trigger_create trigger_update trigger_delete script_inspect
      script_edit script_transition event_describe variable_inspect variable_set variable_delete
      collision_inspect collision_edit dialogue_analyze dialogue_preview`,
    'Art and sound': `
      graphics_analyze graphics_reduce graphics_to_c asset_import asset_inspect music_compose asset_update
      asset_delete sprite_inspect sprite_edit sprite_preview sprite_contact_sheet palette_inspect
      palette_create palette_update palette_assign palette_paint graphics_analyze_scene graphics_preview_scene`,
    'Builds and playtests': `
      present_game playtest build_report web_build web_preview web_preview_close rom_build rom_inspect
      toolchain_prepare toolchain_doctor emulator_run emulator_replay emulator_step emulator_observe
      emulator_inspect emulator_audio emulator_status emulator_close emulator_review emulator_checkpoint
      emulator_recording emulator_clip emulator_debug`,
    Other: 'studio_device_cli game_publish device_capture device setup flash play'
  }
  for (const [kind, tools] of Object.entries(expected)) {
    for (const short of tools.trim().split(/\s+/)) {
      const name = `chromatic_${short}`
      assert.ok(declared.includes(name), name)
      assert.equal(kindOf(name), kind, name)
    }
  }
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
