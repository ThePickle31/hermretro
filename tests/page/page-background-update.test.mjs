import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { localStudioRoute } from './update-route-fixture.mjs'

await runScenario(async ({ act, scenario, answered, complete, doctor, installAnswer, render, settle, check }) => {
  const studio = localStudioRoute(scenario)
  const updates = []
  const reply = Promise.withResolvers()
  const disable = Promise.withResolvers()
  const toggles = []
  scenario.appProfile = 'hermretro'
  scenario.byMethod['plugins.manage'] = params => {
    toggles.push(params.enable)
    if (!params.enable) return disable.promise
    return { ok: true, gateway_reloaded: true }
  }
  let active = [{ title: 'Comet Drift', status: 'working' }]
  scenario.firstRun = { ...scenario.firstRun, snapshot: 'studio-snapshot' }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'maintain') {
      updates.push(params)
      return reply.promise
    }
    return scenario.firstRun
  }
  scenario.byMethod['session.active_list'] = () => ({ sessions: active })
  scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
  scenario.status = answered({ ...complete, auto_update: true, plugin: {
    version: '1.0.0', installed_in: { profile: 'hermretro', linked: false }
  } })
  scenario.doctor = answered(doctor([]))
  scenario.install = installAnswer({ state: 'idle' })
  const row = { name: 'hermretro', update_available: true, update_target: 'new-version' }
  const update = info => answered({ target: { profile: 'hermretro', route: null }, row: info })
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
  scenario.status = answered({ ...scenario.status.data, restart_needed: true })
  scenario['plugin-update'] = update({ ...row, update_target: 'newer-version' })
  await render()
  await settle()
  assert.deepEqual(toggles, [], 'the existing maintenance request still holds the lock')
  reply.reject(new Error('Update acknowledgement lost'))
  await settle()
  assert.deepEqual(toggles, [false])
  await act(async () => { scenario.connectionId = 'another-source'; scenario.appProfile = 'work' })
  await act(async () => disable.resolve({ ok: true }))
  await settle()
  check('activation of the downloaded update takes priority over another advertised version', () => {
    assert.equal(updates.length, 1)
    assert.deepEqual(toggles, [false, true])
    assert.equal(scenario.calls.filter(call => call[0] === 'requestProfile' && call[1] === studio.profile && call[2] === 'plugins.manage').length, 2)
    assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === 'plugins.manage'))
  })
})
