import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ check, render, scenario, settle, shows }) => {
  scenario.byMethod['plugin.hermretro.page_art'] = () => ({ ok: false, code: 'UNAVAILABLE', error: 'not here' })
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ok: true, state: 'connect', studio_route: false, profile_state: 'owned', installation: 'installation',
    completed: true, provider_decision: 'skipped', image_decision: 'set', session: 'session', snapshot: 'snapshot', operation: 'run' })

  await render()
  await settle()
  check('a setup screen without a provider picker asks for no pictures', () => {
    shows('Setup')
    assert.equal(scenario.calls.filter(call => call.includes('plugin.hermretro.page_art')).length, 0)
  })
}, { liveQueries: ['page-art'] })
