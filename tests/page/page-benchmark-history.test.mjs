import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle, tab } = helpers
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
    runs: runs.map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index % pairs.length], started: 1796378400, ...run }))
  })
  const ended = batch('2026-12-04_10-00-00', 'finished', 'Bolt Bounce', [
    { state: 'finished', result, game: { title: 'Bolt', made: true, playable: true } },
    { state: 'failed', result: { ...result, state: 'failed' }, game: nothing },
    { state: 'not_run', result: null, game: nothing }
  ])
  const running = batch('2026-12-05_10-00-00', 'running', 'Paper Glide', [
    { state: 'finished', result, game: nothing },
    { state: 'running', result: null, game: nothing },
    { state: 'waiting', result: null, game: nothing }
  ])
  const wide = batch('2026-12-06_10-00-00', 'finished', 'Seven Up', Array.from({ length: 7 }, () => ({ state: 'not_run', result: null, game: nothing })))
  const backend = { batches: [ended], listed: 0 }
  const resized = []
  let width = 1060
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

  globalThis.ResizeObserver = class {
    constructor(callback) { resized.push(callback) }
    observe() {}
    disconnect() {}
  }
  Object.defineProperty(dom.window.HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => width })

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
    return { ok: true, cover: params.batch === ended.id ? 'data:image/png;base64,AAAA' : null }
  }

  const shelf = () => document.querySelector('.cs-bm-shelf')
  const stacks = () => [...document.querySelectorAll('.cs-bm-shelf .cs-bm-stack')]
  const rows = () => [...document.querySelectorAll('.cs-bm-rows li')]
  const titled = (nodes, name) => nodes.find(node => node.querySelector('.cs-bm-open b').textContent === name)
  const stack = name => titled(stacks(), name)
  const row = name => titled(rows(), name)
  const titles = nodes => nodes.map(node => node.querySelector('.cs-bm-open b').textContent)
  const ghosts = node => [...node.querySelectorAll('.cs-cart')].map(cart => cart.classList.contains('ghost'))
  const tile = () => shelf().querySelector('.cs-bm-all-open')
  const boxes = () => [...document.querySelectorAll('.cs-bm-rows input[type="checkbox"]')]
  const show = async (node, isIntersecting) => { await act(async () => { watched.get(node)([{ target: node, isIntersecting }]) }) }
  const see = node => show(node, true)
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batch stands on the floor', () => stacks().length === 1)
  check('a stack off screen asks for no cover', () => {
    assert.deepEqual(covers, [])
    assert.equal(stack('Bolt Bounce').querySelectorAll('.cs-cart').length, 3)
  })
  check('the level keeps its ground flat under the shelf', () => assert.ok(shelf().hasAttribute('data-at-flat')))

  await see(stack('Bolt Bounce'))
  await until('its covers are shown', () => stack('Bolt Bounce').querySelectorAll('.cs-cart img').length === 2)
  check('a stack on screen shows each ended run\'s cover, and a ghost for a run that never started, asking for none', () => {
    assert.deepEqual(covers, [`${ended.id} 01-x`, `${ended.id} 02-x`])
    assert.deepEqual(ghosts(stack('Bolt Bounce')), [false, false, true])
  })

  backend.batches = [running, ended]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: running.id, place: 2, state: 'running' } }) })
  await until('the running batch stands there too', () => stacks().length === 2)
  await see(stack('Paper Glide'))
  await settle()
  check('a running batch asks only for its ended runs\' covers, and the ones read are kept', () => {
    assert.deepEqual(covers.slice(2), [`${running.id} 01-x`])
    assert.deepEqual(ghosts(stack('Paper Glide')), [true, true, true])
  })
  check('the stacks are watched by one observer', () => {
    const watchers = stacks().map(node => observers.find(observer => observer.nodes.has(node)))
    assert.ok(watchers[0] && watchers[0] === watchers[1])
  })
  check('the stacks are newest first, each with its title and state and named with its date, then a tile counting every batch', () => {
    assert.deepEqual(titles(stacks()), ['Paper Glide', 'Bolt Bounce'])
    assert.equal(stack('Paper Glide').querySelector('.cs-bm-open').textContent, 'Paper GlideRunning')
    assert.equal(stack('Bolt Bounce').querySelector('.cs-bm-open').textContent, 'Bolt Bounce1 of 3 finished')
    assert.match(stack('Bolt Bounce').querySelector('.cs-bm-open').getAttribute('aria-label'), /^Bolt Bounce, \S.*, 1 of 3 finished$/)
    assert.match(stack('Paper Glide').querySelector('.cs-bm-open').getAttribute('aria-label'), /, Running$/)
    assert.equal(stack('Bolt Bounce').querySelector('.cs-bm-state').getAttribute('data-state'), 'incomplete')
    assert.ok(shelf().lastElementChild === tile(), 'the tile is last')
    assert.equal(tile().textContent, '2All batches')
    assert.equal(tile().getAttribute('aria-label'), 'All batches (2)')
    assert.ok(!shelf().querySelector('input'), 'nothing is ticked on the floor')
    for (const node of stacks()) {
      assert.ok(node.querySelector('.cs-bm-open button') === null, 'no button inside the open button')
      assert.equal(node.querySelector('.cs-bm-strip').getAttribute('aria-hidden'), 'true')
      assert.ok([...node.querySelectorAll('.cs-bm-strip button')].every(button => button.disabled))
    }
  })

  await show(stack('Paper Glide'), false)
  const listed = backend.listed
  backend.batches = [batch(running.id, 'running', 'Paper Glide', [running.runs[0], { state: 'finished', result, game: nothing }, { state: 'running', result: null, game: nothing }]), ended]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: running.id, place: 3, state: 'running' } }) })
  await until('the batches were read again', () => backend.listed > listed)
  await settle()
  check('a run that ends while its stack is off screen asks for no cover', () => {
    assert.equal(covers.length, 3)
  })
  await see(stack('Paper Glide'))
  await until('the cover is asked for', () => covers.length === 4)
  check('back on screen its stack asks for that run\'s cover', () => {
    assert.equal(covers[3], `${running.id} 02-x`)
  })

  await act(async () => { stack('Bolt Bounce').querySelector('.cs-bm-open').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the batch is open with its cover', () => Boolean(document.querySelector('.cs-bm-batch .cs-cart img')))
  check('the open batch shows the cover its stack read, asking for none again, and none for a run that made no game', () => {
    const carts = [...document.querySelectorAll('.cs-bm-board .cs-cart')]
    assert.equal(covers.length, 4)
    assert.deepEqual(carts.map(node => Boolean(node.querySelector('img'))), [true, false, false])
    assert.match(carts[1].textContent, /No game/)
  })

  await click('‹ Benchmark', document.querySelector('.cs-bm-batch'))
  await until('the setup is back', () => Boolean(shelf()))
  await click('All batches', shelf())
  await until('every batch is listed', () => rows().length === 2)
  check('All batches takes the setup\'s place: a row per batch, newest first, with its title, date and state', () => {
    assert.ok(!document.querySelector('.cs-bm-box') && !shelf())
    assert.deepEqual(titles(rows()), ['Paper Glide', 'Bolt Bounce'])
    assert.match(row('Paper Glide').querySelector('.cs-bm-open').textContent, /^Paper Glide\S/)
    assert.equal(row('Paper Glide').querySelector('.cs-bm-state').textContent, 'Running')
    assert.equal(row('Bolt Bounce').querySelector('.cs-bm-state').textContent, '1 of 3 finished')
    for (const node of rows()) {
      assert.ok(node.querySelector('.cs-bm-open button') === null, 'no button inside the open button')
      assert.equal(node.querySelector('.cs-bm-strip').getAttribute('aria-hidden'), 'true')
      assert.ok([...node.querySelectorAll('.cs-bm-strip button')].every(button => button.disabled))
    }
  })
  check('nothing is ticked until Select', () => {
    assert.equal(boxes().length, 0)
    assert.deepEqual([...document.querySelectorAll('.cs-bm-all-batches .cs-bm-top button')].map(node => node.textContent), ['‹ Benchmark', 'Select'])
  })
  await see(row('Bolt Bounce'))
  await until('its covers are shown', () => row('Bolt Bounce').querySelectorAll('.cs-cart img').length === 2)
  check('a row shows the covers the floor read, asking for none again', () => assert.equal(covers.length, 4))

  await click('Select')
  check('Select gives each row a tick box of its own, off for a batch that runs, with Delete, Compare and Done', () => {
    assert.deepEqual(boxes().map(box => box.disabled), [true, false])
    assert.deepEqual([...document.querySelectorAll('.cs-bm-all-batches .cs-bm-top button')].map(node => node.textContent), ['‹ Benchmark', 'Delete', 'Compare', 'Done'])
    for (const box of boxes()) {
      assert.ok(box.getAttribute('aria-label').startsWith('Choose '))
      assert.ok(box.closest('button, .cs-bm-strip') === null, 'the tick box is in neither the button nor the strip')
    }
  })
  await act(async () => { boxes()[1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('a ticked batch is counted', () => assert.ok([...document.querySelectorAll('.cs-bm-top button')].some(node => node.textContent === 'Delete 1')))
  await click('Done')
  await click('Select')
  check('Done puts the tick boxes away and forgets what was ticked', () => {
    assert.deepEqual(boxes().map(box => box.checked), [false, false])
  })
  await click('Done')
  await act(async () => { row('Bolt Bounce').querySelector('.cs-bm-open').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the batch is open', () => Boolean(document.querySelector('.cs-bm-batch')))
  await click('‹ All batches', document.querySelector('.cs-bm-batch'))
  await until('the list is back', () => rows().length === 2)
  check('a batch opened from the list goes back to the list', () => assert.ok(!shelf()))
  await click('‹ Benchmark', document.querySelector('.cs-bm-all-batches'))
  await until('the setup is back again', () => Boolean(shelf()) && Boolean(document.querySelector('.cs-bm-box')))

  backend.batches = [wide, ...backend.batches]
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
  await until('the wide batch stands there', () => stacks().length === 3)
  check('a stack holds five cartridges at most', () => {
    assert.equal(stack('Seven Up').querySelectorAll('.cs-cart').length, 5)
    assert.equal(stack('Seven Up').querySelector('.cs-bm-state').textContent, '0 of 7 finished')
  })
  width = 460
  await act(async () => { resized.forEach(callback => callback([])) })
  check('a narrow page stands only the newest on the floor, and the tile still counts every batch', () => {
    assert.deepEqual(titles(stacks()), ['Seven Up'])
    assert.equal(tile().textContent, '3All batches')
  })
  width = 200
  await act(async () => { resized.forEach(callback => callback([])) })
  check('with room for one thing, that is All batches', () => {
    assert.equal(stacks().length, 0)
    assert.ok(tile())
  })
  await click('All batches', shelf())
  await until('every batch is listed', () => rows().length === 3)
  check('a row shows every cartridge of its batch', () => assert.equal(row('Seven Up').querySelectorAll('.cs-cart').length, 7))

  delete globalThis.ResizeObserver
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
