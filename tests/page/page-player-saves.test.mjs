// A player whose game keeps a battery save is replaced or taken away only once its frame kept the save.
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, button, check, click, complete, dom, frameAnswersWait, mount, scenario, settle, tab } = helpers
  const { games, studio } = await gamesStudio(helpers)
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const comet = { ...games[0], web: { sha256: 'sha-one' } }
  const run = { place: 1, folder: '01-x', provider: 'claude-sub', model: 'claude-opus-5-5[1m]', state: 'finished', started: 1796378400, game: { title: 'Bolt', made: true, playable: true },
    result: { state: 'finished', seconds: 60, error: null, calls: 2, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 1 } }
  const batch = { id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, runs: [run] }
  scenario.status = answered({ ...complete, hardware_enabled: true, flags: ['benchmark'] })
  scenario.byMethod[rpc('games')] = () => ({ ok: true, games, device: { hardwareEnabled: true, skipped: false } })
  scenario.gameBuildStatus = answered({ ok: true, game: comet, device: { hardwareEnabled: true } })
  scenario.byMethod[rpc('presentations')] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
  scenario.byMethod['model.options'] = () => ({ model: run.model, provider: run.provider, providers: [] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [run], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
  scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
  scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
  scenario.byMethod[rpc('benchmark_play')] = () => ({ ok: true, url: 'http://127.0.0.1:4567/guest1/rom-abc/index.html', romSha256: 'abc', title: 'Bolt' })
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
  await studio.rerender()
  await tab('Games')
  await click('Play')

  const pageFrame = () => [...studio.node.querySelectorAll('.cs-rp-stage iframe')].find(frame => !frame.closest('.cs-bm-play')) ?? null
  const sent = new Map()
  const flushes = new Map()
  const says = (frame, data) => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data })) })
  const keepsSave = async frame => {
    sent.set(frame, [])
    flushes.set(frame, [])
    frame.contentWindow.postMessage = command => {
      sent.get(frame).push(command.type)
      if (command.type === 'flush') flushes.get(frame).push(command.id)
    }
    globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
    await says(frame, { cs: 'listening', saves: true })
    delete globalThis.getComputedStyle
    return frame
  }
  const kept = async (frame, value = true) => {
    await says(frame, { cs: 'flushed', id: flushes.get(frame).at(-1), kept: value })
    await settle()
  }
  const resumed = frame => sent.get(frame).filter(type => type === 'resume').length
  frameAnswersWait()
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  const first = await keepsSave(pageFrame())
  scenario.gameBuildStatus = answered({ ok: true, game: { ...comet, web: { sha256: 'sha-two' } }, device: { hardwareEnabled: true } })
  await studio.rerender()
  await click('Load the new build', studio.node)
  check('Load the new build keeps the running frame until its save is kept', () => {
    assert.ok(pageFrame() === first); assert.equal(flushes.get(first).length, 1)
  })
  await kept(first)
  check('then the new build loads in a new frame', () => { assert.ok(pageFrame()); assert.ok(pageFrame() !== first) })

  const second = await keepsSave(pageFrame())
  await tab('Benchmark')
  await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
  await click('Bolt Bounce', document.querySelector('.cs-bm-shelf'))
  await until('the batch is open', () => Boolean(document.querySelector('.cs-bm-batch')))
  const benchmarkFrame = () => document.querySelector('.cs-bm-play .cs-rp-stage iframe')
  await click('Play', document.querySelector('.cs-bm-batch'))
  await click('‹ Bolt Bounce')
  check('Back before the library player kept its save drops the claim, and that game runs on', () => {
    assert.ok(!document.querySelector('.cs-bm-play')); assert.equal(resumed(second), 1)
  })
  await kept(second)
  check('so its kept save hands the player to no closed view', () => assert.ok(pageFrame() === second))
  await click('Play', document.querySelector('.cs-bm-batch'))
  await kept(second, false)
  check('a failed save returns Play to the batch, the library game running on', () => {
    assert.ok(!document.querySelector('.cs-bm-play')); assert.ok(document.querySelector('.cs-bm-batch'))
    assert.ok(pageFrame() === second); assert.equal(resumed(second), 2)
  })
  await click('Play', document.querySelector('.cs-bm-batch'))
  check("Benchmark Play opens its player, which takes the game once the library player's save is kept", () => {
    assert.ok(document.querySelector('.cs-bm-play'), 'the play view stays open')
    assert.ok(pageFrame() === second); assert.ok(!benchmarkFrame()); assert.equal(flushes.get(second).length, 3)
  })
  await kept(second)
  await until('the benchmark game is in its frame', () => Boolean(benchmarkFrame()))
  check('then the library player is gone', () => assert.ok(!pageFrame()))
  await click('‹ Bolt Bounce')

  await tab('Emulator')
  await until('the Emulator page plays the game again', () => Boolean(pageFrame()))
  const third = await keepsSave(pageFrame())
  await click('Open beside the chat', studio.node)
  check('Open beside the chat opens the tab, and the game moves once its save is kept', () => {
    assert.equal(scenario.workspaces.length, 1); assert.ok(pageFrame() === third); assert.equal(flushes.get(third).length, 1)
  })
  await kept(third)
  const side = await mount({ render: scenario.workspaces[0].options.render })
  await settle()
  await studio.rerender()
  const sideFrame = () => side.node.querySelector('.cs-rp-stage iframe')
  check('then the tab plays it', () => { assert.ok(sideFrame()); assert.ok(!pageFrame()); assert.ok(button('Bring it here')) })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
