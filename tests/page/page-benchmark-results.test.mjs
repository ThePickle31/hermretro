// The Benchmark page's results: an ended batch's verdicts, its rows with the best of each, the tools every model
// used, a number Hermes did not report shown as a dash, one run in full, and a batch that runs opened on load.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' },
    { provider: 'claude-sub', model: 'claude-sonnet-5-5' }
  ]
  const result = more => ({
    state: 'finished', seconds: 1320, error: null, calls: 212, cost: { usd: 12.8, status: 'estimated' },
    tokens: { input: 1204, output: 171020, reasoning: null, cache_read: 31_400_000, cache_write: 702_000 },
    tools: { chromatic_rom_build: 1, terminal: 40 }, tool_errors: 4, builds: 1, tool_calls: 41, ...more
  })
  const ended = {
    id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' },
    runs: [
      { state: 'finished', result: result({}), game: { title: 'Bolt Bounce', playable: true } },
      // Cheaper and slower, with no price reported for its mistakes' sake: zero mistakes is a number and counts.
      { state: 'finished', result: result({ seconds: 2040, cost: { usd: 9.42, status: 'estimated' }, tool_errors: 0, builds: 4, tools: { chromatic_rom_build: 4, write_file: 9 }, tool_calls: 13 }), game: { title: 'Bolt Bounce', playable: true } },
      // Failed sooner and cheaper than both: it is nobody's best.
      { state: 'failed', result: result({ state: 'failed', seconds: 60, cost: { usd: null, status: 'unknown' }, error: 'The provider refused the request.', tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: null, playable: false } }
    ].map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, ...run }))
  }
  const backend = { batches: [ended] }
  const covers = []

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pairs[0].model, pairs[2].model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make Bolt Bounce.', models: [pairs[0]], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_cover')] = params => {
    covers.push(params.run)
    return { ok: true, cover: params.run === '01-x' ? 'data:image/png;base64,AAAA' : null }
  }
  const view = () => document.querySelector('.cs-bm-batch')
  const one = () => document.querySelector('.cs-bm-one')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const openRun = async name => {
    const cart = view().querySelector(`.cs-cart[aria-label="${name}"]`)
    assert.ok(cart, 'cartridge not found: ' + name)
    await act(async () => { cart.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const cells = label => {
    const all = [...view().querySelectorAll('.cs-bm-grid > *')]
    const at = all.findIndex(node => node.textContent === label && node.getAttribute('role') === 'rowheader')

    return all.slice(at + 1, at + 4).map(node => [node.querySelector('b').textContent, node.classList.contains('best')])
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-history button')))
  check('an ended batch is listed by its prompt with how many finished, and is not opened by itself', () => {
    assert.match(document.querySelector('.cs-bm-history').textContent, /Bolt Bounce.*2 of 3 finished/)
    assert.ok(!view(), 'no batch open')
  })

  await click('Bolt Bounce', document.querySelector('.cs-bm-history'))
  await until('the batch is open', () => Boolean(view()?.querySelector('.cs-bm-wins')))
  check('the verdicts name the finished runs only', () => {
    assert.deepEqual(
      [...view().querySelectorAll('.cs-bm-wins > div')].map(node => [...node.children].map(part => part.textContent)),
      [['Fastest', 'Claude Opus 5.5', '22 min'], ['Cheapest to finish', 'GPT-6.1 Sol', '$9.42'], ['Fewest mistakes', 'GPT-6.1 Sol', '0']]
    )
  })
  check('each row marks the best finished run, and a number Hermes did not give is a dash', () => {
    assert.deepEqual(cells('Time'), [['22 min', true], ['34 min', false], ['1 min', false]])
    assert.deepEqual(cells('Cost'), [['$12.80', false], ['$9.42', true], ['—', false]])
    assert.deepEqual(cells('Builds'), [['1', true], ['4', false], ['0', false]])
  })
  check('the tools are a row each, the most used first, a column per model', () => {
    assert.deepEqual(
      [...view().querySelectorAll('.cs-bm-tools tbody tr')].map(row => [...row.children].map(cell => cell.textContent)),
      [['terminal', '40', '', ''], ['write_file', '', '9', ''], ['chromatic_rom_build', '1', '4', '']]
    )
  })
  await until('the covers were asked for and one is shown', () => covers.length === 2 && Boolean(view().querySelector('.cs-cart img')))
  check('a cover is asked only for a run that made a game, and shown on its cartridge', () => {
    assert.deepEqual([...covers].sort(), ['01-x', '02-x'])
    assert.equal(view().querySelector('.cs-cart img').getAttribute('src'), 'data:image/png;base64,AAAA')
    assert.match(view().querySelectorAll('.cs-cart')[2].textContent, /No game/)
  })

  await openRun('Claude Sonnet 5.5')
  await until('the run is open', () => Boolean(one()))
  check('a failed run says what Hermes said', () => {
    assert.equal(one().querySelector('[role="alert"]').textContent, 'The provider refused the request.')
    assert.match(one().querySelector('.cs-bm-run-col .cs-bm-state').textContent, /Failed/)
  })
  await click('‹ Bolt Bounce', one())
  await until('back at the batch', () => Boolean(view()))
  await openRun('Claude Opus 5.5')
  await until('the first run is open', () => Boolean(one()))
  check('one run shows its numbers, its tokens and its tools', () => {
    const facts = Object.fromEntries([...one().querySelectorAll('.cs-bm-facts > div')].map(node => [node.querySelector('small').textContent, node.querySelector('b').textContent]))
    assert.deepEqual(facts, { Time: '22 min', 'Cost, estimated': '$12.80', 'Model calls': '212', 'Tool calls': '41', Mistakes: '4', Builds: '1' })
    const tables = [...one().querySelectorAll('.cs-bm-kv')].map(table => [...table.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent)))
    assert.deepEqual(tables[0], [['Input', '1,204'], ['Output', '171k'], ['Reasoning', '—'], ['Cache read', '31.4M'], ['Cache write', '702k']])
    assert.deepEqual(tables[1], [['terminal', '40'], ['chromatic_rom_build', '1']])
  })

}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })

// A batch that runs when the page is opened is opened by itself.
await runScenario(async helpers => {
  const { answered, buildScenario, check, complete, dom, mount, page, scenario, settle, tab } = helpers
  const rpc = name => `plugin.hermretro.${name}`
  const pair = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const batch = {
    id: '2026-12-04_12-00-00', state: 'running', stop: false, started: 1796378400, prompt: { name: null, text: 'Make a racing game with rain.' },
    runs: [{ place: 1, folder: '01-x', ...pair, state: 'running', started: Date.now() / 1000 - 125, result: null, game: { title: null, playable: false } }]
  }
  // An older name sorts first here on purpose: the running batch is found by its state.
  const older = { ...batch, id: '2026-12-05_09-00-00', state: 'finished', runs: [{ ...batch.runs[0], state: 'finished' }] }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pair.model, provider: pair.provider, providers: [] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [older, batch] })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: params.batch === batch.id ? batch : older })

  await mount(page)
  await settle()
  await tab('Benchmark')
  for (let turn = 0; turn < 100 && !dom.window.document.querySelector('.cs-bm-batch'); turn++) await settle()
  check('the running batch is open, named by the start of its prompt, with its time so far', () => {
    const view = dom.window.document.querySelector('.cs-bm-batch')
    assert.match(view.querySelector('.cs-bm-top').textContent, /Make a racing game with rain\..*Running · 1 of 1/)
    assert.match(view.querySelector('.cs-bm-run-col').textContent, /Working2 min/)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'] })
