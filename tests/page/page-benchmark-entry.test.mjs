// Entering the Benchmark page: a batch that runs is opened by itself, found by its state and decided on an answer of
// this visit, never on the list kept from an earlier one; and a start still unanswered keeps its request id through
// a visit to a batch's results, until the setup asked for changes.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab, typeInto } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pair = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const run = more => ({ place: 1, folder: '01-x', ...pair, state: 'finished', started: Date.now() / 1000 - 125, result: null, game: { title: null, made: false, playable: false }, ...more })
  // A later name on purpose: the running batch is found by its state, not by the order of the names.
  const older = { id: '2026-12-05_09-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Earlier one', text: 'Make a maze.' }, runs: [run({})] }
  const live = {
    id: '2026-12-04_12-00-00', state: 'running', stop: false, started: 1796378400, prompt: { name: null, text: 'Make a racing game with rain.' },
    // One model through three providers, two sharing a name and the third named like the first's id.
    runs: ['lab-east', 'lab-west', 'lab-test'].map((provider, index) => run({ place: index + 1, folder: `0${index + 1}-x`, provider, model: 'qwen3', state: index ? 'waiting' : 'running' }))
  }
  const backend = { batches: [older], lost: true }
  const sent = []

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pair.model, provider: pair.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pair.model] },
    { slug: 'lab-east', name: 'Local', authenticated: true, models: ['qwen3'] },
    { slug: 'lab-west', name: 'Local', authenticated: true, models: ['qwen3'] },
    { slug: 'lab-test', name: 'lab-east', authenticated: true, models: ['qwen3'] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a maze.', models: [pair], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_prompt_save')] = params => ({ ok: true, prompts: [{ id: 'b'.repeat(16), name: params.name, text: params.text, updated: 2 }], prompt: 'b'.repeat(16) })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { prompt: params.prompt ?? null, text: params.text ?? 'Make a maze.', models: [pair], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_run_start')] = params => {
    sent.push(params)
    if (backend.lost) throw new Error('The connection dropped.')
    return { ok: true, batch: older }
  }
  const view = () => document.querySelector('.cs-bm-batch')
  const box = () => document.querySelector('.cs-bm-box')
  const shelf = () => document.querySelector('.cs-bm-shelf')
  const prompt = () => document.querySelector('.cs-bm-prompt')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup is up with its shelf', () => Boolean(box()) && Boolean(shelf()?.querySelector('.cs-bm-stack')))
  check('with no batch running the setup stays', () => assert.ok(!view(), 'no batch open'))

  await click('Run', box())
  await until('the lost start says so', () => Boolean(document.querySelector('.cs-bm-setup > [role="alert"]')))
  // The same words saved under a name meanwhile are still the same start.
  await click('Unsaved prompt', prompt())
  await click('Save as new', prompt())
  await typeInto(prompt().querySelector('.cs-bm-naming input'), 'Maze')
  await click('Save', prompt().querySelector('.cs-bm-naming'))
  await until('the prompt is saved', () => prompt().querySelector('.cs-bm-name').textContent === 'Maze')
  await click('Earlier one', shelf())
  await until('the earlier batch is open', () => Boolean(view()))
  await click('‹ Benchmark', view())
  await until('the setup is back', () => Boolean(box()))
  backend.lost = false
  await click('Run', box())
  await until('the start is asked again', () => sent.length === 2)
  check('a start still unanswered keeps its request id through a visit to a batch and a save of its words', () => {
    assert.equal(sent[1].request, sent[0].request)
    assert.deepEqual([sent[0].prompt.name, sent[1].prompt.name], [null, 'Maze'])
  })
  await until('the answered batch opens', () => Boolean(view()))
  await click('‹ Benchmark', view())
  await until('the setup is back again', () => Boolean(box()))

  backend.lost = true
  await click('Run', box())
  await until('another start is lost', () => sent.length === 3)
  await typeInto(document.querySelector('.cs-bm-prompt textarea'), 'Make a maze with keys.')
  await click('Run', box())
  await until('the edited setup is asked for', () => sent.length === 4)
  check('a changed setup is another batch: it does not carry the lost start\'s id', () => {
    assert.notEqual(sent[2].request, sent[1].request)
    assert.notEqual(sent[3].request, sent[2].request)
  })

  await tab('Games')
  backend.batches = [older, live]
  await tab('Benchmark')
  await until('the running batch opens', () => Boolean(view()))
  check('a batch started while the page was away is opened on return, named by the start of its prompt', () => {
    assert.match(view().querySelector('.cs-bm-top').textContent, /Make a racing game with rain\..*Running · 1 of 3/)
    const first = view().querySelector('.cs-bm-board .cs-bm-row:not(.head)')
    assert.equal(first.querySelector('.cs-bm-state').textContent, 'Working')
    assert.equal(first.querySelector('.cs-bm-measure b').textContent, '2 min')
  })
  check('no two runs of a batch share a name, however their providers are named', () => {
    assert.deepEqual([...view().querySelectorAll('.cs-cart')].map(node => node.getAttribute('aria-label')), ['qwen3 · lab-east · 1', 'qwen3 · lab-west', 'qwen3 · lab-test'])
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'] })
