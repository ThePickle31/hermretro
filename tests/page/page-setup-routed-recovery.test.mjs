import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, mount, notLoaded, page, scenario, settle, tab }) => {
  const statusRpc = 'plugin.hermretro.status'
  const doctorRpc = 'plugin.hermretro.doctor'
  const playerRpc = 'plugin.hermretro.player'
  const recovered = { url: 'http://127.0.0.1:4567/recovered/index.html' }
  scenario.byMethod[statusRpc] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })

  for (const failure of ['late rejection', 'early error response']) {
    const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: failure }
    const first = Promise.withResolvers()
    const rediscovery = Promise.withResolvers()
    const opens = []
    let statusReply = complete
    scenario.connectionId = route.connectionId
    scenario.storage = { page: 'setup', setup: { hardwareSkipped: true, onboarded: true } }
    scenario.routes = [route]
    scenario.doctor = answered(doctor([]))
    scenario.requestProfileHook = (target, method, params) => {
      assert.equal(target, route)
      if (method === statusRpc) return statusReply
      if (method === doctorRpc) return doctor([])
      assert.equal(method, playerRpc)
      opens.push(params.id)
      return opens.length === 1 ? first.promise : recovered
    }

    const studio = await mount(page)
    await settle()
    await tab('Emulator')
    assert.deepEqual(opens, ['demo'])
    const { queryKey } = scenario.queries.findLast(({ key }) => key === 'player')
    const observed = scenario.queryClient.getQueryCache().find({ queryKey, exact: true })

    await tab('Games')
    statusReply = rediscovery.promise
    await click('Check studio connection')
    await settle()
    assert.equal(observed.isActive(), false, 'the route check temporarily gates the mounted player query')
    assert.equal(observed.getObserversCount(), 1)
    assert.equal(observed.state.fetchStatus, 'fetching')
    if (failure === 'early error response') {
      await act(async () => first.resolve({ ok: false, error: 'Player server unavailable' }))
      await settle()
      assert.equal(observed.state.status, 'success', 'TanStack cached the error payload as data')
      assert.equal(observed.state.fetchStatus, 'idle')
    }
    await act(async () => rediscovery.resolve(complete))
    await settle()
    assert.equal(observed.isActive(), true)
    if (failure === 'late rejection') {
      assert.deepEqual(opens, ['demo'], 'reenabling the observer joins the first fetch')
      await act(async () => first.reject(notLoaded.error))
      await settle()
    }
    const frame = dom.window.document.querySelector('.cs-rp-stage iframe')
    await tab('Emulator')

    check(`Refresh retries the routed open once after the ${failure}`, () => {
      assert.deepEqual(opens, ['demo', 'demo'])
      assert.equal(frame?.src, recovered.url)
      assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe') === frame)
    })
    await studio.close()
    scenario.queryClient.clear()
  }
}, { liveQueries: ['status', 'player'] })
