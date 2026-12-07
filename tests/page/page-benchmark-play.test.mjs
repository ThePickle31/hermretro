// Play on the Benchmark page: offered only for a run whose game can be played, its frame is the URL `benchmark_play`
// answers (never the library's player, and asked by Play alone), a frame that does not start in time or loads a page
// that is not the player says so and Play asks again, a run
// without a game shows why, and going back leaves the batch as it was.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' }
  ]
  const result = { state: 'finished', seconds: 60, error: null, calls: 2, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 1 }
  const ended = {
    id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' },
    runs: [
      { game: { title: 'Bolt', made: true, playable: true } },
      // Its chat is still held: the game was made and cannot be played yet.
      { game: { title: 'Bolt Two', made: true, playable: false } }
    ].map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], state: 'finished', started: 1796378400, result, ...run }))
  }
  const asked = []
  let answer = () => ({ ok: true, url: `http://127.0.0.1:4567/guest${asked.length}/rom-abc/index.html`, romSha256: 'abc', title: 'Bolt' })

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [pairs[0]], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [ended] })
  scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch: ended })
  scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
  scenario.byMethod[rpc('benchmark_play')] = params => {
    asked.push(params)
    return answer()
  }
  scenario.byMethod[rpc('player')] = () => assert.fail('the library was asked for a benchmark game')
  const view = () => document.querySelector('.cs-bm-batch')
  const play = () => document.querySelector('.cs-bm-play')
  const frame = () => play()?.querySelector('.cs-rp-stage iframe')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const plays = scope => [...scope.querySelectorAll('button')].filter(node => node.textContent === 'Play')

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-history button')))
  await click('Bolt Bounce', document.querySelector('.cs-bm-history'))
  await until('the batch is open', () => Boolean(view()))
  check('Play is offered only under a run whose game can be played', () => {
    assert.deepEqual([...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)')].map(row => plays(row).length), [1, 0])
  })

  const clock = holdTimers()
  await click('Play', view())
  await until('the game is in its frame', () => Boolean(frame()))
  check('the frame is the URL the benchmark answered, under the game\'s title', () => {
    assert.deepEqual(asked, [{ store: 'store-1', batch: ended.id, run: '01-x' }])
    assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/guest1/rom-abc/index.html')
    assert.equal(frame().getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
    assert.equal(play().querySelector('h2').textContent, 'Bolt')
    assert.ok(!view(), 'the batch gives its place to the player')
  })

  await clock.fire()
  await until('the wait for the game ran out', () => !frame())
  check('a frame that never reports its game says so, with Play to ask again', () => {
    assert.equal(play().querySelector('[role="alert"] .cs-eyebrow').textContent, 'The game did not start')
    assert.equal(plays(play()).length, 1)
  })
  await click('Play', play())
  await until('asked again, a new frame', () => Boolean(frame()))
  check('Play asks for the game again', () => {
    assert.equal(asked.length, 2)
    assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/guest2/rom-abc/index.html')
  })
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window) // the bridge reads the app's colours for the frame
  await act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { data: { cs: 'state', paused: false, muted: false }, source: frame().contentWindow }))
  })
  await clock.fire()
  await settle()
  check('a frame that reported its game stays', () => { assert.ok(frame()) })
  const running = frame()
  await act(async () => { await scenario.queryClient.invalidateQueries() })
  await settle()
  check('reading the page\'s queries again asks for no new URL: the game is not restarted', () => {
    assert.equal(asked.length, 2)
    assert.ok(frame() === running)
  })
  // The player's own Restart loads the URL again in the same frame: here one the gateway no longer serves, so the
  // page that loads is not the player and says nothing.
  const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { data, source: frame().contentWindow }))
  const boots = () => { post({ cs: 'listening' }); post({ cs: 'state', paused: false, muted: false }) }
  // A page replaced before it finished loading spoke and never loaded: it speaks for no later page.
  await act(async () => { boots(); boots(); frame().dispatchEvent(new dom.window.Event('load')) })
  await clock.fire()
  check('a load of the player\'s own page keeps the frame', () => { assert.ok(frame() === running) })
  // The load event and the page's word that it is the player come in either order.
  await act(async () => { frame().dispatchEvent(new dom.window.Event('load')) })
  await act(async () => { boots() })
  await clock.fire()
  check('a page heard from after its load event keeps the frame too', () => { assert.ok(frame() === running) })
  await act(async () => { frame().dispatchEvent(new dom.window.Event('load')) })
  check('a page that has not spoken yet is given time', () => { assert.ok(frame() === running) })
  await clock.fire()
  await until('the dead page gave way', () => !frame())
  check('a load that is not the player says the game did not start, with Play', () => {
    assert.equal(play().querySelector('[role="alert"] .cs-eyebrow').textContent, 'The game did not start')
  })

  await click('‹ Bolt Bounce', play())
  await until('back at the batch', () => Boolean(view()) && !play())

  answer = () => ({ ok: false, code: 'NO_GAME', error: 'This run has no game to play.' })
  await click('Play', view())
  await until('the refusal is shown', () => /no game/.test(play()?.querySelector('.cs-rp-msg')?.textContent ?? ''))
  check('a run whose game is gone says why, with no frame and nothing that opens a chat', () => {
    assert.match(play().querySelector('.cs-rp-msg').textContent, /This run has no game to play\./)
    assert.ok(!frame())
    assert.ok(![...play().querySelectorAll('button')].some(node => /chat/i.test(node.textContent)))
  })
  await click('‹ Bolt Bounce', play())
  await until('back at the batch again', () => Boolean(view()))

  // From one run's own view, Play leads back to that run.
  await act(async () => { view().querySelector('.cs-cart[aria-label="Claude Opus 5.5"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the run is open', () => Boolean(document.querySelector('.cs-bm-one')))
  answer = () => ({ ok: true, url: 'http://127.0.0.1:4567/guest9/rom-abc/index.html', romSha256: 'abc', title: 'Bolt' })
  await click('Play', document.querySelector('.cs-bm-one'))
  await until('the game is in its frame, from the run', () => Boolean(frame()))
  await click('‹ Claude Opus 5.5', play())
  await until('back at the run', () => Boolean(document.querySelector('.cs-bm-one')) && !play())
  check('going back from a game opened in a run leads to that run', () => { assert.ok(!view()) })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
