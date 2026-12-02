// The Emulator page plays only the game the user picked on the Games page, remembered across visits; with none
// picked it plays the demo cartridge. A game a chat builds never loads there by itself.
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, dom, emit, scenario, page, mount, click, tab, currentTab, settle, check, answered } = helpers
  const { games, now2, studio } = await gamesStudio(helpers)
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/x/index.html', romSha256: 'sha', title: 'x' })
  // The page's own player query (the tab beside the chat asks with 'side' in the same place).
  const playing = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey[2] !== 'side').at(-1)?.queryKey[2]
  const library = (list, unavailable = []) => { scenario.games = answered({ ok: true, games: list, unavailable, device: { hardwareEnabled: true, skipped: false } }) }
  const rebuilt = (list, id, builtAt) => list.map(game => (game.id === id ? { ...game, rom: { ...game.rom, sha256: `sha-${builtAt}`, builtAt } } : game))

  await tab('Emulator')
  check('with nothing picked, the page plays the demo cartridge, not the newest game in the library', () => {
    assert.equal(playing(), 'demo')
  })
  library(rebuilt(games, 'ccc333ccc333', now2 + 60))
  await studio.rerender()
  check('a chat building a game does not load it here', () => { assert.equal(playing(), 'demo') })

  await tab('Games')
  await click('Play')
  check('Play on the Games page loads that game here and remembers it', () => {
    assert.equal(currentTab(), 'Emulator')
    assert.equal(playing(), 'aaa111aaa111')
    assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
  })
  library(rebuilt(games, 'ccc333ccc333', now2 + 120))
  await studio.rerender()
  check('another game rebuilt in its chat leaves the picked game playing', () => { assert.equal(playing(), 'aaa111aaa111') })

  // A chat presents another game: it opens beside the chat; bringing the player back plays the picked game here.
  const presented = { ok: true, studio: { gameId: 'ccc333ccc333', playerUrl: 'http://127.0.0.1:4567/tok/ccc333ccc333/index.html', title: 'Old Orbit', note: null, presentedAt: 7 } }
  await act(async () => { emit({ type: 'tool.complete', session_id: 'rt-orbit', payload: { tool_id: 't-present', name: 'chromatic_present_game', args: {}, result: presented } }) })
  await settle()
  const side = await mount({ render: scenario.workspaces.at(-1).options.render })
  await studio.rerender()
  await click('Bring it here', studio.node)
  check('Bring it here after a chat presented another game plays the picked game on the page', () => {
    assert.equal(playing(), 'aaa111aaa111')
    assert.ok(studio.node.querySelector('.cs-rp-stage iframe'), 'the page runs the player again')
  })
  await side.close()
  await studio.close()

  const again = await mount(page)
  await tab('Emulator')
  check('the pick is remembered when the page is opened again', () => { assert.equal(playing(), 'aaa111aaa111') })
  await again.close()

  scenario.games = { isError: true, isFetching: false, error: new Error('gateway timed out') }
  const before = scenario.queries.length
  const failing = await mount(page)
  await tab('Emulator')
  check('while the library cannot be read, the remembered game is waited for: the demo does not flash first', () => {
    const asked = scenario.queries.slice(before).filter(query => query.key === 'player' && query.queryKey[2] !== 'side')
    assert.ok(asked.length > 0, 'the page set up its player')
    assert.ok(asked.every(query => query.queryKey[2] !== 'demo'), 'the demo was never asked for')
    assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111', 'and the pick is kept')
  })
  library(games)
  await failing.rerender()
  check('once the library answers, the remembered game plays', () => { assert.equal(playing(), 'aaa111aaa111') })
  await failing.close()

  scenario.gameBuildStatus = answered({ ok: false, code: 'NO_GAME' })
  scenario.games = { ...answered({ ok: true, games: [], unavailable: [] }), isFetching: true }
  const seeding = await mount(page)
  await tab('Emulator')
  check('an early NO_GAME keeps the pick while the shelf seeds broker games', () => {
    assert.equal(playing(), null)
    assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
  })
  library(games)
  await seeding.rerender()
  check('a game seeded by the shelf plays even while the earlier NO_GAME is cached', () => {
    assert.equal(playing(), 'aaa111aaa111')
    assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
  })
  await seeding.close()

  const captureTimers = new Map()
  const schedule = helpers.ctx.setTimeout
  helpers.ctx.setTimeout = (fn, ms) => {
    if (ms === 2_500) return () => {} // keep a snap in flight until its frame answers
    if (ms !== 3_000 && ms !== 5_000) return schedule(fn, ms)
    captureTimers.set(fn, ms)
    return () => captureTimers.delete(fn)
  }
  const fireCapture = async () => {
    const [run] = captureTimers.keys()
    assert.ok(run, 'there is a thumbnail capture scheduled')
    captureTimers.delete(run)
    await act(async () => run())
  }
  let hidden = false
  Object.defineProperty(dom.window.document, 'hidden', { configurable: true, get: () => hidden })
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const setHidden = async value => {
    hidden = value
    await act(async () => dom.window.document.dispatchEvent(new dom.window.Event('visibilitychange')))
  }
  const png = 'data:image/png;base64,AAAA'
  globalThis.Image = class {
    set src(value) { queueMicrotask(() => value ? this.onload() : this.onerror()) }
  }
  dom.window.HTMLCanvasElement.prototype.getContext = () => ({ drawImage() {}, getImageData: () => ({ data: [0, 0, 0, 255, 1, 0, 0, 255] }) })
  dom.window.HTMLCanvasElement.prototype.toDataURL = () => png
  const message = (frame, data) => act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data }))
  })
  const loaded = frame => act(async () => frame.dispatchEvent(new dom.window.Event('load')))
  const ready = (frame, paused = false) => message(frame, { cs: 'state', ready: true, paused })
  const watchSnaps = frame => {
    const snaps = []
    frame.contentWindow.postMessage = command => { if (command.type === 'snap') snaps.push(command.id) }
    return snaps
  }
  const thumbs = []
  scenario.byMethod['plugin.hermretro.game_thumb'] = params => { thumbs.push(params); return { ok: true } }
  scenario.games = { isPending: true }
  scenario.gameBuildStatus = answered({ ok: true, game: { id: games[0].id, title: games[0].title } })
  const capturing = await mount(page)
  await tab('Emulator')
  const currentFrame = () => capturing.node.querySelector('.cs-rp-stage iframe')
  const frame = currentFrame()
  const snaps = watchSnaps(frame)
  await loaded(frame)
  await ready(frame)
  check('an early player load waits for a shelf thumbnail decision', () => assert.equal(captureTimers.size, 0))
  library([{ ...games[0], thumb: null }])
  scenario.games.isFetching = true
  await capturing.rerender()
  check('a visible playing frame waits for the shelf even when the cached thumbnail is missing', () => assert.equal(captureTimers.size, 0))
  library([{ ...games[0], thumb: 'saved-thumbnail' }])
  await capturing.rerender()
  check('a remembered game with saved artwork queues no capture', () => assert.equal(captureTimers.size, 0))
  await tab('Games')
  await message(frame, { cs: 'listening' })
  await loaded(frame)
  await ready(frame)
  library([{ ...games[0], thumb: null }])
  await capturing.rerender()
  check('the hidden loaded frame queues nothing even when its thumbnail is missing', () => assert.equal(captureTimers.size, 0))
  await tab('Emulator')
  check('the same loaded frame captures when visible and playing', () => {
    assert.ok(currentFrame() === frame, 'showing the Emulator keeps its loaded iframe')
    assert.deepEqual([...captureTimers.values()], [3_000])
  })
  library([{ ...games[0], thumb: 'saved-while-queued' }])
  await capturing.rerender()
  check('a thumbnail saved while capture is queued cancels the job', () => assert.equal(captureTimers.size, 0))
  library([{ ...games[0], thumb: null }])
  scenario.gameBuildStatus = { isError: true, error: new Error('Game is being changed') }
  await capturing.rerender()
  check('a failed initial selected-game read does not use cached shelf artwork', () => {
    assert.ok(currentFrame() === frame, 'the active iframe stays mounted')
    assert.equal(captureTimers.size, 0)
  })
  const targeted = { ok: true, game: { id: games[0].id, title: games[0].title, imageVersion: null } }
  scenario.gameBuildStatus = answered(targeted)
  await capturing.rerender()
  check('a selected game with confirmed missing artwork queues a capture', () => {
    assert.deepEqual([...captureTimers.values()], [3_000])
  })
  scenario.gameBuildStatus = { ...answered(targeted), isError: true, error: new Error('Game is being changed') }
  await capturing.rerender()
  check('a failed selected-game refresh cancels capture but keeps the player', () => {
    assert.ok(currentFrame() === frame, 'the active iframe survives the failed refresh')
    assert.equal(captureTimers.size, 0)
  })
  scenario.gameBuildStatus = answered(targeted)
  await capturing.rerender()
  check('a successful selected-game refresh restores capture eligibility', () => {
    assert.deepEqual([...captureTimers.values()], [3_000])
  })
  scenario.gameBuildStatus = answered({ ok: true, game: { id: games[0].id, title: games[0].title } })
  library([{ ...games[0], thumb: null }])
  await capturing.rerender()
  await fireCapture()
  await setHidden(true)
  await message(frame, { cs: 'snap', id: snaps.at(-1), url: png })
  check('hiding the studio document ignores a pending thumbnail reply', () => {
    assert.equal(captureTimers.size, 0)
    assert.deepEqual(thumbs, [])
  })
  await setHidden(false)
  check('the rejected hidden reply did not spend a capture attempt', () => assert.deepEqual([...captureTimers.values()], [3_000]))
  await fireCapture()
  await message(frame, { cs: 'snap', id: snaps.at(-1), url: '' })
  check('a visible attempt that sees a blank frame queues a retry', () => assert.deepEqual([...captureTimers.values()], [5_000]))
  await ready(frame, true)
  await tab('Games')
  await tab('Emulator')
  check('leaving and returning to a manually paused frame leaves the retry suspended', () => assert.equal(captureTimers.size, 0))
  await ready(frame)
  check('manual resume restores the retry', () => assert.deepEqual([...captureTimers.values()], [5_000]))
  await fireCapture()
  const beforeRestart = snaps.at(-1)
  await message(frame, { cs: 'listening' })
  await loaded(frame)
  await message(frame, { cs: 'snap', id: beforeRestart, url: png })
  check('an in-frame Restart drops the old reply and waits for the new document to play', () => {
    assert.ok(currentFrame() === frame, 'the active iframe stays mounted')
    assert.equal(captureTimers.size, 0)
    assert.deepEqual(thumbs, [])
  })
  await ready(frame)
  check('the restarted document gets its own initial capture delay', () => assert.deepEqual([...captureTimers.values()], [3_000]))
  await fireCapture()
  const olderWindow = frame.contentWindow
  const olderSnap = snaps.at(-1)
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/new/index.html', romSha256: 'new-sha' })
  await capturing.rerender()
  const replacement = currentFrame()
  const replacementSnaps = watchSnaps(replacement)
  await act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: olderWindow, data: { cs: 'snap', id: olderSnap, url: png } })))
  await loaded(replacement)
  check('a replacement frame drops the old reply and waits for readiness', () => {
    assert.ok(replacement !== frame, 'the player uses a replacement iframe')
    assert.equal(captureTimers.size, 0)
    assert.deepEqual(thumbs, [])
  })
  await ready(replacement)
  check('the replacement has its own initial capture delay', () => assert.deepEqual([...captureTimers.values()], [3_000]))
  await fireCapture()
  await message(replacement, { cs: 'snap', id: replacementSnaps.at(-1), url: png })
  check('the still-visible replacement saves the title screen for the selected game', () => assert.deepEqual(thumbs, [{ id: games[0].id, png }]))
  await capturing.close()
  helpers.ctx.setTimeout = schedule
  delete globalThis.Image
  delete globalThis.getComputedStyle
  scenario.gameBuildStatus = answered({ ok: false, code: 'NO_GAME' })

  scenario.storage.emulatorGame = 'fff999fff999' // a game since removed from the library
  library(games, ['fff999fff999'])
  const later = await mount(page)
  await tab('Emulator')
  check('a successful shelf refresh that omits an unavailable project keeps the remembered pick', () => {
    assert.equal(playing(), null)
    assert.equal(scenario.storage.emulatorGame, 'fff999fff999')
  })
  library(games)
  await later.rerender()
  check('a remembered game no longer in the library falls back to the demo cartridge and is forgotten', () => {
    assert.equal(playing(), 'demo')
    assert.equal(scenario.storage.emulatorGame, null, 'a new game later made in its folder is not played without Play')
  })
  await later.close()
})
