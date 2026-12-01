import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, hides, answered, complete, doctor }) => {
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
  const cancelled = []
  const refetch = async (key, queryFn) => {
    const controller = new AbortController()
    const client = { cancelQueries: filters => {
      assert.deepEqual(filters, { queryKey: key, exact: true })
      cancelled.push(key)
      controller.abort()
    } }

    try {
      const data = await queryFn({ client, queryKey: key, signal: controller.signal })
      if (!controller.signal.aborted) save(key, answered(data))
    } catch (error) {
      if (!controller.signal.aborted) save(key, { ...read(key), isError: true, error })
    }
  }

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
  let signalRead = false
  const controller = new AbortController()
  const reportOnFirst = await previousDoctor({
    get signal() {
      signalRead = true
      return controller.signal
    }
  })
  check('a same-gateway doctor check can survive leaving and reopening Studio', () => {
    assert.equal(signalRead, false)
    assert.deepEqual(reportOnFirst, firstDoctor)
  })
  save(firstDoctorKey, answered(reportOnFirst))
  await render()

  const cachedStatus = read(firstKey).data
  const lateStatus = Promise.withResolvers()
  const lateDoctor = Promise.withResolvers()
  scenario.byMethod[statusRpc] = () => lateStatus.promise
  scenario.byMethod[doctorRpc] = () => lateDoctor.promise
  scenario.calls.length = 0
  const inFlightStatus = refetch(firstKey, previousStatus)
  const inFlightDoctor = refetch(firstDoctorKey, previousDoctor)
  assert.deepEqual(scenario.calls, [['request', statusRpc], ['request', doctorRpc]])

  scenario.connectionId = 'second'
  scenario.byMethod[statusRpc] = () => pending.promise
  scenario.byMethod[doctorRpc] = secondDoctor
  scenario.calls.length = 0
  // Desktop can invalidate the old observers on switch before React renders the new connection.
  const oldStatus = refetch(firstKey, previousStatus)
  await refetch(firstDoctorKey, previousDoctor)
  check('no outgoing status or doctor RPC reaches the incoming gateway', () => {
    assert.deepEqual(scenario.calls, [])
  })
  lateStatus.resolve({ ...status, deps: { ...status.deps, toolchain_root: '/outgoing' } })
  await inFlightStatus
  lateDoctor.reject(new Error('Outgoing socket closed'))
  await inFlightDoctor
  check('late outgoing success and failure leave the healthy cache unchanged', () => {
    assert.deepEqual(read(firstKey), answered(cachedStatus))
    assert.deepEqual(read(firstDoctorKey), answered(firstDoctor))
    assert.deepEqual(cancelled, [firstKey, firstDoctorKey, firstKey, firstDoctorKey])
  })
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
  await oldStatus
  save(nextKey, answered(incoming))
  await render()
  const report = await scenario.fns.doctor()
  check('incoming status enables doctor for the matching gateway and preserves healthy cache reuse', () => {
    assert.equal(query('doctor').enabled, true)
    assert.notDeepEqual(query('doctor').queryKey, firstDoctorKey)
    assert.deepEqual(report, secondDoctor)
    assert.equal(query('doctor').staleTime({ state: { status: 'success', data: firstDoctor } }), 60_000)
  })

  scenario.connectionId = 'first'
  const returning = Promise.withResolvers()
  scenario.byMethod[statusRpc] = () => returning.promise
  save(firstKey, { ...read(firstKey), isFetching: true })
  await render()
  const returned = scenario.fns.status()
  try {
    check('returning to the healthy gateway keeps its status and report while fresh status is pending', () => {
      hides("Could not read hermretro's status")
      assert.equal(query('doctor').enabled, true)
      assert.deepEqual(query('doctor').queryKey, firstDoctorKey)
      assert.deepEqual(read(firstDoctorKey).data, firstDoctor)
      assert.equal(read(firstDoctorKey).isError, undefined)
    })
  } finally {
    returning.resolve(status)
    await returned
  }
})
