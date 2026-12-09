// The emulator beside the chat in Hermes's new layout: a tab of the tool panel, which takes the game only once its own
// box is on screen (Hermes shows the panel only beside a chat), and Open beside the chat goes back to the chat
// (starting state: games-fixture.mjs; Play on the shelf loads Comet Drift first).
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, check, click, complete, dom, emit, host, mount, scenario, settle, tab } = helpers
  const { games, studio } = await gamesStudio(helpers)
  const watchers = []
  globalThis.ResizeObserver = class {
    constructor(report) { this.report = report; watchers.push(this) }
    observe() {}
    disconnect() { watchers.splice(watchers.indexOf(this), 1) }
  }
  const measure = async width => {
    await act(async () => { watchers.forEach(watcher => watcher.report([{ contentRect: { width } }])) })
    await settle()
  }
  dom.window.document.documentElement.dataset.shell = 'portal'
  scenario.status = answered({ ...complete, hardware_enabled: true })
  scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games, device: { hardwareEnabled: true, skipped: false } })
  scenario.gameBuildStatus = queryKey => ({ ...answered({ ok: true, game: games.find(game => game.id === queryKey[3]), device: { hardwareEnabled: true } }), refetch: () => {} })
  scenario.byMethod['plugin.hermretro.presentations'] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
  host.paneVisibility = () => ({ get: () => true })
  await studio.rerender()
  await tab('Games')
  await click('Play')
  const pageFrame = () => studio.node.querySelector('.cs-rp-stage iframe')
  const away = () => /Playing beside the chat/.test(studio.node.textContent)
  check('the Emulator page plays the game', () => { assert.ok(pageFrame()); assert.ok(!away()) })

  const playing = pageFrame()
  await act(async () => {
    emit({ type: 'tool.complete', session_id: 'rt-other', payload: { tool_id: 't-1', name: 'chromatic_present_game', args: {},
      result: { ok: true, studio: { gameId: games[0].id, playerUrl: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', title: 'Comet Drift', note: null, presentedAt: 1 } } } })
  })
  await settle()
  check('a game presented from a chat opens its tab in the tool panel', () => {
    assert.equal(scenario.workspaces.length, 1)
    const { dock, surface, tabLead } = scenario.workspaces[0].options
    assert.equal(surface, 'tool-panel'); assert.equal(dock, undefined); assert.equal(tabLead().props.name, 'play')
  })
  const side = await mount({ render: scenario.workspaces[0].options.render })
  await settle()
  const sideFrame = () => side.node.querySelector('.cs-rp-stage iframe')
  check('the mounted tab, not measured yet, leaves the game on the page', () => {
    assert.ok(pageFrame() === playing, 'the same frame'); assert.ok(!away()); assert.ok(!sideFrame())
  })
  await measure(0)
  check('a tab Hermes does not display leaves the game on the page', () => {
    assert.ok(pageFrame() === playing, 'the same frame'); assert.ok(!away()); assert.ok(!sideFrame())
  })
  await measure(352)
  await studio.rerender()
  check('once its box is on screen the tab takes the game', () => { assert.ok(sideFrame()); assert.ok(away()); assert.ok(!pageFrame()) })

  await measure(0)
  await click('Bring it here')
  check('Bring it here moves the game back to the page', () => { assert.ok(pageFrame()); assert.ok(!sideFrame()) })
  Object.assign(host.state, { focusedStoredSessionId: { get: () => 'stored-comet' }, focusedSessionProfile: { get: () => 'default' } })
  const opened = []
  host.openSession = async (stored, options) => { opened.push([stored, options]) }
  await click('Open beside the chat')
  check('Open beside the chat goes back to the chat the user was in, and the game stays until the tab is on screen', () => {
    assert.deepEqual(opened, [['stored-comet', { profile: 'default' }]]); assert.ok(pageFrame())
  })
  host.state.focusedStoredSessionId = { get: () => null }
  await click('Open beside the chat')
  check('with no chat to go back to it opens a new one', () => {
    assert.deepEqual(scenario.navigations, ['/'])
  })
})
