import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, render, scenario, settle }) => {
  const signIn = 'plugin.hermretro.studio_claude_sign_in'
  const signedOut = { ...complete, profile: { ...complete.profile, studio: { ...complete.profile.studio, claude_login: { provider: 'claude', signed_in: false, via: null } } } }
  const repair = () => dom.window.document.querySelector('.cs-repair')
  const finish = Promise.withResolvers()
  let refetched = 0
  scenario.connectionId = 'gateway-a'
  scenario.doctor = answered(doctor([]))
  scenario.status = { ...answered(signedOut), refetch: () => { refetched++ } }
  scenario.byMethod[signIn] = () => finish.promise
  await render()
  await click('Sign in to Claude')
  assert.match(repair()?.textContent ?? '', /Waiting for the Claude sign-in/)

  await act(async () => { scenario.connectionId = 'gateway-b' })
  await render()
  check('another studio does not wait for the sign-in started on the first', () => {
    assert.match(repair()?.textContent ?? '', /Claude is not signed in/)
    assert.equal(repair()?.querySelector('button')?.disabled, false)
  })
  scenario.notices.length = 0
  await act(async () => finish.resolve({ ok: true, claude_login: { provider: 'claude', signed_in: true, via: 'folder' } }))
  await settle()
  check('the first studio finishing tells and refreshes nothing on the studio shown now', () => {
    assert.deepEqual(scenario.notices, [])
    assert.equal(refetched, 0)
  })
})
