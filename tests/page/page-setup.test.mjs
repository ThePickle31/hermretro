import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, createRoot, dom, scenario, page, root, render, shows, hides, heading, WELCOME, headings, click, nav, tab, currentTab, settle, button, key, check, answered, notLoaded, cli, status, doctor, manifest, installAnswer, complete }) => {
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  await render()
  check('a verified studio opens the normal pages without a Setup tab', () => {
    assert.ok(nav())
    assert.ok(![...nav().querySelectorAll('button')].some(button => button.textContent === 'Setup'))
  })

  const repair = () => dom.window.document.querySelector('.cs-repair')
  scenario.status = answered({ ...complete, engine: { ...complete.engine, verified: false } })
  await render()
  check('an engine that fails its check asks for a repair', () => { assert.ok(repair()) })
  scenario.status = answered({ ...complete, engine: { ...complete.engine, verified: false }, restart_needed: true })
  await render()
  check('a gateway waiting for its restart does not judge the updated engine', () => { assert.ok(!repair()) })

  // Something breaks later: the page shows the backend explanation.
  scenario.status = notLoaded
  await render()
  check('a backend that goes away replaces Setup with the explanation', () => {
    assert.equal(heading(), 'hermretro is not switched on in any profile')
  })

  // The app is on a profile without the plugin; another profile has it.
  scenario.ambient = null
  scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'chromatic-dev', targetProfile: 'chromatic-dev', connectionId: 'local' }]
  scenario.byProfile = { 'chromatic-dev': complete }
  scenario.calls.length = 0
  const found = await scenario.fns.status()
  check('status is read from the profile that has the plugin, without asking the active profile twice', () => {
    assert.equal(found.via_profile, 'chromatic-dev'); assert.equal(found.ok, true)
    assert.deepEqual(scenario.calls, [['request', 'plugin.hermretro.status'], ['profileRoutes'],
      ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status'],
      ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status']])
  })
  scenario.status = answered(found)
  await render()
  scenario.calls.length = 0
  await scenario.fns.status(); await scenario.fns.doctor()
  check('later reads go straight to that profile; the profile list is not rescanned', () => {
    assert.deepEqual(scenario.calls, [['request', 'plugin.hermretro.status'],
      ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status'],
      ['requestProfile', 'chromatic-dev', 'plugin.hermretro.doctor']])
  })
  await tab('Games')
  check('the page says which profile it is showing', () => {
    const chip = dom.window.document.querySelector('.cs-top .cs-top-profile')
    assert.equal(chip?.textContent, 'chromatic-dev'); assert.match(chip.getAttribute('aria-label'), /Showing the "chromatic-dev" profile/)
  })
  scenario.ambient = complete
  const direct = await scenario.fns.status()
  check('once the active profile has the plugin it is used directly again', () => {
    assert.equal(direct.via_profile, undefined)
  })

  // The focused chat is never sent as a session for the gateway to authorize.
  check('status never names the focused chat as session_id', () => {
    assert.deepEqual(scenario.lastParams, {})
  })
  scenario.status = { isError: true, isFetching: false, error: Object.assign(new Error('not_found'), { code: 4001 }) }
  await render()
  check('a failed status call is reported as a failure, not as "switched off", with its own Refresh', () => {
    assert.equal(heading(), "Could not read hermretro's status"); shows(/not_found/)
    hides('not switched on')
    assert.ok([...dom.window.document.querySelectorAll('.cs-stage button')].some(node => node.textContent === 'Refresh'))
  })
  scenario.status = answered({ ok: false, error: 'the studio profile could not be read' })
  await render()
  check('a status that answers with an error says so, with its own Refresh', () => {
    assert.equal(heading(), 'hermretro reported a problem'); shows(/the studio profile could not be read/)
    assert.ok([...dom.window.document.querySelectorAll('.cs-stage button')].some(node => node.textContent === 'Refresh'))
  })

  scenario.status = answered(complete)
  await render()
  check('once status answers again the page is back and the problem is gone', () => {
    assert.equal(currentTab(), 'Games'); hides('hermretro reported a problem')
  })

  // The Build page runs only in the hermretro profile: no fallback to the profile the app is on.
  scenario.status = answered(status({ profile: { name: 'default', is_studio: false,
    studio: { name: 'hermretro', exists: true, installed: false, ours: true } } }))
  scenario.calls.length = 0
  await render(); await tab('Build')
  check('without a working hermretro profile, Build shows a repair panel and starts no session anywhere', () => {
    shows(/The hermretro profile needs repair/); assert.ok(button('Repair'))
    assert.ok(!dom.window.document.querySelector('.cs-b'), 'no Build conversation')
    assert.ok(!scenario.calls.some(call => call[1] === 'session.create' || call[2] === 'session.create'))
  })
  scenario.byMethod['plugin.hermretro.studio_profile'] = () => ({ ok: true, profile: 'hermretro' })
  scenario.calls.length = 0
  await act(async () => { dom.window.document.querySelector('.cs-studio-needed button').click() }); await settle()
  check('Repair finishes the existing profile again (no second profile is created)', () => {
    const requests = scenario.calls.filter(call => call[0] === 'request').map(call => call[1])
    assert.ok(requests.includes('plugin.hermretro.studio_profile'))
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.studio_profile'], { create: false })
  })
  scenario.status = answered(status({ profile: { name: 'default', is_studio: false,
    studio: { name: 'hermretro', exists: true, installed: true, ours: true } } }))
  await render()
  check('a finished profile that never answers still offers Repair while it waits', () => {
    shows(/Waiting for Hermes to start it/)
    assert.ok(dom.window.document.querySelector('.cs-studio-needed button'))
  })
  delete scenario.byMethod['plugin.hermretro.studio_profile']
  scenario.status = answered(complete)
  await render(); await tab('Games')
  await act(async () => { root.unmount() })
})
