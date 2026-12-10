import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, complete, dom, mount, page, scenario, settle, tab }) => {
  const document = dom.window.document
  const FULL = ['gpt-6.2-sol', 'gpt-6.1-sol']
  const SHORT = ['gpt-6.1-sol']
  const row = models => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: models.length, models })
  let reads = 0

  buildScenario()
  scenario.storage.modelCatalogs = [['app-gateway', [{ slug: 'openai-codex', models: FULL }]]]
  scenario.connectionId = 'app-gateway'
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => {
    reads += 1
    return { model: 'gpt-6.1-sol', provider: 'openai-codex', providers: [row(SHORT)] }
  }
  scenario.byMethod['plugin.hermretro.benchmark'] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a racing game.', models: [{ provider: 'openai-codex', model: 'gpt-6.2-sol' }], effort: 'high' } })

  const pill = () => document.querySelector('.cs-bm-box > .cs-bm-foot button[aria-haspopup="dialog"]')
  const sheet = () => document.querySelector('.cs-bm-sheet')
  const rows = () => [...sheet().querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' · ')[0])
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup and the catalog are read', () => Boolean(pill()) && reads === 1)
  await act(async () => { pill().click() })
  await until('the lineup is open', () => Boolean(sheet()) && rows().length > 0)
  check('the first answer after the page starts keeps the models saved for its gateway', () => {
    assert.deepEqual(rows(), FULL)
    assert.equal(Boolean(sheet().querySelector('.cs-bm-chip [aria-label="Not available"]')), false)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels'] })
