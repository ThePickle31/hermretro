import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { FIRST_RUN, SETTINGS, later, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, holdTimers, button }) => {
  const clock = holdTimers()
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })
  const first = { ...scenario.firstRun, state: 'ready', snapshot: 's1', operation: 'op1', provider_decision: 'imported' }
  const prior = { provider: 'two', model: 'beta' }
  scenario.storage.buildModel = prior
  const connections = ['one', 'two'].map(provider => ({ provider, label: provider, profile: 'work', method: 'api_key' }))
  let visits = 0
  let receipt = null
  let savedAtScan
  scenario.byMethod[FIRST_RUN] = async (params = {}) => {
    switch (params.action) {
      case 'manage_providers':
        return { ...first, provider_finish: receipt, visit: 'v' + ++visits }
      case 'discover_providers':
        savedAtScan = scenario.storage.buildModel
        return { ok: true, providers: [], connections, model_revision: 'rev' }
      case 'finish_providers':
        if (params.default_model) return { ok: false, code: 'IMPORT_CONFLICT', error: 'Route changed' }
        receipt = { visit: params.visit, id: params.preference_id }
        throw new Error('Reply lost')
      default:
        return { ...first, provider_finish: receipt }
    }
  }
  scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
  const slow = later()
  const one = { slug: 'one', authenticated: true, models: ['alpha', 'chosen'] }
  const two = { slug: 'two', authenticated: true, models: ['beta'] }
  let models = [one, two]
  let reads = 0
  scenario.byMethod['model.options'] = async () => {
    if (++reads === 2) await slow.promise
    return { providers: models }
  }

  await render()
  const { studioTab, open, doc } = studioMenu({ act, dom, click, settle })
  await studioTab()
  await open('Model providers')
  await click('Choose defaults')
  await settle()
  await clock.fire()
  check('no second read while the initial defaults request is pending', () => assert.equal(reads, 2))
  await act(async () => slow.done())
  await settle()
  const field = index => doc.querySelectorAll('.cs-fr-field select')[index]
  const select = async (index, value) => act(async () => {
    field(index).value = value
    field(index).dispatchEvent(new dom.window.Event('change', { bubbles: true }))
  })
  await select(1, 'chosen')
  await click('High')
  models = [{ ...one, models: ['alpha'] }, two]
  await clock.fire()
  check('after a slow response the follow-up cannot replace an explicit choice', () => {
    assert.equal(reads, 3)
    assert.equal(field(1).value, '')
    assert.ok(button('Save defaults').disabled)
  })
  await select(1, 'alpha')
  models = [two]
  await click('Refresh models')
  await settle()
  check('a missing provider does not transfer the choice to the remaining one', () => {
    assert.equal(field(0).value, '')
    assert.ok(button('Save defaults').disabled)
  })
  await select(0, 'two')
  await click('High')
  await click('Save defaults')
  await settle()
  await click('Use for new games')
  await settle()
  check('a lost reply does not publish the draft prematurely', () => {
    assert.ok(receipt)
    assert.equal(scenario.storage.buildModel.effort, undefined)
  })
  await click('Rescan providers')
  await settle(40)
  check('an immediate Settings rescan reconciles the prior receipt before discovery', () => {
    assert.equal(visits, 2)
    assert.deepEqual(savedAtScan, { ...prior, effort: 'high' })
    assert.equal(scenario.storage['pendingProviderDefault:' + first.session], null)
  })

  models = [one, two]
  await click('Choose defaults')
  await settle()
  await click('Save defaults')
  await settle()
  models = [{ ...one, models: ['chosen', 'alpha'] }, two]
  await clock.fire()
  check('submitting a suggestion pins it through a save conflict and reordered catalog', () => {
    assert.equal(field(1).value, 'alpha')
    assert.ok(!button('Use for new games').disabled)
  })
  await click('Use for new games')
  await settle()
  await click('Rescan providers')
  await settle(40)
  check('the local fallback uses the submitted suggestion', () => {
    assert.deepEqual(savedAtScan, { provider: 'one', model: 'alpha' })
  })
})
