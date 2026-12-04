// A remounted installer observes other work, pauses only its own run and recovers with the recorded operation.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, act, root, render, settle, button, click, check, shows, nav, holdTimers }) => {
  const clock = holdTimers()
  let run = 'external', state = 'running', cancelled = false
  const actions = []
  const mount = async () => {
    await act(async () => root.render(null))
    await render(); await settle()
  }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    const action = params.action ?? 'status'
    actions.push(action)
    if (action === 'retry_install') { assert.equal(params.operation, 'mine'); run = 'next'; state = 'running' }
    return { ok: true, state: 'installing', studio_route: true, installation: 'local', profile_state: 'owned', admitted: true,
      session: 'studio', operation: run === 'next' ? 'next' : 'mine', snapshot: 'studio', provider_decision: 'skipped' }
  }
  scenario.byMethod['plugin.hermretro.install'] = params => {
    if (params.action === 'cancel') {
      assert.equal(params.run_id, 'mine')
      cancelled = true
      state = 'cancelled'
    }
    return { ok: true, install: { state, run_id: run, fraction: .42, current: 'cli' } }
  }
  await mount()
  check('a different installer is observable and cannot be paused', () => {
    assert.equal(nav(), null); shows('42%'); assert.ok(!button('Pause'))
    assert.deepEqual(actions, ['status'])
  })
  run = 'mine'
  await mount(); await click('Pause'); await settle()
  check('pausing names the recorded run and enables resume', () => { assert.ok(cancelled); assert.ok(button('Resume install')) })
  await click('Resume install'); await settle()
  check('resume attaches to the replacement run without new consent or profile creation', () => {
    assert.ok(actions.includes('retry_install'))
    assert.ok(!actions.some(a => ['profile','begin'].includes(a)))
    assert.ok(button('Pause'))
  })
  state = 'cancelled'
  await clock.fire()
  assert.ok(button('Resume install'))
  state = 'running' // A second window resumed the install.
  await clock.fire()
  check('a paused window observes the resumed install without issuing another retry', () => {
    assert.ok(button('Pause'))
    assert.equal(actions.filter(action => action === 'retry_install').length, 1)
  })
  scenario.byMethod['plugin.hermretro.install'] = () => { throw new Error('Gateway disconnected') }
  await mount()
  check('an unavailable progress read stays recoverable', () => { shows('Gateway disconnected'); assert.ok(button('Check again')); assert.equal(nav(), null) })
})
