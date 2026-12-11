import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, mount, page, scenario, settle }) => {
  const statusRpc = 'plugin.hermretro.status'
  const signInRpc = 'plugin.hermretro.studio_claude_sign_in'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
  const signedOut = { ...complete, profile: { ...complete.profile, studio: { ...complete.profile.studio, claude_login: { provider: 'claude', signed_in: false, via: null } } } }
  const rediscovery = Promise.withResolvers()
  const signIns = []
  const finishes = []
  let statusReads = 0
  let statusReply = signedOut
  scenario.connectionId = route.connectionId
  scenario.storage = { page: 'games', setup: { onboarded: true } }
  scenario.routes = [route]
  scenario.doctor = answered(doctor([]))
  scenario.byMethod[statusRpc] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })
  scenario.byMethod[signInRpc] = () => { signIns.push('active profile'); return new Promise(() => {}) }
  scenario.requestProfileHook = (target, method) => {
    if (method === statusRpc) { statusReads++; return statusReply }
    assert.equal(method, signInRpc)
    signIns.push(target.profile)
    const finish = Promise.withResolvers()
    finishes.push(finish)
    return finish.promise
  }
  const button = () => dom.window.document.querySelector('.cs-repair button')

  const signedIn = { ok: true, claude_login: { provider: 'claude', signed_in: true, via: 'folder' } }
  const pane = await mount(page)
  await settle()
  assert.equal(button()?.textContent, 'Sign in to Claude')
  statusReply = rediscovery.promise
  await click('Check studio connection')
  await settle()
  check('while the studio connection is checked again the sign-in button is off', () => { assert.equal(button()?.disabled, true) })
  button()?.click()
  await settle()
  check('while the studio connection is checked again a sign-in goes nowhere', () => { assert.deepEqual(signIns, []) })
  await act(async () => rediscovery.resolve(signedOut))
  await settle()
  await click('Sign in to Claude')
  check('once the studio answers again the sign-in goes to the studio that showed the banner', () => {
    assert.deepEqual(signIns, ['hermretro'])
  })

  await act(async () => { scenario.appProfile = 'other-profile' })
  await settle()
  const readsBeforeFinish = statusReads
  scenario.notices.length = 0
  await act(async () => finishes[0].resolve(signedIn))
  await settle()
  check('a sign-in finished after a profile switch back to the same studio reads its status again', () => {
    assert.deepEqual(scenario.notices.map(notice => notice.message), ['Signed in to Claude'])
    assert.ok(statusReads > readsBeforeFinish)
  })

  await click('Sign in to Claude')
  await pane.close()
  const readsAfterClose = statusReads
  scenario.notices.length = 0
  await act(async () => finishes[1].resolve(signedIn))
  await settle()
  check('a sign-in finished after the studio page closed tells and refreshes nothing', () => {
    assert.deepEqual(scenario.notices, [])
    assert.equal(statusReads, readsAfterClose)
  })
}, { liveQueries: ['status'] })
