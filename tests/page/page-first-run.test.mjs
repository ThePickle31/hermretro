// An existing Build cache cannot bypass the welcome screen.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, nav, settle, holdTimers, act, dom }) => {
  let state = 'welcome', profile = 'missing', decision = null, admitted = false, install = 'idle'
  const methods = []
  let opening = null, searchFails = true, lag = 0
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  const project = () => ({ ok: true, state, studio_route: profile === 'owned', profile_state: profile, installation: 'installation',
    manifest: { bytes: 708000000, disk_bytes: 2300000000 }, completed: state === 'ready', admitted,
    provider_decision: lag-- > 0 ? 'pending' : decision, session: state === 'welcome' ? null : 'session', snapshot: 'snapshot', operation: 'run' })
  const sources = ['One', 'Two', 'Three'].map(label => ({ label, provider: label, sources: [
    { id: label, profile: 'default', kind: 'api_key', models: [] }] }))
  scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
  scenario.byMethod['plugin.hermretro.first_run'] = async params => {
    const action = params.action ?? 'status'
    methods.push(action)
    if (action === 'begin') { state = 'installing'; decision = 'pending' }
    if (action === 'profile') profile = 'owned'
    if (action === 'install') { admitted = true; install = 'running'; return { ok: true, install: { state: install, run_id: 'run' } } }
    if (action === 'manage_providers') { await opening?.promise; return { ...project(), visit: 'v1' } }
    if (action === 'discover_providers') {
      assert.equal(params.visit, 'v1')
      if (searchFails) { searchFails = false; return { ok: false, code: 'INVENTORY_UNAVAILABLE', error: 'Hermes could not read the provider list.' } }
      return { ok: true, providers: sources }
    }
    if (action === 'import_providers') { assert.deepEqual([params.visit, params.sources], ['v1', ['Two']]); decision = 'imported'; lag = 1; return { ok: true } }
    if (action === 'verify') {
      state = 'ready'
      throw new Error('Verification acknowledgement lost')
    }
    return project()
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: install, run_id: 'run', fraction: install === 'done' ? 1 : .32, current: 'cli' } })
  await render()
  check('fresh install is opt-in and a cached Build cannot appear', () => {
    assert.deepEqual(methods, ['status'])
    assert.equal(nav(), null)
    shows('Game tools'); shows('708 MB'); shows('2.3 GB')
    assert.ok(!scenario.calls.some(call => ['plugin.hermretro.doctor', 'plugin.hermretro.install'].includes(call[1])))
  })
  let release
  opening = { promise: new Promise(resolve => { release = resolve }) }
  const skip = () => [...dom.window.document.querySelectorAll('.cs-fr-actions button')].find(node => node.textContent === 'Skip for now')
  await click('Setup HermRetro')
  await settle()
  check('Skip waits for the provider visit to open', () => assert.equal(skip().disabled, true))
  release()
  await settle(40)
  check('once the visit opens, Skip works even when the provider search failed', () => {
    shows('Hermes could not read the provider list.')
    assert.equal(skip().disabled, false)
  })
  await click('Refresh')
  await settle(40)
  check('profile publication and tool installation follow a single Begin', () => {
    assert.equal(methods.filter(a => a === 'begin').length, 1)
    assert.ok(methods.includes('profile'))
    assert.ok(methods.includes('install')); shows('3 found'); assert.equal(nav(), null)
  })
  const rows = () => [...dom.window.document.querySelectorAll('.cs-fr-row')]
  const second = rows()[1]
  await act(async () => second.querySelector('button').click())
  check('selecting a discovered provider preserves the row and its position', () => {
    assert.ok(rows()[1] === second)
    assert.equal(second.querySelector('button').getAttribute('aria-pressed'), 'true')
  })
  const clock = holdTimers(1500)
  install = 'done'
  await click('Import 1 provider')
  await settle()
  check('a picker whose visit has ended offers no more actions while setup reads its decision', () => {
    assert.equal(skip().disabled, true)
    assert.equal(methods.filter(a => a === 'skip_providers').length, 0)
  })
  await clock.fire()
  check('the next setup poll reads the import and sends the verification', () => assert.equal(methods.at(-1), 'verify'))
  await clock.fire()
  check('a lost verification reply recovers from passive status without repeating the probe', () => {
    assert.deepEqual(methods.slice(methods.indexOf('verify')), ['verify', 'status'])
  })
  check('the provider step opens its own visit, imports with it and skips nothing after', () => {
    assert.equal(methods.filter(a => a === 'manage_providers').length, 2)
    assert.ok(!methods.includes('skip_providers'))
  })
  check('ready shows the centered ceremony before opening Build', () => {
    shows('HermRetro is ready'); hides('Studio profile'); assert.equal(nav(), null)
    assert.ok(dom.window.document.querySelector('[data-at-flat="arrival"]'))
  })
  await clock.fire()
  await settle()
  check('the celebration hands off to the real New Game composer', () => {
    assert.ok(nav())
    assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
    hides('HermRetro is ready')
  })
})
