// A finished studio changes its image provider from plugin settings, on the studio's own route, once its gateway knows how.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, mount, settingsPages, settle, status, doctor, check, click, button }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  scenario.routes = [route]
  const first = { ...scenario.firstRun, installation: 'local' }
  const sent = []
  let catalog = answer => answer
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...first, state: 'connect', studio_route: false })
  scenario.requestProfileHook = (target, method, params = {}) => {
    assert.equal(target, route)
    if (method.endsWith('.status')) return status()
    if (method.endsWith('.doctor')) return doctor([])
    if (!method.endsWith('.first_run')) throw new Error(method)
    sent.push(params)
    if (params.action === 'image_options') return { ok: true, selected: { provider: 'fal', model: 'pro' }, providers: [
      { id: 'nous', label: 'Nous Subscription', status: 'ready', keys: [] }, { id: 'fal', label: 'FAL.ai', status: 'ready', keys: ['FAL_KEY'] }] }
    if (params.action === 'image_models') return catalog({ ok: true, default: 'klein', models: ['klein', 'pro'].map(id => ({ id, label: id, price: '' })) })
    if (params.action === 'image_select') return { ok: true }
    return first
  }
  const picker = () => document.querySelector('.cs-fr-providers')
  const before = await mount(settingsPages[0])
  await settle()
  check('a gateway still running the release before this step offers no image settings', () => {
    assert.ok(button('Manage model providers') && !button('Manage image generation'))
  })
  await before.close()
  first.image_decision = null
  const settings = await mount(settingsPages[0])
  await settle()
  await click('Manage image generation')
  await settle()
  check('the picker opens on what the studio already uses', () => {
    assert.equal(picker().querySelector('.cs-fr-one strong').textContent, 'FAL.ai')
    assert.equal(picker().querySelector('select').value, 'pro')
    assert.ok(button('Save') && !button('Skip for now'))
  })
  await click('Cancel')
  check('Cancel closes it and saves nothing', () => {
    assert.ok(!picker() && button('Manage image generation'))
    assert.ok(!sent.some(params => ['image_select', 'skip_image'].includes(params.action)))
  })
  await click('Manage image generation')
  await settle()
  await click('Other providers')
  let answer
  catalog = models => new Promise(resolve => { answer = () => resolve(models) })
  await click('Use')
  await settle()
  check('nothing can be saved while the swapped provider has no model yet', () => assert.equal(button('Save').disabled, true))
  answer()
  await settle()
  await click('Save')
  await settle()
  check('Save writes the swapped provider with its own default model and closes', () => {
    const { provider, model, session } = sent.find(params => params.action === 'image_select')
    assert.deepEqual({ provider, model, session }, { provider: 'nous', model: 'klein', session: first.session })
    assert.ok(!picker() && button('Manage image generation'))
  })
  await settings.close()
})
