import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, complete, dom, emit, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' },
    { provider: 'claude-sub', model: 'claude-sonnet-5-5' }
  ]
  const nothing = { title: null, made: false, playable: false }
  const result = { state: 'finished', seconds: 60, error: null, calls: 2, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 1 }
  const batch = (id, state, name, runs) => ({
    id, state, stop: false, started: 1796378400, prompt: { name, text: `Make ${name}.` },
    runs: runs.map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, ...run }))
  })
  const ended = batch('2026-12-04_10-00-00', 'incomplete', 'Bolt Bounce', [
    { state: 'finished', result, game: { title: 'Bolt', made: true, playable: true } },
    { state: 'failed', result: { ...result, state: 'failed' }, game: nothing }
  ])
  const running = batch('2026-12-05_10-00-00', 'running', 'Paper Glide', [
    { state: 'finished', result, game: nothing },
    { state: 'running', result: null, game: nothing },
    { state: 'waiting', result: null, game: nothing }
  ])
  const backend = { batches: [ended] }
  const covers = []
  const watched = new Map()

  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback }
    observe(node) { watched.set(node, this.callback) }
    disconnect() { [...watched].filter(([, callback]) => callback === this.callback).forEach(([node]) => watched.delete(node)) }
  }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [pairs[0]], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_cover')] = params => {
    covers.push(`${params.batch} ${params.run}`)
    return { ok: true, cover: params.batch === ended.id && params.run === '01-x' ? 'data:image/png;base64,AAAA' : null }
  }

  const cards = () => [...document.querySelectorAll('.cs-bm-history li')]
  const card = name => cards().find(node => node.querySelector('.cs-bm-open b').textContent === name)
  const see = async node => { await act(async () => { watched.get(node)([{ target: node, isIntersecting: true }]) }) }
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batch is listed', () => cards().length === 1)
  check('a card off screen asks for no cover', () => {
    assert.deepEqual(covers, [])
    assert.equal(card('Bolt Bounce').querySelectorAll('.cs-cart').length, 2)
  })

  await see(card('Bolt Bounce'))
  await until('its covers are shown', () => Boolean(card('Bolt Bounce').querySelector('.cs-cart img')))
  check('a card on screen shows each ended run\'s cover, and a ghost for a run without one', () => {
    assert.deepEqual(covers, [`${ended.id} 01-x`, `${ended.id} 02-x`])
    assert.deepEqual([...card('Bolt Bounce').querySelectorAll('.cs-cart')].map(node => node.classList.contains('ghost')), [false, true])
  })

  backend.batches = [running, ended]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: running.id, place: 2, state: 'running' } }) })
  await until('the running batch is listed', () => cards().length === 2)
  await see(card('Paper Glide'))
  await settle()
  check('a running batch asks only for its ended runs\' covers, and the ones read are kept', () => {
    assert.deepEqual(covers, [`${ended.id} 01-x`, `${ended.id} 02-x`, `${running.id} 01-x`])
    assert.deepEqual([...card('Paper Glide').querySelectorAll('.cs-cart')].map(node => node.classList.contains('ghost')), [true, true, true])
  })
  check('a card is newest first, with its title, date and state, and a tick box of its own', () => {
    assert.deepEqual(cards().map(node => node.querySelector('.cs-bm-open b').textContent), ['Paper Glide', 'Bolt Bounce'])
    assert.match(card('Paper Glide').querySelector('.cs-bm-open').textContent, /^Paper Glide.+Running$/)
    assert.match(card('Bolt Bounce').querySelector('.cs-bm-open').textContent, /^Bolt Bounce.+1 of 2 finished$/)
    assert.equal(card('Paper Glide').querySelector('input[type="checkbox"]').disabled, true)
    assert.equal(card('Bolt Bounce').querySelector('input[type="checkbox"]').disabled, false)
    for (const node of cards()) {
      const box = node.querySelector('input[type="checkbox"]')
      assert.ok(box.getAttribute('aria-label').startsWith('Choose '))
      assert.ok(box.closest('button, .cs-bm-strip') === null, 'the tick box is in neither the button nor the strip')
      assert.ok(node.querySelector('.cs-bm-open button') === null, 'no button inside the open button')
      assert.equal(node.querySelector('.cs-bm-strip').getAttribute('aria-hidden'), 'true')
      assert.ok([...node.querySelectorAll('.cs-bm-strip button')].every(button => button.disabled))
    }
  })

  await act(async () => { card('Bolt Bounce').querySelector('.cs-bm-open').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the batch is open with its cover', () => Boolean(document.querySelector('.cs-bm-batch .cs-cart img')))
  check('the open batch shows the cover its card read, asking for none again', () => {
    assert.equal(covers.length, 3)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
