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
  scenario.navigations.length = 0
  await click('Repair', repair())
  check('an engine that fails its check asks for a repair in the plugin settings', () => {
    assert.deepEqual(scenario.navigations, ['/settings?tab=plugins&agent=hermretro&profile=hermretro'])
  })
  scenario.status = answered({ ...complete, engine: { ...complete.engine, verified: false }, restart_needed: true })
  await render()
  check('a gateway waiting for its restart does not judge the updated engine', () => { assert.ok(!repair()) })

  const signIn = 'plugin.hermretro.studio_claude_sign_in'
  const login = signed_in => ({ provider: 'claude-subscription-directsdk-experimental', signed_in, via: signed_in ? 'folder' : null })
  const signedOut = { ...complete, profile: { ...complete.profile, studio: { ...complete.profile.studio, claude_login: login(false) } } }
  scenario.status = answered(signedOut)
  await render()
  check('a studio with no Claude login offers the sign-in, not the profile settings', () => {
    assert.match(repair()?.textContent ?? '', /Claude is not signed in/)
    assert.equal(repair()?.querySelector('button')?.textContent, 'Sign in to Claude')
  })
  let finish
  scenario.byMethod[signIn] = () => new Promise(resolve => { finish = resolve })
  scenario.calls.length = 0; scenario.notices.length = 0; scenario.navigations.length = 0
  await click('Sign in to Claude')
  check('while the browser sign-in runs the banner waits, with the button off', () => {
    assert.match(repair()?.textContent ?? '', /Waiting for the Claude sign-in/)
    assert.equal(repair()?.querySelector('button')?.disabled, true)
    assert.equal(scenario.timeoutByMethod[signIn], 660_000)
    assert.equal(scenario.navigations.length, 0)
  })
  await act(async () => { finish({ ok: false, code: 'CLAUDE_NOT_FOUND', error: 'Claude Code is not installed, so there is nothing to sign in with.' }) })
  await settle()
  check('a failed sign-in says why and offers it again', () => {
    assert.ok(scenario.notices.some(notice => notice.kind === 'error' && /Claude Code is not installed/.test(notice.message)))
    assert.equal(repair()?.querySelector('button')?.disabled, false)
  })
  scenario.byMethod[signIn] = { ok: true, claude_login: { ...login(false), via: 'token' } }
  scenario.notices.length = 0; scenario.invalidated.length = 0
  await click('Sign in to Claude'); await settle()
  check('a sign-in the studio token still overrides is an error, not a success', () => {
    assert.ok(!scenario.notices.some(notice => notice.kind === 'success'))
    assert.ok(scenario.notices.some(notice => notice.kind === 'error' && /CLAUDE_CODE_OAUTH_TOKEN/.test(notice.message)))
    assert.equal(scenario.invalidated.length, 0)
    assert.equal(repair()?.querySelector('button')?.disabled, false)
  })

  const reread = Promise.withResolvers()
  let refetched = 0
  const rereading = { ...answered(signedOut), refetch: () => { refetched++; return reread.promise } }
  scenario.status = rereading
  await render()
  scenario.byMethod[signIn] = () => new Promise(resolve => { finish = resolve })
  await click('Sign in to Claude')
  scenario.status = notLoaded
  await render()
  scenario.status = rereading
  await render()
  check('a sign-in still running when the banner comes back keeps its button off', () => {
    assert.match(repair()?.textContent ?? '', /Waiting for the Claude sign-in/)
    assert.equal(repair()?.querySelector('button')?.disabled, true)
  })
  scenario.notices.length = 0
  await act(async () => { finish({ ok: true, claude_login: login(true) }) })
  await settle()
  check('a finished sign-in is reported and keeps the button off until the status is read again', () => {
    assert.ok(scenario.notices.some(notice => notice.kind === 'success' && /Signed in to Claude/.test(notice.message)))
    assert.equal(refetched, 1)
    assert.equal(repair()?.querySelector('button')?.disabled, true)
  })
  scenario.status = answered({ ...signedOut, profile: { ...complete.profile, studio: { ...complete.profile.studio, claude_login: login(true) } } })
  await act(async () => { reread.resolve(scenario.status) })
  await render()
  check('the status read again shows a signed-in studio with no banner', () => { assert.ok(!repair()) })
  delete scenario.byMethod[signIn]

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
