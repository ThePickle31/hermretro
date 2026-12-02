import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { runScenario } from './harness.mjs'

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { onlineManager, QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))

await runScenario(async ({ act, scenario, render, check, hides, answered, complete, doctor }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const status = { ...complete, profile: { name: 'default', is_studio: false } }
  const firstDoctor = doctor([])
  const secondDoctor = doctor(['cli'])
  const query = name => scenario.queries.findLast(item => item.key === name)
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
  const read = key => {
    const cached = client.getQueryState(key)
    return cached && { ...answered(cached.data), isError: cached.status === 'error', isFetching: cached.fetchStatus === 'fetching' }
  }
  const options = name => ({ ...query(name), queryFn: scenario.fns[name] })
  const refetch = options => client.fetchQuery({ ...options, staleTime: 0 })
  const switchConnection = id => act(async () => { scenario.connectionId = id })

  scenario.queryClient = client
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.connectionId = 'first'
  scenario.focusedSessionId = null
  scenario.status = read
  scenario.doctor = read
  scenario.byMethod[statusRpc] = status
  scenario.byMethod[doctorRpc] = () => scenario.connectionId === 'first' ? firstDoctor : secondDoctor
  await render()
  const firstOptions = options('status')
  const firstKey = firstOptions.queryKey
  const cachedStatus = await client.fetchQuery(firstOptions)
  await render()
  const firstDoctorOptions = options('doctor')
  const firstDoctorKey = firstDoctorOptions.queryKey
  const delayedDoctor = Promise.withResolvers()
  scenario.byMethod[doctorRpc] = () => delayedDoctor.promise
  scenario.calls.length = 0
  const observer = new QueryObserver(client, firstDoctorOptions)
  const leaveDoctor = observer.subscribe(() => {})
  const checking = client.fetchQuery(firstDoctorOptions)
  leaveDoctor()
  const returnDoctor = observer.subscribe(() => {})
  delayedDoctor.resolve(firstDoctor)
  assert.deepEqual(await checking, firstDoctor)
  returnDoctor()
  assert.deepEqual(await client.fetchQuery(firstDoctorOptions), firstDoctor)
  check('leaving and returning to the same gateway shares an in-flight Doctor and its healthy report', () => {
    assert.deepEqual(scenario.calls, [['request', doctorRpc]])
  })

  const lateStatus = Promise.withResolvers()
  const lateDoctor = Promise.withResolvers()
  scenario.byMethod[statusRpc] = () => lateStatus.promise
  scenario.byMethod[doctorRpc] = () => lateDoctor.promise
  scenario.calls.length = 0
  const inFlightStatus = refetch(firstOptions)
  const inFlightDoctor = refetch(firstDoctorOptions)
  assert.deepEqual(scenario.calls, [['request', statusRpc], ['request', doctorRpc]])

  await switchConnection('second')
  assert.deepEqual(await inFlightStatus, cachedStatus)
  scenario.calls.length = 0
  // Desktop may refetch the previous observers before React has published their next options.
  assert.deepEqual(await refetch(firstOptions), cachedStatus)
  lateStatus.resolve({ ...status, deps: { ...status.deps, toolchain_root: '/outgoing' } })
  lateDoctor.reject(new Error('Outgoing socket closed'))
  assert.deepEqual(await inFlightDoctor, firstDoctor)
  assert.deepEqual(await refetch(firstDoctorOptions), firstDoctor)
  check('the old status and Doctor leave the healthy caches intact', () => {
    assert.deepEqual(scenario.calls, [])
    assert.deepEqual(client.getQueryData(firstKey), cachedStatus)
    assert.deepEqual(client.getQueryData(firstDoctorKey), firstDoctor)
  })

  scenario.byMethod[statusRpc] = status
  scenario.byMethod[doctorRpc] = secondDoctor
  await render()
  const nextOptions = options('status')
  check('a same-profile gateway has a distinct status key and waits to check Doctor', () => {
    assert.notDeepEqual(nextOptions.queryKey, firstKey)
    assert.equal(query('doctor').enabled, false)
  })
  await client.fetchQuery(nextOptions)
  await render()
  const report = await client.fetchQuery(options('doctor'))
  check('incoming status enables Doctor for the matching gateway', () => {
    assert.equal(query('doctor').enabled, true)
    assert.notDeepEqual(query('doctor').queryKey, firstDoctorKey)
    assert.deepEqual(report, secondDoctor)
  })

  await switchConnection('first')
  const returning = Promise.withResolvers()
  scenario.byMethod[statusRpc] = () => returning.promise
  await render()
  const returned = refetch(options('status'))
  await render()
  check('returning keeps the cached status and healthy report while fresh status is pending', () => {
    hides("Could not read hermretro's status")
    assert.equal(query('doctor').enabled, true)
    assert.deepEqual(query('doctor').queryKey, firstDoctorKey)
    assert.deepEqual(client.getQueryData(firstDoctorKey), firstDoctor)
  })
  returning.resolve(status)
  await returned

  // A query paused before queryFn starts has no transport or query function cleanup yet.
  client.removeQueries({ queryKey: firstKey, exact: true })
  onlineManager.setOnline(false)
  try {
    const paused = assert.rejects(refetch(firstOptions), { name: 'Error', message: 'CancelledError' })
    assert.equal(client.getQueryState(firstKey).fetchStatus, 'paused')
    await act(async () => {
      scenario.connectionId = 'second'
      scenario.connectionId = 'first'
    })
    check('an A-to-B-to-A switch cancels even an outgoing query that never started', () => {
      assert.equal(client.getQueryState(firstKey).fetchStatus, 'idle')
    })
    await paused
  } finally {
    onlineManager.setOnline(true)
    client.clear()
  }
})
