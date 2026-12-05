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
  const live = { id: '2026-12-04_12-00-00', state: 'running', stop: false, started: 1796378400, prompt: { name: null, text: 'Make a racing game with rain.' }, runs: [run({ state: 'running' })] }
  const backend = { batches: [older], lost: true }
  const sent = []

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pair.model, provider: pair.provider, providers: [{ slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pair.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a maze.', models: [pair], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_run_start')] = params => {
    sent.push(params.request)
    if (backend.lost) throw new Error('The connection dropped.')
    return { ok: true, batch: older }
  }
  const view = () => document.querySelector('.cs-bm-batch')
  const box = () => document.querySelector('.cs-bm-run')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup is up with its history', () => Boolean(box()) && Boolean(document.querySelector('.cs-bm-history button')))
  check('with no batch running the setup stays', () => assert.ok(!view(), 'no batch open'))

  await click('Run', box())
  await until('the lost start says so', () => Boolean(box().querySelector('[role="alert"]')))
  await click('Earlier one', document.querySelector('.cs-bm-history'))
  await until('the earlier batch is open', () => Boolean(view()))
  await click('‹ Benchmark', view())
  await until('the setup is back', () => Boolean(box()))
  backend.lost = false
  await click('Run', box())
  await until('the start is asked again', () => sent.length === 2)
  check('a start still unanswered keeps its request id through a visit to a batch', () => assert.equal(sent[1], sent[0]))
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
    assert.notEqual(sent[2], sent[1])
    assert.notEqual(sent[3], sent[2])
  })

  await tab('Games')
  backend.batches = [older, live]
  await tab('Benchmark')
  await until('the running batch opens', () => Boolean(view()))
  check('a batch started while the page was away is opened on return, named by the start of its prompt', () => {
    assert.match(view().querySelector('.cs-bm-top').textContent, /Make a racing game with rain\..*Running · 1 of 1/)
    assert.match(view().querySelector('.cs-bm-run-col').textContent, /Working2 min/)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'] })
