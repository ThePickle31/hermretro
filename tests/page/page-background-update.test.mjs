import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, installAnswer, render, settle, check }) => {
  const updates = []
  let active = [{ title: 'Comet Drift', status: 'working' }]
  scenario.firstRun = { ...scenario.firstRun, snapshot: 'studio-snapshot' }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'maintain') {
      updates.push(params)
      return { ok: true, result: 'updated' }
    }
    return scenario.firstRun
  }
  scenario.byMethod['session.active_list'] = () => ({ sessions: active })
  scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
  scenario.status = answered({ ...complete, auto_update: true, plugin: {
    version: '1.0.0', installed_in: { profile: 'default', linked: false }
  } })
  scenario.doctor = answered(doctor([]))
  scenario.install = installAnswer({ state: 'idle' })
  const row = { name: 'hermretro', update_available: true, update_target: 'new-version' }
  const update = info => answered({ target: { profile: 'default', route: null }, row: info })
  scenario['plugin-update'] = update({ ...row, pinned_sha: 'pinned' })
  scenario['update-busy'] = { ...answered([]), dataUpdatedAt: 1 }
  await render()
  check('a pinned plugin waits for its owner', () => assert.equal(updates.length, 0))
  scenario['plugin-update'] = update(row)
  await render()
  await settle()
  check('a newly started chat blocks a cached idle answer', () => assert.equal(updates.length, 0))
  active = []
  scenario['update-busy'] = { ...answered([]), dataUpdatedAt: 2 }
  await render()
  await settle()
  check('idle maintenance is scoped to the verified studio and offered revision', () => {
    assert.equal(updates.length, 1)
    assert.equal(updates[0].snapshot, 'studio-snapshot')
    assert.equal(updates[0].revision, 'new-version')
  })
  scenario['update-busy'] = { ...answered([]), dataUpdatedAt: 3 }
  await render()
  await settle()
  check('the same revision is applied once', () => assert.equal(updates.length, 1))
})
