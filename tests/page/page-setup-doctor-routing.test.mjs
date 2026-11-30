import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, click, settle, check, answered, complete, doctor }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const ambientStatus = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
  const ambientDoctor = doctor([])
  const studioDoctor = doctor(['cli'])
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  const pending = Promise.withResolvers()

  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.status = answered(ambientStatus)
  scenario.doctor = answered(ambientDoctor)
  scenario.routes = [route]
  scenario.byMethod[statusRpc] = ambientStatus
  scenario.byMethod[doctorRpc] = ambientDoctor
  scenario.requestProfileHook = (_route, method) => method === doctorRpc ? studioDoctor : complete
  await render()

  scenario.status = answered(await scenario.fns.status())
  await render()
  const doctorQuery = () => scenario.queries.findLast(query => query.key === 'doctor')
  const key = doctorQuery().queryKey
  assert.equal(key[2], 'hermretro')
  scenario.byMethod[statusRpc] = () => pending.promise
  let statusRead, doctorRead

  scenario.invalidateQueriesHook = ({ queryKey, predicate }) => {
    // Mirror the active status and doctor queries selected by each invalidation.
    if (queryKey[1] === 'status' || !predicate) statusRead = scenario.fns.status()
    if (queryKey.length === 1) {
      doctorRead = scenario.fns.doctor().then(report => {
        scenario.queryData.set(JSON.stringify(doctorQuery().queryKey), report)
      })
    }
    return queryKey[1] === 'status' ? statusRead : Promise.all([statusRead, doctorRead])
  }

  try {
    await click('Check everything again')
    assert.ok(statusRead)
    const report = await scenario.fns.doctor()
    check('a doctor read stays on the studio while the ambient status refresh is pending', () => {
      assert.deepEqual(report, studioDoctor)
      assert.equal(doctorRead, undefined)
    })
  } finally {
    pending.resolve(ambientStatus)
    await statusRead
    await settle()
  }

  assert.ok(doctorRead)
  await doctorRead
  check('explicit refresh replaces the studio-keyed cache with the studio doctor result', () => {
    assert.deepEqual(doctorQuery().queryKey, key)
    assert.deepEqual(scenario.queryData.get(JSON.stringify(key)), studioDoctor)
    assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === doctorRpc))
  })
  check('a healthy studio report retains sixty-second revisit reuse', () => {
    assert.equal(doctorQuery().staleTime({ state: { status: 'success', data: ambientDoctor } }), 60_000)
  })
})
