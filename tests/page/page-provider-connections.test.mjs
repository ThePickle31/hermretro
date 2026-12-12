import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(
  async ({
    scenario,
    answered,
    complete,
    doctor,
    render,
    click,
    check,
    shows,
    hides,
    settle,
    act,
    dom,
    holdTimers
  }) => {
    const clock = holdTimers()
    const saved = [],
      requests = []
    let enabled = false,
      done
    const profiles = () => [
      {
        provider: 'one',
        label: 'Example',
        sources: ['Account 1', 'Account 2'].map((account, i) => ({
          id: 'k' + i,
          kind: 'api_key',
          profile: 'work',
          account,
          models: []
        }))
      },
      ...['plug', 'two'].map((provider) => ({
        provider,
        label: provider === 'plug' ? 'Plugin' : 'Second',
        sources: [
          {
            id: provider + (enabled ? '-new' : '-old'),
            kind: enabled ? 'native' : 'plugin',
            plugin: 'Plugin',
            plugin_source: provider + '-source',
            method: 'external_process',
            profile: provider === 'two' ? 'default' : 'work',
            models: []
          }
        ]
      })),
      {
        provider: 'moved',
        label: 'Moved',
        sources: [{
          id: enabled ? 'replacement' : 'original',
          kind: enabled ? 'api_key' : 'plugin',
          plugin: 'Plugin',
          plugin_source: enabled ? 'different-account' : 'selected-account',
          method: 'api_key',
          account: 'Account 2',
          profile: 'work',
          models: []
        }]
      }
    ]
    const first = {
      ok: true,
      state: 'installing',
      studio_route: true,
      profile_state: 'owned',
      installation: 'here',
      session: 'new',
      snapshot: 's',
      operation: 'op',
      admitted: true,
      provider_decision: 'pending'
    }
    scenario.status = answered(complete)
    scenario.doctor = answered(doctor([]))
    scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
    scenario.byMethod['plugin.hermretro.install'] = () => ({
      ok: true,
      install: { state: 'running', run_id: 'op', fraction: 0.32, current: 'cli' }
    })
    scenario.byMethod['plugin.hermretro.first_run'] = async (params) => {
      requests.push(params)
      if (params.action === 'manage_providers') return { ...first, visit: 'v1' }
      if (params.action === 'discover_providers')
        return {
          ok: true,
          providers: profiles(),
          connections: [...saved],
          model_revision: 'revision',
          skipped_profiles: ['broken']
        }
      if (params.action === 'enable_provider_plugin') {
        enabled = true
        return { ok: true }
      }
      if (params.action === 'import_providers') {
        const row = profiles().find((p) => p.sources.some((s) => params.sources.includes(s.id)))
        saved.push({ provider: row.provider, label: row.label, method: row.sources[0].kind, profile: 'work' })
        return { ok: true, connected: true }
      }
      if (params.action === 'finish_providers') {
        done = params.default_model
        if (done) return { ok: false, code: 'IMPORT_CONFLICT', error: 'Route changed' }
        first.provider_decision = 'imported'
        first.provider_finish = { visit: params.visit, id: params.preference_id }
        throw new Error('Reply lost')
      }
      return first
    }
    scenario.byMethod['model.options'] = () => ({
      providers: [
        { slug: 'unselected', name: 'Not imported', authenticated: true, models: ['other'] },
        {
          slug: 'one',
          authenticated: true,
          models: ['live-model'],
          capabilities: {
            'live-model': { reasoning: true, can_disable_reasoning: false, reasoning_efforts: ['low', 'high'] }
          }
        },
        { slug: 'plug', authenticated: true, models: ['plugin-model'] },
        { slug: 'two', authenticated: true, models: ['second-model'] }
      ]
    })
    await render()
    await settle(30)
    const doc = dom.window.document
    const add = (label) => act(async () => doc.querySelector('[aria-label="Add ' + label + '"]').click())
    check('scan shows incomplete inventory without blocking choices', () => {
      shows('Could not scan broken')
      shows('4 found')
    })
    const select = doc.querySelector('select')
    await act(async () => {
      select.value = 'k1'
      select.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
    })
    await add('Example')
    await add('Plugin')
    await add('Second')
    await add('Moved')
    await click('Import 4 providers')
    await settle()
    check('the chosen account committed before enabling the plugin', () => {
      assert.deepEqual(requests.find((r) => r.action === 'import_providers').sources, ['k1'])
      assert.equal(enabled, false)
      shows('Enable plugin')
    })
    await click('Enable plugin')
    await click('Cancel')
    check('canceling plugin enablement keeps the other provider', () => {
      assert.equal(saved.length, 1)
      assert.equal(enabled, false)
    })
    await click('Enable plugin')
    await click('Enable in HermRetro')
    await settle()
    check('a reassigned account label requires fresh confirmation without losing the stable choices', () => {
      shows('Review the changed provider connections.')
      assert.ok(doc.querySelector('[aria-label="Add Moved"]'))
      assert.deepEqual(scenario.storage['providerSelection:new'], { plug: 'plug-new', two: 'two-new' })
    })
    await click('Import 2 providers')
    await settle()
    await click('Check again')
    await settle()
    check('plugin sources across profiles moved to the new scan', () => {
      hides('Enable plugin')
      assert.equal(scenario.storage['providerSelection:new'].two, 'two-new')
    })
    await click('Check again')
    await settle()
    await click('Choose defaults')
    await settle()
    check('defaults use only confirmed studio models and reasoning levels', () => {
      assert.equal(saved.length, 3)
      assert.ok(!requests.some(r => r.sources?.includes('replacement')))
      assert.equal(requests.find(r => r.sources?.includes('two-new')).profile, 'default')
      shows('Model defaults')
      hides('Not imported')
      shows('High')
      hides('Medium')
      hides('Off')
      assert.equal(doc.querySelector('.cs-fr-field select').options.length, 3)
    })
    scenario.storage.buildModel = { provider: 'previous', model: 'previous' }
    await click('High')
    await click('Save defaults')
    await settle()
    check('defaults commit after both connections', () =>
      assert.deepEqual(done, { provider: 'one', model: 'live-model', revision: 'revision' })
    )
    check('a conflict preserves the prior preference', () =>
      assert.equal(scenario.storage.buildModel.provider, 'previous')
    )
    await click('Use for new games')
    await settle()
    check('unconfirmed local choice stays pending', () =>
      assert.equal(scenario.storage.buildModel.provider, 'previous')
    )
    const receipt = first.provider_finish
    first.provider_finish = { ...receipt, visit: 'superseded' }
    await clock.fire()
    check('an unrelated finish never authorizes a pending pick', () =>
      assert.equal(scenario.storage.buildModel.provider, 'previous')
    )
    first.provider_finish = receipt
    await clock.fire()
    check('the matching finish restores the local-only model and reasoning after a lost reply', () => {
      assert.deepEqual(scenario.storage.buildModel, { provider: 'one', model: 'live-model', effort: 'high' })
    })
  }
)
