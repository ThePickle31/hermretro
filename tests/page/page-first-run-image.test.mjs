// The image step is one choice: a provider made ready takes the card, and setup verifies only once it is answered.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

const row = (id, label, status, ...keys) => ({ id, label, status, keys })
const models = { nous: ['flux', 'gpt-image'], fal: ['klein', 'pro'] }

await runScenario(async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, settle, typeInto, button, dom }) => {
  let image = 'pending', fal = 'needs_key'
  const sent = []
  const listed = () => ({ ok: true, selected: { provider: null, model: null }, providers: [
    row('nous', 'Nous Subscription', 'ready'), row('fal', 'FAL.ai', fal, 'FAL_KEY'), row('codex', 'OpenAI Codex', 'needs_sign_in'), row('xai', 'xAI Grok Imagine', 'needs_sign_in', 'XAI_API_KEY')] })
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    const action = params.action ?? 'status'
    sent.push([action, params])
    if (action === 'image_options') return listed()
    if (action === 'image_models') return { ok: true, default: models[params.provider][1], models: models[params.provider].map(id => ({ id, label: id.toUpperCase(), price: id === 'pro' ? '$0.03/MP' : '' })) }
    if (action === 'image_key') { fal = 'ready'; return listed() }
    if (action === 'image_select') { image = 'set'; return { ok: true } }
    if (action === 'verify') return new Promise(() => {})
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', installation: 'installation', completed: false, admitted: true,
      provider_decision: 'skipped', image_decision: image, session: 'session', snapshot: 'snapshot', operation: 'run', manifest: { bytes: 1, disk_bytes: 1 } }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'done', run_id: 'run', fraction: 1 } })
  const actions = () => sent.map(([action]) => action)
  const last = action => sent.findLast(([name]) => name === action)[1]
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
  await click('Other providers')
  check('the other providers are grouped by what they still need: a key, a sign-in, or either', () => {
    assert.deepEqual([...picker().querySelectorAll('.cs-fr-group')].map(node => node.textContent), ['Needs setup'])
    assert.deepEqual([...picker().querySelectorAll('.cs-fr-row button')].map(node => node.textContent), ['Add key', 'Sign in', 'Add key', 'Sign in'])
  })
  const rowOf = label => [...picker().querySelectorAll('.cs-fr-row')].find(node => node.textContent.includes(label))
  await click('Add key', rowOf('xAI'))
  check('a provider that takes either still offers its sign-in beside its key form', () => {
    assert.ok(picker().querySelector('input[aria-label="XAI_API_KEY"]'))
    assert.deepEqual([...rowOf('xAI').querySelectorAll('button')].map(node => node.textContent), ['Sign in'])
  })
  await click('Add key', rowOf('FAL.ai'))
  check('a key cannot be saved empty', () => assert.equal(button('Save').disabled, true))
  await typeInto(picker().querySelector('input[aria-label="FAL_KEY"]'), ' secret ')
  await click('Save')
  await settle()
  check('a saved key makes its provider the choice, with that provider own default model', () => {
    const { provider, name, value } = last('image_key')
    assert.deepEqual({ provider, name, value }, { provider: 'fal', name: 'FAL_KEY', value: ' secret ' })
    assert.equal(picker().querySelector('.cs-fr-one strong').textContent, 'FAL.ai')
    assert.equal(picker().querySelector('select').value, 'pro')
    assert.equal(picker().querySelector('select option:checked').textContent, 'PRO · $0.03/MP')
    assert.ok(!picker().querySelector('input'))
    assert.deepEqual([...picker().querySelectorAll('.cs-fr-group')].map(node => node.textContent), ['Ready', 'Needs setup'])
  })
  await click('Continue')
  await settle()
  check('Continue saves the one provider and model, then setup verifies', () => {
    const { provider, model, session, snapshot } = last('image_select')
    assert.deepEqual({ provider, model, session, snapshot }, { provider: 'fal', model: 'pro', session: 'session', snapshot: 'snapshot' })
    assert.ok(!actions().includes('skip_image'))
    assert.equal(actions().at(-1), 'verify')
  })
})
