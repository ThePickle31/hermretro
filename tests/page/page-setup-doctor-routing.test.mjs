import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, click, tab, settle, check, answered, complete, doctor }) => {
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
  let statusRead, doctorRead
  const refreshStatus = () => {
    statusRead = scenario.fns.status().then(data => {
      scenario.status = { ...answered(data), isSuccess: true, refetch: refreshStatus }
      return scenario.status
    }, error => ({ data: scenario.status.data, isError: true, error }))
    return statusRead
  }
  scenario.status.refetch = refreshStatus
  await render()
  const doctorQuery = () => scenario.queries.findLast(query => query.key === 'doctor')
  const key = doctorQuery().queryKey
  assert.equal(key[2], 'hermretro')
  scenario.byMethod[statusRpc] = () => pending.promise

  scenario.invalidateQueriesHook = ({ queryKey, predicate, refetchType }) => {
    if (refetchType === 'none') return
    const includes = name => (!queryKey[1] || queryKey[1] === name) && (!predicate || predicate({ queryKey: [queryKey[0], name] }))
    if (includes('status')) refreshStatus()
    if (includes('doctor')) {
      doctorRead = scenario.fns.doctor().then(report => {
        scenario.queryData.set(JSON.stringify(doctorQuery().queryKey), report)
      })
    }
    return Promise.all([statusRead, doctorRead])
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

  check('explicit refresh replaces the studio-keyed cache with the studio doctor result', () => {
    assert.deepEqual(doctorQuery().queryKey, key)
    assert.deepEqual(scenario.queryData.get(JSON.stringify(key)), studioDoctor)
    assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === doctorRpc))
  })
  check('a healthy studio report retains sixty-second revisit reuse', () => {
    assert.equal(doctorQuery().staleTime({ state: { status: 'success', data: ambientDoctor } }), 60_000)
  })

  scenario.routes = []
  scenario.byMethod[statusRpc] = ambientStatus
  scenario.calls.length = 0
  await click('Check everything again')
  await settle()
  check('rediscovery requests only the new doctor target before its observer has rendered', () => {
    assert.deepEqual(scenario.calls.filter(call => call.at(-1) === doctorRpc), [['request', doctorRpc]])
    const ambientKey = [...key]
    ambientKey[2] = 'default'
    ambientKey[3] = null
    assert.deepEqual(scenario.queryData.get(JSON.stringify(ambientKey)), ambientDoctor)
    assert.deepEqual(scenario.queryData.get(JSON.stringify(key)), studioDoctor)
  })

  scenario.byMethod[statusRpc] = () => { throw new Error('gateway timed out') }
  scenario.calls.length = 0
  await click('Check everything again')
  await settle()
  check('failed status rediscovery makes no doctor request', () => {
    assert.ok(!scenario.calls.some(call => call.at(-1) === doctorRpc))
  })

  // A refresh started on Setup may finish after the user has opened a player elsewhere.
  for (const switchGateway of [false, true]) {
    const rediscovery = Promise.withResolvers()
    scenario.status = { ...answered(complete), refetch: () => rediscovery.promise }
    scenario.doctor = answered(ambientDoctor)
    scenario.player = answered({ url: 'http://127.0.0.1:4567/game/index.html', buildId: 'current' })
    await render()
    await tab('Setup')
    await click('Check everything again')
    if (switchGateway) scenario.connectionId = 'new-gateway'
    await tab('Emulator')
    const activePlayer = scenario.queries.findLast(query => query.key === 'player')
    assert.ok(activePlayer.enabled)
    const invalidated = []
    scenario.invalidateQueriesHook = ({ queryKey, predicate }) => {
      for (const query of [activePlayer, { key: 'games', queryKey: ['hermretro', 'games'] }]) {
        if (queryKey.every((part, index) => query.queryKey[index] === part) && (!predicate || predicate(query))) {
          invalidated.push(query.key)
        }
      }
    }
    const beforeReply = scenario.calls.length
    const doctorTarget = { route, profile: 'hermretro', connectionId: route.connectionId }
    rediscovery.resolve({ ...answered({ ...complete, doctorTarget }), isSuccess: true })
    await settle()
    check(`finishing Setup refresh leaves playback open on the ${switchGateway ? 'new' : 'same'} gateway`, () => {
      assert.deepEqual(invalidated, switchGateway ? [] : ['games'])
      const doctorCalls = scenario.calls.slice(beforeReply).filter(call => call.at(-1) === doctorRpc)
      assert.equal(doctorCalls.length, switchGateway ? 0 : 1)
    })
  }
})
