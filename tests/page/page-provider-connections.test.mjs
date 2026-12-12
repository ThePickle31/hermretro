import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(
  async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, settle, act, dom }) => {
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
      {
        provider: 'plug',
        label: 'Plugin',
        sources: [
          {
            id: enabled ? 'new' : 'old',
            kind: enabled ? 'native' : 'plugin',
            plugin: 'Plugin',
            method: 'external_process',
            profile: 'work',
            models: []
          }
        ]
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
        first.provider_decision = 'imported'
        return { ok: true }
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
        { slug: 'plug', authenticated: true, models: ['plugin-model'] }
      ]
    })
    await render()
    await settle(30)
    const doc = dom.window.document
    const add = (label) => act(async () => doc.querySelector('[aria-label="Add ' + label + '"]').click())
    check('scan shows incomplete inventory without blocking choices', () => {
      shows('Could not scan broken')
      shows('2 found')
    })
    const select = doc.querySelector('select')
    await act(async () => {
      select.value = 'k1'
      select.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
    })
    await add('Example')
    await add('Plugin')
    await click('Import 2 providers')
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
    await click('Check again')
    await settle()
    await click('Choose defaults')
    await settle()
    check('defaults use only confirmed studio models and reasoning levels', () => {
      assert.equal(saved.length, 2)
      shows('Model defaults')
      hides('Not imported')
      shows('High')
      hides('Medium')
      hides('Off')
      assert.equal(doc.querySelector('.cs-fr-field select').options.length, 2)
    })
    await click('High')
    await click('Save defaults')
    await settle()
    check('defaults commit after both connections', () =>
      assert.deepEqual(done, { provider: 'one', model: 'live-model', revision: 'revision' })
    )
  }
)
