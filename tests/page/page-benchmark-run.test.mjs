// The Benchmark page's Run and Stop: what a start sends, the newest batch's models with where each one is, a start
// that failed asked again under the same request id, and nothing to run without text and a model.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle, tab, typeInto } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const sol = { provider: 'openai-codex', model: 'gpt-6.1-sol' }
  const saved = { id: 'a'.repeat(16), name: 'Racer', text: 'Make a racing game.', updated: 1 }
  const backend = { batches: [], away: false }
  const sent = { start: [], stop: [] }
  const batch = states => ({
    id: '2026-12-04_10-00-00', state: states.includes('running') || states.includes('waiting') ? 'running' : 'finished', stop: false,
    runs: [opus, sol].map((pair, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pair, state: states[index] }))
  })

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] },
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: [sol.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({
    ok: true, store: 'store-1', prompts: [saved], lineups: [],
    setup: { prompt: saved.id, text: saved.text, models: [opus, sol], effort: 'high' }
  })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { prompt: null, text: params.text ?? saved.text, models: [opus, sol], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run_start')] = params => {
    sent.start.push(params)
    if (backend.away) return { ok: false, code: 'HERMES_UNREACHABLE', error: 'Hermes could not be reached to run the benchmark.' }
    backend.batches = [batch(['running', 'waiting'])]
    return { ok: true, batch: backend.batches[0] }
  }
  scenario.byMethod[rpc('benchmark_run_stop')] = params => {
    sent.stop.push(params)
    backend.batches = [{ ...batch(['stopped', 'not_run']), state: 'stopped', stop: true }]
    return { ok: true, batch: backend.batches[0] }
  }
  const box = () => document.querySelector('.cs-bm-run')
  const runButton = () => [...box().querySelectorAll('button')].find(node => node.textContent === 'Run')
  const stopButton = () => [...box().querySelectorAll('button')].find(node => node.textContent === 'Stop')
  const rows = () => [...box().querySelectorAll('.cs-bm-runs li')].map(node => [...node.children].map(part => part.textContent))
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup and the batches are read', () => Boolean(box()) && !runButton().disabled)
  check('with nothing run yet there is Run and no list', () => {
    assert.ok(!stopButton(), 'no Stop')
    assert.deepEqual(rows(), [])
  })

  backend.batches = [batch(['running', 'waiting'])]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: backend.batches[0].id, place: 1, state: 'running' } }) })
  await until('the other window\'s batch is listed', () => rows().length === 2)
  check('a batch started in another window is found by its event, with Stop', () => assert.ok(!stopButton().disabled))
  backend.batches = [{ ...batch(['running', 'not_run']), stop: true }]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
  await until('the stopped batch\'s answer is shown', () => rows()[1]?.[1] === 'Not run')
  check('Stop can be asked again while the run still runs', () => assert.ok(!stopButton().disabled))
  backend.batches = []
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
  await until('the list is empty again', () => rows().length === 0)

  backend.away = true
  await click('Run', box())
  await until('the refusal is shown', () => Boolean(box().querySelector('[role="alert"]')))
  check('a start Hermes could not take says so and lists nothing', () => {
    assert.match(box().querySelector('[role="alert"]').textContent, /could not be reached/)
    assert.deepEqual(rows(), [])
  })

  backend.away = false
  await click('Run', box())
  await until('the batch is listed', () => rows().length === 2)
  check('Run sends the saved prompt by name, the models in order and the effort', () => {
    const { request, store, ...asked } = sent.start[1]
    assert.deepEqual(asked, { prompt: { name: 'Racer', text: saved.text }, models: [opus, sol], effort: 'high' })
    assert.equal(store, 'store-1')
    assert.equal(request.length, 16)  // the SDK stand-in's ids are not hex; the real form is the backend's test
  })
  check('the start asked again carries the first one\'s request id', () => assert.equal(sent.start[1].request, sent.start[0].request))
  check('each model is listed with where it is', () => {
    assert.deepEqual(rows(), [['Claude Opus 5.5', 'Running'], ['GPT-6.1 Sol', 'Waiting']])
    assert.equal(box().querySelector('.cs-bm-runs').getAttribute('aria-label'), '2026-12-04_10-00-00')
  })
  check('while a batch runs there is Stop and no second Run', () => {
    assert.ok(runButton().disabled)
    assert.ok(!stopButton().disabled)
  })

  await click('Stop', box())
  await until('the batch has stopped', () => !stopButton())
  check('Stop names the batch, and the list says what each run became', () => {
    assert.equal(sent.stop[0].batch, '2026-12-04_10-00-00')
    assert.deepEqual(rows(), [['Claude Opus 5.5', 'Stopped'], ['GPT-6.1 Sol', 'Not run']])
    assert.ok(!runButton().disabled)
  })

  await typeInto(document.querySelector('.cs-bm-prompt textarea'), saved.text + ' With rain.')
  await click('Run', box())
  await until('the second batch is asked for', () => sent.start.length === 3)
  check('edited words run as typed, under no saved name and a new request id', () => {
    assert.deepEqual(sent.start[2].prompt, { name: null, text: saved.text + ' With rain.' })
    assert.notEqual(sent.start[2].request, sent.start[1].request)
  })

  await click('Stop', box())
  await typeInto(document.querySelector('.cs-bm-prompt textarea'), '   ')
  await settle()
  check('without words there is nothing to run', () => assert.ok(runButton().disabled))
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns'] })
