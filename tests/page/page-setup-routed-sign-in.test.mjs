import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, check, click, complete, doctor, dom, mount, page, scenario, settle }) => {
  const statusRpc = 'plugin.hermretro.status'
  const signInRpc = 'plugin.hermretro.studio_claude_sign_in'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
  const signedOut = { ...complete, profile: { ...complete.profile, studio: { ...complete.profile.studio, claude_login: { provider: 'claude', signed_in: false, via: null } } } }
  const rediscovery = Promise.withResolvers()
  const signIns = []
  let statusReply = signedOut
  scenario.connectionId = route.connectionId
  scenario.storage = { page: 'games', setup: { onboarded: true } }
  scenario.routes = [route]
  scenario.doctor = answered(doctor([]))
  scenario.byMethod[statusRpc] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })
  scenario.byMethod[signInRpc] = () => { signIns.push('active profile'); return new Promise(() => {}) }
  scenario.requestProfileHook = (target, method) => {
    if (method === statusRpc) return statusReply
    assert.equal(method, signInRpc)
    signIns.push(target.profile)
    return new Promise(() => {})
  }
  const button = () => dom.window.document.querySelector('.cs-repair button')

  await mount(page)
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
}, { liveQueries: ['status'] })
