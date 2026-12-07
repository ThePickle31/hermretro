// A restored studio profile's conflict offers adoption only when the backend shows its proof. A studio gateway still
// bound to the old folder asks for a restart, whether the ambient gateway or only that studio answers first run.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, check, shows, hides, settle, holdTimers, act, button, nav }) => {
  let state = 'conflict', adoptable = null, snapshot = 'shown', ambient = true, restarted = false
  const requests = [], routed = []
  const studio = { profile: 'default', targetProfile: 'hermretro', connectionId: 'local' }
  const view = extra => ({ ok: true, profile_state: 'owned', installation: 'installation', session: 'session', operation: 'run',
    completed: true, admitted: false, provider_decision: 'skipped', manifest: { bytes: 1, disk_bytes: 1 }, ...extra })
  scenario.status = answered({ ...complete, profile: { name: 'default', is_studio: false, studio: { installed: true } } })
  scenario.doctor = answered(doctor([]))
  scenario.routes = [studio]
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (!ambient) throw Object.assign(new Error('unknown method'), { code: -32601 })
    requests.push(params)
    if (params.action === 'adopt') state = 'connect'
    return view({ state, studio_route: false, snapshot, adoptable: state === 'conflict' ? adoptable : null })
  }
  scenario.requestProfileHook = (route, method) => {
    routed.push([route, method])
    return view({ state: restarted ? 'ready' : 'connect', studio_route: restarted, snapshot: 'adopted', adoptable: null })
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
  })
  check('a studio still serving the old folder asks for a restart', () => {
    shows('Restart Hermes to finish.'); shows('Check again'); hides('Use this profile'); hides('Connecting to the studio')
  })
  await poll.fire()
  check('the restart message stays while the studio is stale', () => {
    shows('Restart Hermes to finish.'); hides('Connecting to the studio')
  })
  ambient = false
  await poll.fire()
  check('it stays when only that studio answers first run', () => {
    shows('Restart Hermes to finish.'); hides('Connecting to the studio')
  })
  restarted = true
  await poll.fire()
  check('the restarted studio answering on its route clears it and opens the studio', () => {
    hides('Restart Hermes to finish.'); assert.ok(nav())
  })
  check('only the studio route is asked, and only for first run: nothing switches the plugin', () => {
    assert.ok(routed.length)
    assert.ok(routed.every(([route, method]) => route === studio && method === 'plugin.hermretro.first_run'))
  })
})
