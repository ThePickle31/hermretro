// A restored studio profile's conflict offers adoption only when the backend shows its proof.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, settle, holdTimers }) => {
  let adoptable = null
  const requests = []
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    requests.push(params)
    if (params.action === 'adopt') adoptable = null
    return { ok: true, state: 'conflict', studio_route: false, profile_state: 'conflict', installation: 'installation',
      session: 'session', snapshot: 'snapshot', operation: 'run', adoptable, manifest: { bytes: 1, disk_bytes: 1 } }
  }
  const poll = holdTimers(4000)
  await render()
  await settle()
  check('a conflict without proof offers only Check again', () => {
    shows('A different profile already uses the name hermretro.'); shows('Check again'); hides('Use this profile')
  })
  adoptable = 'proof'
  await poll.fire()
  await settle()
  check('a conflict with proof offers Use this profile', () => { shows('Use this profile'); shows('Check again') })
  await click('Use this profile')
  await settle()
  check('the press sends the shown session, snapshot and proof, then reads the conflict again', () => {
    const adopt = requests.filter(params => params.action === 'adopt')
    assert.deepEqual(adopt, [{ action: 'adopt', session: 'session', snapshot: 'snapshot', adoptable: 'proof' }])
    hides('Use this profile')
  })
})
