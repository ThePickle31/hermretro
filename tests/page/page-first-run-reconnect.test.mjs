import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, scenario, render, settle, click, button, nav, shows, check, holdTimers, dom }) => {
  const clock = holdTimers()
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  scenario.routes = [route]
  const unsupported = () => { throw Object.assign(new Error('method not found'), { code: -32601 }) }
  let current = false, enabled = false, polls = 0
  const actions = []
  let disableAck
  const studio = { ok: true, state: 'connect', profile_state: 'owned', installation: 'here', session: 'mine', snapshot: 'snapshot' }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (scenario.connectionId === 'other') return { ok: true, state: 'welcome' }
    if (!current) return unsupported()
    if (params.action === 'repair_profile') {
      assert.equal(params.snapshot, studio.snapshot)
      enabled = true
    }
    return studio
  }
  scenario.requestProfileHook = (_route, method, params) => {
    if (method === 'plugin.hermretro.first_run') {
      if (!enabled) return unsupported()
      if (params.action === 'verify') return { ok: false, code: 'RESTART_REQUIRED', error: 'Reconnect to the updated HermRetro plugin.' }
      if (params.action === 'install') {
        actions.push(params.action)
        polls++
        throw new Error('Start acknowledgement lost')
      }
      return { ...studio, state: 'installing', studio_route: true, operation: 'tools', admitted: polls > 0, provider_decision: 'skipped' }
    }
    if (method === 'plugin.hermretro.status') {
      assert.deepEqual(params, { sync: false })
      return { ok: true, plugin: { id: 'hermretro' }, restart_needed: true, profile: { is_studio: true } }
    }
    if (method === 'session.active_list') return { sessions: [] }
    if (method === 'plugins.manage') {
      assert.equal(_route, route)
      actions.push(params.enable)
      if (!params.enable && disableAck) return disableAck.promise
      if (params.enable) current = true
      return { ok: true, gateway_reloaded: true }
    }
    assert.equal(method, 'plugin.hermretro.install')
    if (polls === 4) return { ok: true, install: { state: 'done', run_id: 'tools', fraction: 1 } }
    if (polls === 2) { polls++; throw new Error('Status timeout') }
    return { ok: true, install: polls ? { state: 'running', run_id: 'tools', fraction: .48 } : { state: 'idle' } }
  }
  await render(); await settle()
  check('the released gateway offers activation while setup remains gated', () => {
    assert.ok(button('Load updated plugin')); assert.equal(nav(), null); assert.deepEqual(actions, [])
  })
  await click('Load updated plugin'); await settle()
  check('activation reloads the gateway and offers to restore the unreachable studio', () => {
    assert.deepEqual(actions, [false, true]); assert.ok(button('Repair studio profile'))
  })
  await click('Repair studio profile'); await settle()
  await clock.fire()
  shows('48%')
  polls = 2
  await clock.fire()
  check('a lost acknowledgement and later timeout preserve the same install', () => {
    assert.deepEqual(actions, [false, true, 'install'])
    shows('48%'); assert.ok(button('Pause'))
    const veil = dom.window.document.querySelector('.cs-fr').style.getPropertyValue('--cs-fr-veil')
    assert.ok(Number(veil) > 0 && Number(veil) < 1)
  })
  polls = 4
  await clock.fire()
  check('a completed install exposes a verification failure and a recovery action', () => {
    shows('Reconnect to the updated HermRetro plugin.')
    assert.ok(button('Check again'))
    assert.equal(nav(), null)
  })
  current = false
  enabled = false
  await click('Check again'); await settle()
  disableAck = Promise.withResolvers()
  await click('Load updated plugin')
  assert.equal(actions.at(-1), false)
  await act(async () => { scenario.connectionId = 'other'; scenario.appProfile = 'work' })
  await settle()
  await act(async () => disableAck.resolve({ ok: true }))
  await settle()
  check('switching connections during disable restores the original routed plugin', () => {
    assert.deepEqual(actions.slice(-2), [false, true])
    assert.ok(button('Setup HermRetro'))
    assert.equal(nav(), null)
  })
})
