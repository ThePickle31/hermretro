// A game without its source in the players, in Hermes's new layout (its tab is in the tool panel): the emulator tab beside the chat and the Emulator page show no Ask
// Hermes for it, nor for any game before its status is read (the demo keeps its own), its Install on Chromatic comes from game_build_status alone, its player is
// read again once its ROM is gone, and its tab closes once the game is gone from the library
// (starting state: games-fixture.mjs).
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, check, click, complete, dom, emit, host, mount, scenario, settle, tab } = helpers
  const { games, studio } = await gamesStudio(helpers)
  const alone = {
    id: 'eee555eee555', title: 'Alone', displayTitle: 'Alone', projectRoot: '/home/u/ChromaticGames/Alone', kind: 'gbstudio', state: 'ready',
    rom: { path: '/home/u/ChromaticGames/Alone/build/game.gbc', sha256: 'alone-rom', size: 131072, builtAt: 1 }, web: { sha256: 'alone-rom', builtAt: 1 },
    webExport: true, shell: true, thumb: null, chat: null, session: null, error: null, section: 'downloaded', source: false, flash: { ok: true }, version: '0.1.0'
  }
  let listed = [games[0], alone]
  scenario.status = answered({ ...complete, hardware_enabled: true })
  scenario.games = answered({ games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
  scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
  const known = { ok: true, game: alone, device: { hardwareEnabled: true } }
  let status // not read yet: the tab knows the game by its id and title alone
  scenario.gameBuildStatus = queryKey => ({ ...answered(queryKey[3] === alone.id ? status : { ok: true, game: games[0], device: { hardwareEnabled: true } }), refetch: () => {} })
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/eee555eee555/index.html', romSha256: 'alone-rom', title: 'Alone' })
  scenario.byMethod['plugin.hermretro.presentations'] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
  host.paneVisibility = () => ({ get: () => true })
  dom.window.document.documentElement.dataset.shell = 'portal'
  await studio.rerender()
  await act(async () => {
    emit({ type: 'tool.complete', session_id: 'rt-alone', payload: { tool_id: 't-alone', name: 'chromatic_present_game', args: {},
      result: { ok: true, studio: { gameId: alone.id, playerUrl: 'http://127.0.0.1:4567/tok/eee555eee555/index.html', title: 'Alone', note: null, presentedAt: 1 } } } })
  })
  await settle()
  check('presenting the game opens its tab in the tool panel, and the game stays where it plays until the tab is on screen', () => {
    assert.equal(scenario.workspaces.length, 1)
    const { dock, surface, tabLead } = scenario.workspaces[0].options
    assert.equal(surface, 'tool-panel'); assert.equal(dock, undefined); assert.equal(tabLead().props.name, 'play')
    assert.ok(!/Playing beside the chat/.test(studio.node.textContent), 'the Studio keeps its player')
  })
  const side = await mount({ render: scenario.workspaces[0].options.render })
  await settle()
  const sideButton = label => [...side.node.querySelectorAll('button')].find(node => node.textContent.includes(label))
  check('before its status is read, the tab offers no Ask Hermes, its player loaded or not', () => {
    assert.ok(side.node.querySelector('.cs-rp-stage iframe'), 'its player URL came first')
    assert.ok(!sideButton('Ask Hermes'), 'no chat while its source is unknown')
  })
  status = known
  await side.rerender()
  await settle()
  check('beside the chat a game without its source has no Ask Hermes, and its Install comes from game_build_status', () => {
    assert.ok(!sideButton('Ask Hermes'), 'no chat for it')
    assert.ok(sideButton('Install') && !sideButton('Install').disabled, 'Install, from the game_build_status answer')
  })
  const asked = []
  scenario.byMethod['plugin.hermretro.device_install'] = params => {
    asked.push(params)
    return params.action === 'devices' ? { ok: false, code: 'NO_DEVICE', error: 'No Chromatic was found.', diagnostics: [{ message: 'Check the cable.' }] } : { ok: true }
  }
  await click('Install', side.node)
  await settle()
  check('its Install opens the same dialog in the tab: no device found, with the scan\'s diagnostics', () => {
    assert.deepEqual(asked.map(params => [params.action, params.game]), [['devices', alone.id]])
    const dialog = side.node.querySelector('[role="dialog"] .cs-flash')
    assert.ok(dialog, 'the dialog is shown where Install was pressed')
    assert.match(dialog.textContent, /No Chromatic found/)
    assert.match(dialog.textContent, /Check the cable\./)
    assert.ok(!studio.node.querySelector('[role="dialog"] .cs-flash'), 'and only there')
  })
  await click('Cancel', side.node)

  const playerKeys = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey[2] === 'side').map(query => JSON.stringify(query.queryKey))
  const before = playerKeys().at(-1)
  status = { ok: true, game: { ...alone, state: 'unbuilt', rom: null, web: null, webExport: false }, device: { hardwareEnabled: true } }
  await side.rerender()
  check('once its ROM is gone its player is read again', () => { assert.notEqual(playerKeys().at(-1), before) })

  listed = [games[0]]
  status = { ok: false, code: 'NO_GAME', error: 'Unknown game.' }
  await side.rerender()
  await settle()
  check('a game gone from the library closes its tab', () => { assert.ok(scenario.workspaces[0].closed) })
  await side.close()

  // The Emulator page: no Ask Hermes for a game without its source; the demo keeps its own.
  listed = [games[0], alone]
  status = known
  scenario.games = answered({ games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
  await tab('Games')
  await studio.rerender()
  const play = [...studio.node.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes('Alone'))?.querySelector('.cs-split .main')
  await act(async () => { play.dispatchEvent(new helpers.dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  const pageButton = label => [...studio.node.querySelectorAll('.cs-rp-bar button')].find(node => node.textContent.includes(label))
  check('the Emulator page shows no Ask Hermes for it', () => { assert.ok(pageButton('Install'), 'its bar is shown'); assert.ok(!pageButton('Ask Hermes')) })
})
