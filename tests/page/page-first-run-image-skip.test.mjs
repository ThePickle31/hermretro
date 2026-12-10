// Skipping the image step writes no choice, and setup goes on.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

const row = (id, label, status, key) => ({ id, label, status, keys: key ? [key] : [] })
const models = { nous: ['flux', 'gpt-image'] }

await runScenario(async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, settle, dom }) => {
  let image = 'pending'
  const sent = []
  const listed = () => ({ ok: true, selected: { provider: null, model: null }, providers: [
    row('nous', 'Nous Subscription', 'ready'), row('fal', 'FAL.ai', 'needs_key', 'FAL_KEY'), row('xai', 'xAI Grok Imagine (image)', 'needs_sign_in')] })
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    const action = params.action ?? 'status'
    sent.push([action, params])
    if (action === 'image_options') return listed()
    if (action === 'image_models') return { ok: true, default: models[params.provider][1], models: models[params.provider].map(id => ({ id, label: id.toUpperCase(), price: id === 'pro' ? '$0.03/MP' : '' })) }
    if (action === 'skip_image') { image = 'skipped'; return { ok: true } }
    if (action === 'verify') return new Promise(() => {})
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', installation: 'installation', completed: false, admitted: true,
      provider_decision: 'skipped', image_decision: image, session: 'session', snapshot: 'snapshot', operation: 'run', manifest: { bytes: 1, disk_bytes: 1 } }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'done', run_id: 'run', fraction: 1 } })
  const actions = () => sent.map(([action]) => action)
  const picker = () => dom.window.document.querySelector('.cs-fr-providers')
  await render()
  await settle()
  check('the ready provider is the choice, with its default model, and setup waits for the answer', () => {
    shows('Image generation'); shows('1 ready'); hides('Model providers')
    assert.equal(picker().querySelector('.cs-fr-one strong').textContent, 'Nous Subscription')
    assert.equal(picker().querySelector('select').value, 'gpt-image')
    assert.ok(!picker().querySelector('.cs-fr-row'))
    assert.ok(!actions().includes('verify'))
  })
  await click('Skip for now')
  await settle()
  check('skipping writes no choice and lets setup verify', () => {
    assert.ok(!actions().includes('image_select'))
    assert.deepEqual(actions().filter(action => ['skip_image', 'verify'].includes(action)), ['skip_image', 'verify'])
  })
})
