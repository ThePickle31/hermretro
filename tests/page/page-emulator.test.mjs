// The Emulator page fed by the games / player RPCs: the demo cartridge, the player's notices, Play from the shelf,
// keys, annotations and the rebuilt banner (starting state: games-fixture.mjs).
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { registerAliases } from './aliases.mjs'
import { runScenario } from './harness.mjs'

registerAliases()
const { EMULATOR_CSS } = await import('../../page/pages/emulator/emulator.css.js')

await runScenario(async helpers => {
  const { act, dom, plugin, scenario, page, text, click, nav, tab, currentTab, settle, button, key, check, answered, notLoaded, complete } = helpers
  const { games, studio } = await gamesStudio(helpers)
  scenario.status = answered({ ...complete, hardware_enabled: true })
  await studio.rerender()
  // The Emulator never shows an empty page: with nothing of the user's to play it loads the demo cartridge.
  scenario.games = answered({ games: [], demo: { id: 'demo', title: 'Hello Color', kind: 'gbdk', note: 'ModRetro example' }, device: { hardwareEnabled: true, skipped: false } })
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/demo/index.html', romSha256: 'sha-demo', title: 'Hello Color', demo: true })
  scenario.byMethod['plugin.hermretro.player'] = params => ({ url: `http://127.0.0.1:4567/tok/${params.id}/index.html` })
  await tab('Emulator')
  check('an empty library still shows the player: the demo cartridge in a sandboxed frame', () => {
    const demoFrame = dom.window.document.querySelector('.cs-rp-stage iframe')
    assert.ok(demoFrame, 'the player frame is shown')
    assert.equal(demoFrame.getAttribute('src'), 'http://127.0.0.1:4567/tok/demo/index.html')
    assert.equal(demoFrame.getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
  })
  await scenario.fns.player()
  check('the player RPC is asked for the demo id', () => { assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.player'], { id: 'demo' }) })
  check('the bar above the player holds only its controls: no profile line, and no Install for the demo', () => {
    assert.ok(!dom.window.document.querySelector('.cs-top-profile')); assert.ok(!button('Install')); assert.match(text(), /Ask Hermes/)
  })
  check('every bar button keeps an accessible name when a narrow pane hides its label (.cs-lbl)', () => {
    const bar = dom.window.document.querySelector('.cs-rp-bar')
    for (const name of ['Ask Hermes', 'Captures', 'Full screen']) {
      assert.ok(bar.querySelector(`button[aria-label="${name}"]`), `${name} has an aria-label`)
    }
    assert.ok([...bar.querySelectorAll('.cs-lbl')].some(node => node.textContent === 'Captures'))
  })
  scenario.player = notLoaded
  await tab('Games')
  await tab('Emulator')
  check('an old backend without the player RPC: a compact notice with the reason and Refresh, above an empty device area', () => {
    const note = dom.window.document.querySelector('.cs-rp-note')
    assert.ok(note, 'notice shown')
    assert.match(note.textContent, /This profile is running an older copy of the hermretro backend\. Reload the plugin \(Hermes Market › Plugins, switch it off and on\) and press Refresh\./)
    assert.ok([...note.querySelectorAll('button')].some(node => node.textContent.includes('Refresh')))
    const stage = dom.window.document.querySelector('.cs-rp-stage')
    assert.ok(note.compareDocumentPosition(stage) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING, 'the notice sits above the device area')
    assert.ok(stage.querySelector('.cs-rp-void')); assert.ok(!stage.querySelector('iframe'))
  })
  scenario.player = { isError: true, isFetching: false, error: new Error('gateway timed out') }
  await studio.rerender()
  check('any other player failure shows its real reason in the same notice', () => {
    assert.match(dom.window.document.querySelector('.cs-rp-note').textContent, /gateway timed out/)
  })
  delete scenario.byMethod['plugin.hermretro.player']
  scenario.player = { isPending: true }
  await tab('Games')
  scenario.games = answered({ games, gamesDir: '/home/u/.hermes/hermretro/games', device: { hardwareEnabled: true, skipped: false } })
  await studio.rerender()

  // Emulator: Play on the shelf opens ModRetro's player in a sandboxed frame.
  await tab('Games')
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
  await click('Play')
  const frame = () => dom.window.document.querySelector('.cs-rp-stage iframe')
  check('Play switches to the Emulator page and loads the player RPC url in a sandboxed frame', () => {
    assert.equal(currentTab(), 'Emulator')
    assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html')
    assert.equal(frame().getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
    assert.match(text(), /Ask Hermes/); assert.match(text(), /Captures/); assert.match(text(), /Keyboard/)
    assert.ok(!text().includes('Hermes rebuilt'))
    // A user game gets the bar's Install contribution; the demo cartridge above does not.
    assert.ok([...dom.window.document.querySelectorAll('.cs-rp-bar button')].some(node => node.textContent.includes('Install')))
  })
  const stage = () => dom.window.document.querySelector('.cs-rp-stage')
  const says = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })) })
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  check('the loading frame stays unseen behind the starting line', () => {
    assert.equal(stage().dataset.shown, undefined); assert.match(stage().textContent, /Starting the player for Comet Drift/)
  })
  const starting = frame()
  await says({ cs: 'listening' })
  check('a frame that only listens is not shown yet', () => assert.equal(stage().dataset.shown, undefined))
  await says({ cs: 'state', paused: false })
  check('the frame is shown once its player is drawn, without loading again', () => {
    assert.equal(stage().dataset.shown, 'true'); assert.doesNotMatch(stage().textContent, /Starting the player/); assert.ok(frame() === starting)
  })
  const unseen = helpers.holdTimers(8_000)
  await says({ cs: 'listening' })
  check('a new document in the same frame starts unseen again, hidden at once', () => {
    assert.equal(stage().dataset.shown, undefined)
    assert.doesNotMatch(EMULATOR_CSS.match(/\.cs-rp-stage > iframe \{[^}]*\}/)[0], /transition/)
    assert.match(EMULATOR_CSS.match(/\.cs-rp-stage\[data-shown\] > iframe \{[^}]*\}/)[0], /transition: opacity/)
  })
  await unseen.fire()
  check('a document that never reports is shown by itself in the end', () => assert.equal(stage().dataset.shown, 'true'))
  await says({ cs: 'state', paused: false })
  check('a late report leaves the shown frame as it is', () => { assert.equal(stage().dataset.shown, 'true'); assert.ok(frame() === starting) })
  delete globalThis.getComputedStyle
  const loadedFrame = frame()
  const unreadable = { ok: true, game: { ...games[0], web: null, rom: { sha256: 'native-sha' } } }
  scenario.gameBuildStatus = answered(unreadable)
  await studio.rerender()
  check('an unreadable web ROM never compares the native ROM with the playing web copy', () => {
    assert.ok(!text().includes('Hermes rebuilt'))
    assert.ok(frame() === loadedFrame, 'the player keeps its loaded iframe')
  })
  const unavailable = { ok: false, code: 'UNAVAILABLE', error: 'Could not read the web build.' }
  scenario.byMethod['plugin.hermretro.game_build_status'] = unavailable
  await assert.rejects(scenario.fns.gameBuildStatus(), /Could not read the web build/)
  scenario.gameBuildStatus = undefined
  const posted = []
  frame().contentWindow.postMessage = message => posted.push(message)
  await key('keydown', 'ArrowLeft', dom.window.document.body); await key('keyup', 'ArrowLeft', dom.window.document.body)
  await key('keydown', 'q', dom.window.document.body)
  check('game keys typed on the page reach the frame; other keys do not', () => {
    assert.deepEqual(posted.filter(message => message.type === 'key').map(message => [message.key, message.down]), [['ArrowLeft', true], ['ArrowLeft', false]])
  })
  const kept2 = frame()
  await tab('Games')
  check('leaving the Emulator keeps the frame loaded but hidden, and holds the game', () => {
    assert.ok(frame() === kept2, 'the player frame is retained'); assert.ok(dom.window.document.querySelector('.cs-rp-stage.off'))
    assert.deepEqual(posted.at(-1), { cs: 'cmd', type: 'hold' })
    assert.ok(nav().querySelector('.live'), 'the Emulator tab shows that a game is loaded')
    const status = scenario.queries.filter(query => query.key === 'gameBuildStatus').at(-1)
    assert.equal(status.enabled, true)
    assert.equal(status.refetchInterval, false)
  })
  await tab('Emulator')
  check('coming back releases it, without reloading the frame', () => {
    assert.ok(frame() === kept2, 'the player frame is retained'); assert.deepEqual(posted.at(-1), { cs: 'cmd', type: 'release' })
  })
  scenario.byMethod['plugin.hermretro.capture_image'] = params => ({ path: `/home/u/ChromaticGames/CometDrift/captures/${params.id}.png` })
  scenario.calls.length = 0; scenario.inserted.length = 0
  await act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data: {
      cs: 'annotate', target: { name: 'Sprite 1; tile 00', role: 'game-sprite', metadata: { oam: 1, tile: 0 } }, note: 'The jump is too low', image: 'data:image/png;base64,AAAA' } }))
  })
  await settle()
  const composer = () => dom.window.document.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''
  check("an annotation is saved through capture_image and opens the game on Build with the note and screenshot path, not sent", () => {
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.capture_image'], { id: 'aaa111aaa111', png: 'data:image/png;base64,AAAA' })
    assert.ok(!scenario.calls.some(call => ['openSession', 'newChat', 'insert'].includes(call[0])), 'no Hermes chat')
    assert.equal(currentTab(), 'Build')
    const value = composer()
    assert.match(value, /I marked Sprite 1; tile 00 \(sprite\)/); assert.match(value, /The jump is too low/)
    assert.match(value, /"oam":1/); assert.match(value, /Screenshot: \/home\/u\/ChromaticGames\/CometDrift\/captures\/aaa111aaa111\.png/)
  })
  const drafted = composer()
  scenario.byMethod['plugin.hermretro.capture_image'] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
  await tab('Emulator')
  scenario.notices.length = 0
  await act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data: { cs: 'annotate', target: { name: 'Background' }, note: 'too dark', image: 'data:image/png;base64,AAAA' } }))
  })
  await settle()
  check('without capture_image the note still reaches the chat and the missing screenshot is reported', () => {
    assert.ok(composer().startsWith(drafted), 'the unsent draft is still there after leaving Build')
    assert.match(composer().slice(drafted.length), /too dark/); assert.ok(!/Screenshot:/.test(composer().slice(drafted.length)))
    assert.ok(scenario.notices.some(notice => notice.kind === 'warning' && /cannot save screenshots yet/.test(notice.message)))
  })
  await act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: dom.window, data: { cs: 'annotate', target: { name: 'spoof' } } }))
  })
  await settle()
  check('messages that do not come from the player frame are ignored', () => { assert.doesNotMatch(composer(), /spoof/) })
  await tab('Emulator')
  const rebuilt = { ok: true, game: { id: games[0].id, title: games[0].title, imageVersion: null, web: { sha256: 'sha-two' } } }
  scenario.gameBuildStatus = answered(rebuilt)
  scenario.byMethod['plugin.hermretro.game_build_status'] = rebuilt
  await studio.rerender()
  check('a rebuild in chat (new ROM hash) shows the banner', () => { assert.match(text(), /Hermes rebuilt Comet Drift/); assert.match(text(), /Load the new build/) })
  const over = () => dom.window.document.querySelector('.cs-rp-stage:not(.off) > .cs-rp-over')
  check("the banner is in the layer that lies over the foot of the player's stage", () => assert.ok(over().querySelector('.cs-reload')))
  await click('Captures')
  check('the captures strip opens under the bar, outside the stage', () => {
    const strip = dom.window.document.querySelector('.cs-rp-caps')
    assert.equal(strip.previousElementSibling.className, 'cs-rp-bar'); assert.ok(strip.closest('.cs-rp-stage') === null, 'the strip is inside the stage')
  })
  await click('Captures')
  const status = await scenario.fns.gameBuildStatus()
  check('the Emulator polls only the selected game summary every 5 s', () => {
    assert.equal(scenario.queries.filter(query => query.key === 'games').at(-1).enabled, false)
    assert.equal(scenario.queries.filter(query => query.key === 'games').at(-1).refetchInterval, false)
    assert.equal(scenario.queries.filter(query => query.key === 'gameBuildStatus').at(-1).refetchInterval, 5_000)
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.game_build_status'], { id: games[0].id, summary: true })
    assert.deepEqual(status, rebuilt)
  })
  const currentPlayer = scenario.player
  scenario.player = answered({ ...currentPlayer.data, romSha256: 'sha-one', buildId: 'first-settings', builtAt: 100 })
  const directGame = { ...rebuilt.game, webExport: true, rom: { sha256: 'sha-one' } }
  scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', buildId: 'first-settings' } } })
  await studio.rerender()
  check('a direct frame with the current settings has no rebuild banner', () => { assert.ok(!button('Load the new build')) })
  const requestKey = () => scenario.queries.filter(query => query.key === 'player').at(-1).queryKey
  const directFrame = frame()
  const directRequest = requestKey()
  scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, webExport: false, web: null, state: 'failed' } })
  await studio.rerender()
  check('the running direct frame keeps its query and iframe while its ROM is intact', () => {
    assert.deepEqual(requestKey(), directRequest)
    assert.ok(frame() === directFrame, 'the direct player keeps its iframe')
  })
  scenario.gameBuildStatus = answered({
    ok: true,
    game: { ...directGame, rom: { sha256: 'new-rom' }, webExport: false, web: null }
  })
  await studio.rerender()
  check('the running direct frame stays loaded while a new ROM waits for its web export', () => {
    assert.deepEqual(requestKey(), directRequest)
    assert.ok(frame() === directFrame, 'the direct player keeps its iframe')
    assert.ok(!button('Load the new build'))
  })
  scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', buildId: 'new-settings' } } })
  await studio.rerender()
  check('changed player settings announce a new build with the same ROM', () => { assert.ok(button('Load the new build')) })
  scenario.gameBuildStatus = answered({ ok: true, game: { ...rebuilt.game, web: { sha256: 'old-export', builtAt: 50 } } })
  await studio.rerender()
  check('falling back to an older web export does not announce a rebuild', () => { assert.ok(!button('Load the new build')) })
  scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', builtAt: 150 } } })
  await studio.rerender()
  check('an export made later from the same bytes does not announce a rebuild', () => { assert.ok(!button('Load the new build')) })
  scenario.player = currentPlayer
  scenario.byMethod['plugin.hermretro.game_build_status'] = { ok: false, code: 'UNAVAILABLE', error: 'could not read the ROM' }
  const error = await scenario.fns.gameBuildStatus().catch(error => error)
  assert.match(error.message, /could not read the ROM/)
  const shelfRpc = 'plugin.hermretro.games'
  scenario.byMethod[shelfRpc] = { ok: true, games: [{ ...games[0], rom: { sha256: 'sha-legacy' } }] }
  scenario.games = answered(await scenario.fns.games())
  scenario.gameBuildStatus = { ...answered(rebuilt), isError: true, error }
  await studio.rerender()
  check('a failed status refresh hides the cached rebuild action and keeps the frame', () => {
    assert.ok(!button('Load the new build'))
    assert.ok(frame() === loadedFrame, 'the loaded iframe stays mounted')
  })
  scenario.byMethod['plugin.hermretro.game_build_status'] = () => { throw notLoaded.error }
  const unsupported = await scenario.fns.gameBuildStatus().catch(error => error)
  assert.equal(unsupported.code, -32601)
  scenario.gameBuildStatus = { isError: true, error: unsupported }
  await studio.rerender()
  check('an older backend without game status can announce a build from the current shelf', () => {
    assert.equal(scenario.queries.filter(query => query.key === 'games').at(-1).refetchInterval, 30_000)
    assert.ok(button('Load the new build'))
    assert.ok(frame() === loadedFrame, 'the loaded iframe stays mounted')
    assert.equal(scenario.storage.emulatorGame, games[0].id)
  })
  scenario.games = { ...scenario.games, isError: true, error: new Error('could not read the shelf') }
  await studio.rerender()
  check('an older backend does not announce a cached shelf build after a failed refresh', () => {
    assert.ok(!button('Load the new build'))
    assert.ok(frame() === loadedFrame, 'the loaded iframe stays mounted')
  })
  scenario.gameBuildStatus = answered(rebuilt)
  await studio.rerender()
  check('a successful status refresh restores the rebuild action', () => { assert.ok(button('Load the new build')) })
  await click('Later')
  check('Later hides the banner for that build', () => { assert.ok(!text().includes('Hermes rebuilt')) })
  scenario.player = { isError: true, isFetching: false, error: Object.assign(new Error('unknown method'), { code: -32601 }) }
  await studio.rerender()
  scenario.player = answered({ error: 'Comet Drift has no web export yet. Ask Hermes in its chat to build it.' })
  await studio.rerender()
  check("the player's own error is shown with a way to build it", () => { assert.match(text(), /has no web export yet/); assert.match(text(), /Build it in chat/) })
  await studio.close()
})
