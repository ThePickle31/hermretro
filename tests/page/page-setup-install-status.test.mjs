// Setup keeps confirmed install progress through an unavailable status and resolves a timed-out start by polling.
// Run alone: node tests/page/page-setup-install-status.test.mjs [path to a node_modules folder]
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { localStudioRoute } from './update-route-fixture.mjs'

await runScenario(async ({ act, dom, root, scenario, render, click, button, check, shows, hides, answered, status, doctor, installAnswer }) => {
  localStudioRoute(scenario)
  const idle = installAnswer({ state: 'idle' }).data
  const running = installAnswer({ state: 'running', run_id: 'run-a', fraction: 0.42, current: 'cli' }).data
  const statusError = 'Broker did not answer install_status before its deadline'
  const startError = 'Install start was unconfirmed. Broker did not answer install_start before its deadline'
  const unavailable = { ...idle, ok: false, install: undefined, code: 'UNAVAILABLE', error: statusError }
  const cacheKey = JSON.stringify(['hermretro', 'install'])
  const starts = []
  const cancels = []
  let reply = unavailable
  let deadline = 100
  let startReply = () => ({ ok: false, code: 'UNAVAILABLE', error: startError })
  scenario.byMethod['plugin.hermretro.install'] = params => {
    switch (params.action) {
      case 'prepare_start':
        deadline += 60

        return { ok: true, admission: { boot_id: 'test-boot', deadline } }
      case 'start_admitted':
        assert.deepEqual(scenario.storage.installStartPending?.admission, params.admission, 'persist before submitting')
        starts.push(params)

        return startReply(params)
      case 'cancel':
        cancels.push(params.run_id)

        return { ok: true }
      default:
        return typeof reply === 'function' ? reply(params) : reply
    }
  }
  const publish = data => {
    // The SDK stub's useQuery reads its result separately from the cache behind useQueryClient.
    scenario.queryData.set(cacheKey, data)
    scenario.install = { ...answered(data), refetch }

    return scenario.install
  }
  const refetch = async () => publish(await scenario.fns.install())
  const poll = async answer => {
    reply = answer
    await refetch()
    await render()
  }

  scenario.storage = { setup: { onboarded: true }, page: 'setup' }
  scenario.status = answered(status({ plugin: { installed_in: { profile: 'default' } } }))
  scenario.doctor = answered(doctor(['cli']))
  scenario['plugin-update'] = answered({
    target: { route: null, profile: 'default' },
    row: { name: 'hermretro', update_available: true }
  })
  await render()
  const scrim = () => dom.window.document.querySelector('.cs-upd-scrim')
  const update = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
  const toggleChip = () => act(async () => {
    const target = scrim() ? scrim().querySelector('[aria-label="Close"]') : dom.window.document.querySelector('.cs-upd-chip')
    target.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))
  })
  const mutations = []
  scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
  scenario.byMethod['plugins.manage'] = params => { mutations.push(params.action); return { ok: true } }
  scenario.byMethod['plugin.hermretro.studio_profile'] = () => { mutations.push('studio_profile'); return { ok: true } }

  const retained = { ...idle, install: { state: 'failed', elsewhere: false, worker_left: true } }
  await poll(retained)
  await toggleChip()
  check('a failed install with a live worker blocks Start, and Update waits for it', () => {
    assert.match(scrim().textContent, /The game tools are being installed\. You can update when that finishes/)
  })
  await toggleChip()

  const oldRunning = { ...idle, install: { state: 'running', fraction: 0.42, current: 'cli' }, legacy_progress: true }
  await poll(oldRunning)
  await toggleChip()
  check('a retained unnamed install shows progress and blocks mutations without offering Cancel', () => {
    shows('42%')
    assert.ok(!button('Cancel'))
    assert.ok(!button('Download and install'))
    assert.match(scrim().textContent, /The game tools are being installed\. You can update when that finishes/)
  })
  await toggleChip()

  await poll({ ...idle, install: { state: 'idle', elsewhere: true } })
  await toggleChip()
  check('an install elsewhere makes Update wait in the UI', () => {
    assert.match(scrim().textContent, /The game tools are being installed\. You can update when that finishes/)
  })
  await toggleChip()
  await poll(idle)
  reply = retained
  await toggleChip()
  await click('Update', scrim())
  check('Update checks for a retained installer after the cached status was idle', () => {
    shows('The game tools are being installed.')
    assert.deepEqual(mutations, [])
  })
  reply = () => { throw new Error('Fresh status was rejected') }
  await click('Try again', scrim())
  check('Update checks live status even if a cached idle enables the button', () => {
    shows('Fresh status was rejected')
    assert.deepEqual(mutations, [])
  })

  const reads = []
  const legacy = { ...unavailable, code: 'BROKER_LEGACY', error: 'The old broker could not read its fingerprint.' }
  let legacyBusy = true
  reply = params => {
    reads.push(params)

    return !params.retire_legacy ? legacy : legacyBusy ? { ok: false, code: 'BUSY', error: 'The old broker is running games.' } : idle
  }
  await act(async () => { root.render(null) })
  await poll(reply)
  await toggleChip()
  check('a passive legacy poll offers an action without requesting retirement', () => {
    assert.deepEqual(reads, [{ action: 'status' }])
    assert.equal(update('Update')?.disabled, false)
  })
  await click('Update', scrim())
  check('explicit Update checks the legacy broker and honors its busy refusal', () => {
    assert.deepEqual(reads.at(-1), { action: 'status', retire_legacy: true })
    shows('The old broker is running games.')
    assert.deepEqual(mutations, [])
  })
  legacyBusy = false
  await click('Try again', scrim())
  check('Update proceeds after the guarded legacy retirement confirms idle', () => {
    assert.deepEqual(mutations, ['update', 'studio_profile', 'toggle', 'toggle'])
  })
})
