// Compare on the Benchmark page with batches of both kinds: each batch says its kind, and a model's numbers are
// pooled only over batches of one kind, each kind's best marked among its own rows.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' }
  ]
  const result = (seconds, usd) => ({
    state: 'finished', seconds, error: null, calls: 200, cost: { usd, status: 'estimated' }, tokens: {},
    tools: { chromatic_rom_build: 2 }, tool_errors: 0, builds: 2, tool_calls: 40
  })
  const made = { title: 'Bolt Bounce', made: true, playable: true }
  const batch = (id, kind, runs) => ({
    id, kind, state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, effort: 'max', turns: 60,
    runs: runs.map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, state: 'finished', rating: null, kept: false, chat: `chat-${index + 1}`, game: made, ...run }))
  })
  const batches = [
    batch('2026-12-04_10-00-00', 'gbdk', [{ result: result(600, 3) }, { result: result(300, 9) }]),
    batch('2026-12-03_10-00-00', 'gbstudio', [{ result: result(1200, 10) }, { result: result(2400, 8) }]),
    batch('2026-12-02_10-00-00', 'gbstudio', [{ result: result(1800, 12) }])
  ]

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pairs[0].model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches })
  scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
  scenario.byMethod[rpc('benchmark_compare')] = params => ({ ok: true, batches: params.batches.map(id => batches.find(item => item.id === id)) })

  const list = () => document.querySelector('.cs-bm-all-batches')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const press = async node => {
    assert.ok(node, 'nothing to press')
    await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const button = text => [...list().querySelectorAll('button')].find(node => node.textContent === text)

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches stand on the floor', () => document.querySelectorAll('.cs-bm-shelf .cs-bm-stack').length === 3)
  await click('All batches', document.querySelector('.cs-bm-shelf'))
  await until('the batches are listed', () => list()?.querySelectorAll('li').length === 3)
  await click('Select', list())
  for (const box of list().querySelectorAll('input[type="checkbox"]')) await press(box)
  await press(button('Compare 3'))
  await until('the batches are side by side', () => Boolean(document.querySelector('.cs-bm-models tbody tr')))

  check('each batch compared says the kind it made its games in', () => {
    assert.deepEqual([...document.querySelectorAll('.cs-bm-compared li')].map(item => item.lastChild.textContent), ['GBDK', 'GB Studio', 'GB Studio'])
  })
  check('a model has a row per kind, its numbers pooled over that kind\'s batches alone, each kind\'s best marked', () => {
    const rows = [...document.querySelectorAll('.cs-bm-models tbody tr')].map(row => [...row.children].map(cell => [cell.textContent, cell.classList.contains('best')]))
    const named = [...document.querySelectorAll('.cs-bm-models tbody tr')].map(row => [row.querySelector('.cs-bm-model').textContent, row.querySelector('th .cs-bm-run-col > .cs-bm-note').textContent])
    assert.deepEqual(named.map(([, kind]) => kind), ['GBDK', 'GBDK', 'GB Studio', 'GB Studio'])
    assert.deepEqual(named.map(([name]) => name), [named[0][0], named[1][0], named[0][0], named[1][0]])
    assert.ok(named[0][0].startsWith('Claude Opus 5.5') && named[1][0] && named[1][0] !== named[0][0])
    assert.deepEqual(rows.map(row => row.slice(1, 4)), [
      [['1 of 1', false], ['10 min', false], ['$3.00', true]],
      [['1 of 1', false], ['5 min', true], ['$9.00', false]],
      [['2 of 2', false], ['25 min', true], ['$11.00', false]],
      [['1 of 1', false], ['40 min', false], ['$8.00', true]]
    ])
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkCompare'] })
