import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, mount, settingsPages, settle, status, doctor, check, click }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  scenario.routes = [route]
  scenario.newChatError = new Error('no chat')
  const first = { ...scenario.firstRun, installation: 'local' }
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...first, state: 'connect', studio_route: false })
  scenario.requestProfileHook = (target, method) => {
    if (method.endsWith('.first_run')) return first
    if (method.endsWith('.status')) return status()
    if (method.endsWith('.doctor')) return doctor([])
    throw new Error(method)
  }
  const settings = await mount(settingsPages[0])
  await settle()
  await click('Install in chat')
  await settle(200)
  check('a new chat that fails to open leaves the prompt on the clipboard', () => {
    assert.deepEqual(scenario.calls.filter(entry => entry[0] === 'newChat'), [['newChat', route]])
    assert.equal(scenario.inserted.length, 0)
    assert.equal(scenario.clipboard.length, 1)
  })
  await settings.close()
})
