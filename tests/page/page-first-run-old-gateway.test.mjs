import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, complete, mount, page, check, settle, shows }) => {
  scenario.storage = { page: 'emulator', emulatorGame: 'aaa111aaa111' }
  scenario.byMethod['plugin.hermretro.first_run'] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
  scenario.byMethod['plugin.hermretro.status'] = { ...complete, plugin: { id: 'hermretro', version: '0.0.12' }, restart_needed: true }
  scenario.byMethod['plugin.hermretro.game_build_status'] = { ok: true, game: { id: 'aaa111aaa111', title: 'Comet Drift' } }
  scenario.byMethod['plugin.hermretro.games'] = { ok: true, games: [] }
  await mount(page)
  await settle()
  const asked = () => scenario.calls.map(([, method]) => method)
  check('a studio gateway without first_run gets the screen that loads the current plugin', () => {
    shows('Load the current HermRetro plugin')
    assert.equal(asked().includes('plugin.hermretro.first_run'), true)
  })
  check('the page reads no game build and no shelf from it', () => {
    assert.equal(asked().includes('plugin.hermretro.game_build_status'), false)
    assert.equal(asked().includes('plugin.hermretro.games'), false)
  })
}, { liveQueries: ['status', 'doctor', 'gameBuildStatus', 'games'] })
