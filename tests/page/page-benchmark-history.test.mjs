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
  const ended = batch('2026-12-04_10-00-00', 'finished', 'Bolt Bounce', [
    { state: 'finished', result, game: { title: 'Bolt', made: true, playable: true } },
    { state: 'failed', result: { ...result, state: 'failed' }, game: nothing },
    { state: 'failed', result: { ...result, state: 'failed' }, game: nothing }
  ])
  const running = batch('2026-12-05_10-00-00', 'running', 'Paper Glide', [
    { state: 'finished', result, game: nothing },
    { state: 'running', result: null, game: nothing },
    { state: 'waiting', result: null, game: nothing }
  ])
  const backend = { batches: [ended], listed: 0 }
  const covers = []
  const watched = new Map()
  const observers = []

  globalThis.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback
      this.nodes = new Set()
      observers.push(this)
    }
    observe(node) {
      this.nodes.add(node)
      watched.set(node, this.callback)
    }
    unobserve(node) {
      this.nodes.delete(node)
      watched.delete(node)
    }
    disconnect() {
      this.nodes.forEach(node => watched.delete(node))
      this.nodes.clear()
    }
  }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [pairs[0]], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => {
    backend.listed += 1
    return { ok: true, batches: backend.batches }
  }
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_cover')] = params => {
    covers.push(`${params.batch} ${params.run}`)
    return { ok: true, cover: params.batch === ended.id && params.run !== '03-x' ? 'data:image/png;base64,AAAA' : null }
  }

  const cards = () => [...document.querySelectorAll('.cs-bm-history li')]
  const card = name => cards().find(node => node.querySelector('.cs-bm-open b').textContent === name)
  const show = async (node, isIntersecting) => { await act(async () => { watched.get(node)([{ target: node, isIntersecting }]) }) }
  const see = node => show(node, true)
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
    assert.equal(card('Bolt Bounce').querySelectorAll('.cs-cart').length, 3)
  })

  await see(card('Bolt Bounce'))
  await until('its covers are shown', () => Boolean(card('Bolt Bounce').querySelector('.cs-cart img')))
  check('a card on screen shows each ended run\'s cover, and a ghost for a run without one', () => {
    assert.deepEqual(covers, [`${ended.id} 01-x`, `${ended.id} 02-x`, `${ended.id} 03-x`])
    assert.deepEqual([...card('Bolt Bounce').querySelectorAll('.cs-cart')].map(node => node.classList.contains('ghost')), [false, false, true])
  })

  backend.batches = [running, ended]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: running.id, place: 2, state: 'running' } }) })
  await until('the running batch is listed', () => cards().length === 2)
  await see(card('Paper Glide'))
  await settle()
  check('a running batch asks only for its ended runs\' covers, and the ones read are kept', () => {
    assert.deepEqual(covers.slice(3), [`${running.id} 01-x`])
    assert.deepEqual([...card('Paper Glide').querySelectorAll('.cs-cart')].map(node => node.classList.contains('ghost')), [true, true, true])
  })
  check('the cards are watched by one observer', () => {
    const watchers = cards().map(node => observers.find(observer => observer.nodes.has(node)))
    assert.ok(watchers[0] && watchers[0] === watchers[1])
  })
  check('a card is newest first, with its title, date and state, and a tick box of its own', () => {
    assert.deepEqual(cards().map(node => node.querySelector('.cs-bm-open b').textContent), ['Paper Glide', 'Bolt Bounce'])
    assert.match(card('Paper Glide').querySelector('.cs-bm-open').textContent, /^Paper Glide.+Running$/)
    assert.match(card('Bolt Bounce').querySelector('.cs-bm-open').textContent, /^Bolt Bounce.+1 of 3 finished$/)
    assert.equal(card('Bolt Bounce').querySelector('.cs-bm-state').getAttribute('data-state'), 'incomplete')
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

  await show(card('Paper Glide'), false)
  const listed = backend.listed
  backend.batches = [batch(running.id, 'running', 'Paper Glide', [running.runs[0], { state: 'finished', result, game: nothing }, { state: 'running', result: null, game: nothing }]), ended]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: running.id, place: 3, state: 'running' } }) })
  await until('the batches were read again', () => backend.listed > listed)
  await settle()
  check('a run that ends while its card is off screen asks for no cover', () => {
    assert.equal(covers.length, 4)
  })
  await see(card('Paper Glide'))
  await until('the cover is asked for', () => covers.length === 5)
  check('back on screen its card asks for that run\'s cover', () => {
    assert.equal(covers[4], `${running.id} 02-x`)
  })

  await act(async () => { card('Bolt Bounce').querySelector('.cs-bm-open').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the batch is open with its cover', () => Boolean(document.querySelector('.cs-bm-batch .cs-cart img')))
  check('the open batch shows the cover its card read, asking for none again, and none for a run that made no game', () => {
    const carts = [...document.querySelectorAll('.cs-bm-batch .cs-cart')]
    assert.equal(covers.length, 5)
    assert.deepEqual(carts.map(node => Boolean(node.querySelector('img'))), [true, false, false])
    assert.match(carts[1].textContent, /No game/)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
