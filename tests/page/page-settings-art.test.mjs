import assert from 'node:assert/strict'

import { artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'

await runScenario(async ({ check, click, doctor, mount, scenario, settingsPages, settle, status }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  const first = { ...scenario.firstRun, installation: 'local', image_decision: null }
  scenario.routes = [route]
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...first, state: 'connect', studio_route: false })
  scenario.requestProfileHook = (target, method, params = {}) => {
    assert.equal(target, route)
    if (method === PAGE_ART) return pageArt()
    if (method.endsWith('.status')) return status()
    if (method.endsWith('.doctor')) return doctor([])
    if (params.action === 'image_options') return { ok: true, selected: { provider: 'nous', model: 'flux' }, providers: [{ id: 'nous', label: 'Nous Subscription', status: 'ready', keys: [] }] }
    if (params.action === 'image_models') return { ok: true, default: 'flux', models: [{ id: 'flux', label: 'flux', price: '' }] }
    return first
  }
  const asked = () => scenario.calls.filter(call => call.includes(PAGE_ART))
  const logo = () => document.querySelector('.cs-fr-one .cs-fr-logo img')

  await mount(settingsPages[0])
  await settle()
  check('plugin settings ask for no pictures until a picker is open', () => assert.equal(asked().length, 0))
  await click('Manage image generation')
  await settle()
  check('its image picker, opened before the studio page, shows the logo asked on the studio route', () => {
    assert.deepEqual(asked(), [['requestProfile', 'hermretro', PAGE_ART]])
    assert.equal(logo()?.getAttribute('src'), artUrl('providers/nous.png'))
  })
}, { liveQueries: ['page-art'] })
