import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, answered, complete, doctor }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const status = { ...complete, profile: { name: 'default', is_studio: false } }
  const firstDoctor = doctor([])
  const secondDoctor = doctor(['cli'])
  const pending = Promise.withResolvers()
  const query = name => scenario.queries.findLast(item => item.key === name)
  const answers = new Map()
  const save = (key, value) => answers.set(JSON.stringify(key), value)
  const read = key => answers.get(JSON.stringify(key))

  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.connectionId = 'first'
  scenario.focusedSessionId = null
  scenario.status = key => read(key) ?? { isPending: true }
  scenario.doctor = key => read(key) ?? { isPending: true }
  scenario.byMethod[statusRpc] = status
  scenario.byMethod[doctorRpc] = () => scenario.connectionId === 'first' ? firstDoctor : secondDoctor
  await render()
  const firstKey = query('status').queryKey
  save(firstKey, answered(await scenario.fns.status()))
  await render()
  const firstDoctorKey = query('doctor').queryKey
  const previousStatus = scenario.fns.status
  const previousDoctor = scenario.fns.doctor
  save(firstDoctorKey, answered(await previousDoctor()))
  await render()

  scenario.connectionId = 'second'
  scenario.byMethod[statusRpc] = () => pending.promise
  scenario.calls.length = 0
  // Desktop can invalidate the old observers on switch before React renders the new connection.
  const oldStatus = previousStatus().catch(error => error)
  const oldDoctor = await previousDoctor().catch(error => error)
  assert.ok(oldDoctor instanceof Error)
  save(firstDoctorKey, { isError: true, error: oldDoctor })
  await render()
  const nextKey = query('status').queryKey
  const nextStatus = scenario.fns.status()
  try {
    check('same-profile gateways use separate status keys and wait for incoming status', () => {
      assert.notDeepEqual(nextKey, firstKey)
      assert.equal(query('doctor').enabled, false)
      assert.ok(!scenario.calls.some(call => call.at(-1) === doctorRpc))
    })
  } finally {
    pending.resolve(status)
  }

  const incoming = await nextStatus
  const outgoing = await oldStatus
  check('the outgoing status observer cannot fetch under the old gateway key', () => {
    assert.ok(outgoing instanceof Error)
  })
  save(nextKey, answered(incoming))
  await render()
  const report = await scenario.fns.doctor()
  check('incoming status enables doctor for the matching gateway and preserves healthy cache reuse', () => {
    assert.equal(query('doctor').enabled, true)
    assert.notDeepEqual(query('doctor').queryKey, firstDoctorKey)
    assert.deepEqual(report, secondDoctor)
    assert.equal(query('doctor').staleTime({ state: { status: 'success', data: firstDoctor } }), 60_000)
  })
})
