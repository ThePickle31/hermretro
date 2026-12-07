// A restored studio profile's conflict offers adoption only when the backend shows its proof, and the studio gateway
// still bound to the old folder is reloaded by the first-run poll once nothing is installing there.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, check, shows, hides, settle, holdTimers, act, button }) => {
  let state = 'conflict', adoptable = null, snapshot = 'shown', installing = true, reloaded = false
  const requests = [], routed = [], toggles = []
  const studio = { profile: 'default', targetProfile: 'hermretro', connectionId: 'local' }
  const view = extra => ({ ok: true, profile_state: 'owned', installation: 'installation', session: 'session', operation: 'run',
    completed: true, admitted: false, provider_decision: 'skipped', manifest: { bytes: 1, disk_bytes: 1 }, ...extra })
  scenario.status = answered({ ...complete, profile: { name: 'default', is_studio: false, studio: { installed: true } } })
  scenario.doctor = answered(doctor([]))
  scenario.routes = [studio]
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    requests.push(params)
    if (params.action === 'adopt') state = 'connect'
    return view({ state, studio_route: false, snapshot, adoptable: state === 'conflict' ? adoptable : null })
  }
  scenario.requestProfileHook = (route, method, params) => {
    assert.equal(route, studio)
    routed.push(method)
    if (method === 'plugin.hermretro.first_run') {
      return view({ state: reloaded ? 'ready' : 'connect', studio_route: reloaded, snapshot: 'adopted', adoptable: null })
    }
    if (method === 'session.active_list') return { sessions: [] }
    if (method === 'plugin.hermretro.install') return { ok: true, install: { state: installing ? 'running' : 'done', run_id: 'run' } }
    if (method === 'plugins.manage') {
      toggles.push(params.enable)
      reloaded = params.enable
      return { ok: true, gateway_reloaded: true }
    }
    throw new Error(method)
  }
  const poll = holdTimers(1000)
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
    hides('Use this profile')
  })
  check('a reload is refused on the routed studio while it installs', () => {
    assert.ok(routed.includes('plugin.hermretro.install'))
    assert.deepEqual(toggles, [])
  })
  installing = false
  await poll.fire()
  await poll.fire()
  check('the next poll reloads that studio, which then serves the adopted folder', () => {
    assert.deepEqual(toggles, [false, true])
    assert.equal(routed.filter(method => method === 'plugin.hermretro.install').length, 2)
    hides('Use this profile')
  })
  await poll.fire()
  check('a reload that ran is not repeated', () => assert.deepEqual(toggles, [false, true]))
})
