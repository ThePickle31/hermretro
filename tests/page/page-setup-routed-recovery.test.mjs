import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, notLoaded, render, scenario, settle, tab }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const playerRpc = 'plugin.hermretro.player'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
  const first = Promise.withResolvers()
  const rediscovery = Promise.withResolvers()
  const recovered = { url: 'http://127.0.0.1:4567/recovered/index.html' }
  const opens = []
  let statusReply = complete
  scenario.connectionId = route.connectionId
  scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
  scenario.routes = [route]
  scenario.doctor = answered(doctor([]))
  scenario.byMethod[statusRpc] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })
  scenario.requestProfileHook = (target, method, params) => {
    assert.equal(target, route)
    if (method === statusRpc) return statusReply
    if (method === doctorRpc) return doctor([])
    assert.equal(method, playerRpc)
    opens.push(params.id)
    return opens.length === 1 ? first.promise : recovered
  }

  await render()
  await settle()
  await tab('Emulator')
  assert.deepEqual(opens, ['demo'])
  const { queryKey } = scenario.queries.findLast(({ key }) => key === 'player')
  const pending = scenario.queryClient.getQueryCache().find({ queryKey, exact: true })

  await tab('Setup')
  statusReply = rediscovery.promise
  await click('Check everything again')
  await settle()
  assert.equal(pending.isActive(), false, 'the route check temporarily gates the mounted player query')
  assert.equal(pending.getObserversCount(), 1)
  assert.equal(pending.state.fetchStatus, 'fetching')
  await act(async () => rediscovery.resolve(complete))
  await settle()
  assert.equal(pending.isActive(), true)
  assert.deepEqual(opens, ['demo'], 'reenabling the observer joins the first fetch')
  await act(async () => first.reject(notLoaded.error))
  await settle()
  await tab('Emulator')

  check('a pending routed open retries once after Refresh reenables its observer', () => {
    assert.deepEqual(opens, ['demo', 'demo'])
    assert.equal(dom.window.document.querySelector('.cs-rp-stage iframe')?.src, recovered.url)
  })
}, { liveQueries: ['status', 'player'] })
