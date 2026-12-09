// The Benchmark page's Run and Stop: what a start sends, the batch it opens with where each model is, a start that
// failed asked again under the same request id, a batch found running on load or by its event, and nothing to run
// without text and a model.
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
  const sent = { start: [], stop: [], runs: [] }
  const batch = (states, id = '2026-12-04_10-00-00') => ({
    id, state: states.includes('running') || states.includes('waiting') ? 'running' : 'finished', stop: false,
    started: 1796378400, prompt: { name: 'Racer', text: saved.text },
    runs: [opus, sol].map((pair, index) => ({
      place: index + 1, folder: `0${index + 1}-x`, ...pair, state: states[index], started: null, result: null, game: { title: null, made: false, playable: false }
    }))
  })

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] },
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: [sol.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({
    ok: true, store: backend.store ?? 'store-1', prompts: backend.store ? [] : [saved], lineups: [],
    setup: { prompt: saved.id, text: saved.text, models: [opus, sol], effort: 'high' }
  })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { prompt: null, text: params.text ?? saved.text, models: [opus, sol], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_prompt_save')] = () => ({ ok: false, code: 'INVALID', error: 'Another prompt is already called Racer.' })
  scenario.byMethod[rpc('benchmark_runs')] = params => { sent.runs.push(params.store); return { ok: true, batches: backend.batches } }
  scenario.byMethod[rpc('benchmark_run')] = params => {
    const found = backend.batches.find(item => item.id === params.batch)
    return found ? { ok: true, batch: found } : { ok: false, code: 'BATCH_UNKNOWN', error: 'That benchmark batch is not here.' }
  }
  scenario.byMethod[rpc('benchmark_run_start')] = params => {
    sent.start.push(params)
    if (backend.away) return { ok: false, code: 'HERMES_UNREACHABLE', error: 'Hermes could not be reached to run the benchmark.' }
    backend.batches = [batch(['running', 'waiting'], `2026-12-04_11-00-0${sent.start.length}`)]
    return { ok: true, batch: backend.batches[0] }
  }
  scenario.byMethod[rpc('benchmark_run_stop')] = params => {
    sent.stop.push(params)
    backend.batches = [{ ...batch(['stopped', 'not_run'], params.batch), state: 'stopped', stop: true }]
    return { ok: true, batch: backend.batches[0] }
  }
  const box = () => document.querySelector('.cs-bm-box')
  const refusal = () => document.querySelector('.cs-bm-setup > [role="alert"]')
  const shelf = () => document.querySelector('.cs-bm-shelf')
  const view = () => document.querySelector('.cs-bm-batch')
  const runButton = () => [...box().querySelectorAll('button')].find(node => node.textContent === 'Run')
  const stopButton = () => [...view().querySelectorAll('button')].find(node => node.textContent === 'Stop')
  const lines = () => [...(view()?.querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)') ?? [])]
  const rows = () => lines().map(node => [node.querySelector('.cs-bm-model').textContent, node.querySelector('.cs-bm-state').textContent])
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup and the batches are read', () => Boolean(box()) && !runButton().disabled)
  check('with nothing run yet there is Run and no batch', () => assert.ok(!view(), 'no batch'))

  backend.batches = [batch(['running', 'waiting'])]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: backend.batches[0].id, place: 1, state: 'running' } }) })
  await until('the other window\'s batch is found', () => runButton().disabled)
  check('a batch started in another window is found by its event: no second Run, and it is listed', () => {
    assert.match(shelf().textContent, /Racer.*Running/)
  })
  await click('Racer', shelf())
  await until('the batch is open', () => rows().length === 2)
  check('the open batch has Stop', () => assert.ok(!stopButton().disabled))
  backend.batches = [{ ...batch(['running', 'not_run']), stop: true }]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
  await until('the stopped batch\'s answer is shown', () => rows()[1]?.[1] === 'Not run')
  check('Stop can be asked again while the run still runs', () => assert.ok(!stopButton().disabled))
  backend.batches = []
  await click('‹ Benchmark', view())
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
  await until('nothing runs any more', () => Boolean(box()) && !runButton().disabled)

  const prompt = () => document.querySelector('.cs-bm-prompt')
  await click('Racer', prompt())
  await click('Save as new', prompt())
  await typeInto(prompt().querySelector('.cs-bm-naming input'), 'Racer')
  await click('Save', prompt().querySelector('.cs-bm-naming'))
  await until('the name is refused', () => Boolean(prompt().querySelector('[role="alert"]')))
  await act(async () => { prompt().querySelector('textarea').dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })

  backend.away = true
  await click('Run', box())
  await until('the refusal is shown', () => Boolean(refusal()))
  check('a start Hermes could not take says so under the box, whatever a save was refused before, and opens nothing', () => {
    assert.match(refusal().textContent, /could not be reached/)
    assert.equal(document.querySelectorAll('.cs-bm-setup [role="alert"]').length, 1)
    assert.ok(!view(), 'no batch')
  })

  backend.away = false
  await click('Run', box())
  await until('the batch opens', () => rows().length === 2)
  check('Run sends the saved prompt by name, the models in order and the effort', () => {
    const { request, store, ...asked } = sent.start[1]
    assert.deepEqual(asked, { prompt: { name: 'Racer', text: saved.text }, models: [opus, sol], effort: 'high' })
    assert.equal(store, 'store-1')
    assert.equal(request.length, 16)  // the SDK stand-in's ids are not hex; the real form is the backend's test
  })
  check('the start asked again carries the first one\'s request id', () => assert.equal(sent.start[1].request, sent.start[0].request))
  check('each model is shown with where it is, and how far the batch is', () => {
    assert.deepEqual(rows(), [['Claude Opus 5.5', 'Working'], ['GPT-6.1 Sol', 'Waiting']])
    assert.match(view().querySelector('.cs-bm-top').textContent, /Running · 1 of 2/)
  })
  check('a running batch shows no verdicts, no ranks, no sorting and no tool calls', () => {
    assert.ok(!view().querySelector('.cs-bm-wins'), 'no verdicts')
    assert.deepEqual(lines().map(row => row.querySelector('.cs-bm-rank').textContent), ['', ''])
    assert.ok(!view().querySelector('.cs-bm-row.head button'), 'no sorting')
    assert.ok(!view().querySelector('.cs-bm-kinds'), 'no tool calls')
  })

  await click('Stop', view())
  await until('the batch has stopped', () => !stopButton())
  check('Stop names the batch, and the batch says what each run became', () => {
    assert.equal(sent.stop[0].batch, '2026-12-04_11-00-02')
    assert.deepEqual(rows(), [['Claude Opus 5.5', 'Stopped'], ['GPT-6.1 Sol', 'Not run']])
  })
  check('a run that never ran is a row of dashes', () => {
    const never = lines()[1]
    assert.equal(never.dataset.state, 'not_run')
    assert.deepEqual([...never.querySelectorAll('.cs-bm-measure b')].map(node => node.textContent), ['—', '—', '—', '—', '—'])
  })

  await click('‹ Benchmark', view())
  await until('the setup is back', () => Boolean(box()) && !runButton().disabled)
  await typeInto(document.querySelector('.cs-bm-prompt textarea'), saved.text + ' With rain.')
  await click('Run', box())
  await until('the second batch is asked for', () => sent.start.length === 3)
  check('edited words run as typed, under no saved name and a new request id', () => {
    assert.deepEqual(sent.start[2].prompt, { name: null, text: saved.text + ' With rain.' })
    assert.notEqual(sent.start[2].request, sent.start[1].request)
  })

  await until('the second batch opens', () => Boolean(view()))
  await click('Stop', view())
  await until('it stopped', () => !stopButton())
  await click('‹ Benchmark', view())
  await until('the setup is back again', () => Boolean(box()))
  await typeInto(document.querySelector('.cs-bm-prompt textarea'), '   ')
  await settle()
  check('without words there is nothing to run', () => assert.ok(runButton().disabled))

  backend.store = 'store-2'
  backend.batches = []
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { reset: true } }) })
  await until('the emptied store is read', () => sent.runs.at(-1) === 'store-2')
  check('after a factory reset the page starts over from the store as it is now', () => {
    assert.ok(!shelf())
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'] })
