// A restored studio profile's conflict offers adoption only when the backend shows its proof.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, check, shows, hides, settle, holdTimers, act, button }) => {
  let adoptable = null, snapshot = 'shown'
  const requests = []
  const studio = { profile: 'default', targetProfile: 'hermretro', connectionId: 'local' }
  const toggles = []
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  scenario.routes = [studio]
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    requests.push(params)
    if (params.action === 'adopt') adoptable = null
    return { ok: true, state: 'conflict', studio_route: false, profile_state: 'conflict', installation: 'installation',
      session: 'session', snapshot, operation: 'run', adoptable, manifest: { bytes: 1, disk_bytes: 1 } }
  }
  scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'done', run_id: 'run' } })
  scenario.requestProfileHook = (route, method, params) => {
    assert.deepEqual([route, method], [studio, 'plugins.manage'])
    toggles.push(params.enable)
    return { ok: true, gateway_reloaded: true }
  }
  const poll = holdTimers(4000)
  await render()
  await settle()
  check('a conflict without proof offers only Check again', () => {
    shows('A different profile already uses the name hermretro.'); shows('Check again'); hides('Use this profile')
  })
  adoptable = 'proof'
  await poll.fire()
  check('a conflict with proof offers Use this profile', () => { shows('Use this profile'); shows('Check again') })
  const node = button('Use this profile')
  const shownPress = node[Object.keys(node).find(key => key.startsWith('__reactProps'))].onClick
  adoptable = 'newer'
  snapshot = 'newer'
  await poll.fire()
  await act(async () => shownPress())
  await settle()
  check('the press sends the session, snapshot and proof it was shown with, not a newer poll', () => {
    const adopt = requests.filter(params => params.action === 'adopt')
    assert.deepEqual(adopt, [{ action: 'adopt', session: 'session', snapshot: 'shown', adoptable: 'proof' }])
  })
  check('the studio still serving the old folder has its plugin reloaded', () => {
    assert.deepEqual(toggles, [false, true])
  })
})
