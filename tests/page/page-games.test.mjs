// The Games shelf fed by the games RPC (the shared starting state is games-fixture.mjs).
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, ctx, dom, scenario, text, heading, click, tab, currentTab, settle, button, key, typeInto, check, answered, complete, notLoaded } = helpers
  const { games, studio } = await gamesStudio(helpers)
  await tab('Games')
  // A game's card by its title (games-fixture.mjs: the fixture's orders differ, so never by position).
  const cards = () => [...dom.window.document.querySelectorAll('.cs-gcard')]
  const cardFor = title => cards().find(card => card.textContent.includes(title)) ?? assert.fail(`no card for ${title}`)
  check('Games shows each game as the real cartridge with its title screen, state and meta, plus a blank cartridge last', () => {
    assert.equal(cards().length, 5, 'four games and the blank cartridge')
    const comet = cardFor('Comet Drift'), robo = cardFor('Robo Run')
    assert.equal(comet.querySelector('.cs-cart .slot img').getAttribute('src'), 'data:image/png;base64,AAAA')
    assert.match(comet.textContent, /Ready/); assert.doesNotMatch(comet.textContent, /GB Studio/)
    assert.match(comet.querySelector('.cs-gline').getAttribute('title'), /256 KB/)
    assert.match(comet.querySelector('.cs-split .main').textContent, /^Play$/)
    assert.match(robo.textContent, /Build failed/); assert.match(robo.querySelector('.cs-split .main').textContent, /Fix in chat/)
    assert.match(robo.textContent, /212 tiles/)
    assert.equal(comet.querySelectorAll('.cs-split > button, .cs-split > span > button').length, 2, 'one split control per card')
    assert.ok(!dom.window.document.querySelector('.cs-dev'), 'no hardware strip above a full shelf')
    assert.match(cardFor('Ace Arena').textContent, /never built/)
    assert.ok(!comet.querySelector('.cs-gline').textContent.includes('Layout'), 'a game in the layout has no tag')
    const layoutTag = [...cardFor('Old Orbit').querySelectorAll('.cs-gst')].find(tag => tag.textContent === 'Layout')
    assert.ok(layoutTag?.classList.contains('warn'), 'a warning shows the Layout tag')
    assert.equal(layoutTag.getAttribute('title'), 'notes.txt is not part of the game layout; it stays local.', 'the tag says what is wrong')
    const sameId = [...cardFor('Old Orbit').querySelectorAll('.cs-gst')].find(tag => tag.textContent === 'Same id')
    assert.equal(sameId?.getAttribute('title'), '/home/u/ChromaticGames/OldOrbitCopy', 'a shared id names the other folder')
    assert.ok(![...comet.querySelectorAll('.cs-gst')].some(tag => tag.textContent === 'Same id'), 'a game with its own id has no tag')
    assert.match(cards().at(-1).textContent, /Blank cartridge/)
    assert.doesNotMatch(text(), /in your studio|Games showcase/)
  })
  const opensNewGame = async (label, scope, name) => {
    scenario.storage.buildSelected = games[0].id
    scenario.calls.length = 0; scenario.inserted.length = 0
    await click(label, scope)
    check(`${name} opens Build's New Game form without starting a chat`, () => {
      assert.equal(currentTab(), 'Build')
      assert.equal(scenario.storage.buildSelected, 'new')
      const form = dom.window.document.querySelector('.cs-b-new')
      assert.ok(form?.querySelector('textarea[aria-label="Your game idea"]'), 'the new idea box is shown')
      assert.deepEqual([...form.querySelectorAll('[role="radio"] b')].map(mode => mode.textContent), ['Build it', 'Plan first'])
      assert.ok(!scenario.calls.flat().some(value => ['newChat', 'session.create', 'session.load', 'prompt.submit'].includes(value)))
      assert.equal(scenario.inserted.length, 0)
    })
    await tab('Games')
  }
  await opensNewGame('New game', dom.window.document.querySelector('.cs-page-head'), 'The shelf header')
  await opensNewGame('New game', dom.window.document.querySelector('.cs-shelf'), 'The blank cartridge')
  {
    const initialStatus = scenario.status
    const initialGames = scenario.games
    const pending = { storedId: 'stored-from-shelf', name: 'Shelf game', exists: true }
    const idea = 'A frog runs a post office'
    scenario.byMethod['session.create'] = { session_id: 'runtime-from-shelf', stored_session_id: pending.storedId }
    scenario.byMethod['plugin.hermretro.build'] = () => {
      scenario.games = answered({ ...initialGames.data, pending: [pending] })
      return { ok: true }
    }
    scenario.byMethod['prompt.submit'] = { ok: true }
    scenario.byMethod['session.resume'] = { running: true, open_requests: [] }
    await click('New game', dom.window.document.querySelector('.cs-shelf'))
    await typeInto(dom.window.document.querySelector('.cs-b-new textarea'), idea)
    await act(async () => { dom.window.document.querySelector('.cs-b-new .cs-b-send').click() })
    await settle()
    check('a game started from the shelf is selected as its pending conversation', () => {
      assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
      assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
    })
    scenario.status = notLoaded
    await studio.rerender()
    check('losing the backend unmounts the current Build conversation, without leaving Build', () => {
      assert.equal(currentTab(), 'Build')
      assert.ok(dom.window.document.querySelector('.cs-b-user') === null, 'the transcript has no user message')
    })
    scenario.status = initialStatus
    await studio.rerender()
    check('the pending conversation returns after reconnect rather than replaying New Game', () => {
      assert.equal(currentTab(), 'Build')
      assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
      assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
    })
    const store = ctx.storage.set
    scenario.storage.buildSelected = games[0].id
    ctx.storage.set = (key, value) => {
      if (key === 'buildSelected') throw new Error('storage is read-only')
      store(key, value)
    }
    try {
      await tab('Build') // Re-selecting the active tab is not a new visit.
      scenario.status = notLoaded
      await studio.rerender()
      scenario.status = initialStatus
      await studio.rerender()
      check('reconnect keeps the current conversation even when storage still names a different game', () => {
        assert.equal(scenario.storage.buildSelected, games[0].id)
        assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
      })
    } finally {
      ctx.storage.set = store
    }
    await act(async () => { helpers.emit({ type: 'message.complete', session_id: 'runtime-from-shelf', payload: { text: 'Done.' } }) })
    scenario.byMethod['session.resume'] = { running: false, open_requests: [] }
    scenario.status = notLoaded
    await studio.rerender()
    scenario.games = initialGames // reconnect shows the cached library from before this game started
    scenario.status = initialStatus
    await studio.rerender()
    check('an idle pending conversation stays open when reconnect first shows a stale library', () => {
      assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
      assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
    })
    scenario.games = answered({ ...initialGames.data, pending: [pending] })
    await studio.rerender()
    check('the fresh library keeps the same pending conversation open', () => {
      assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
      assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
    })
    scenario.games = initialGames
    for (const method of ['session.create', 'plugin.hermretro.build', 'prompt.submit', 'session.resume']) delete scenario.byMethod[method]
    await tab('Games')
  }
  {
    const store = ctx.storage.set
    let attempted = false
    ctx.storage.set = (key, value) => {
      if (key === 'buildSelected') {
        attempted = true
        throw new Error('storage is read-only')
      }
      store(key, value)
    }
    try {
      scenario.storage.buildSelected = games[0].id
      await click('New game', dom.window.document.querySelector('.cs-shelf'))
      check('the blank cartridge still opens New Game when the previous selection cannot be overwritten', () => {
        assert.ok(attempted, 'the attempt to persist was made')
        assert.equal(scenario.storage.buildSelected, games[0].id)
        assert.equal(currentTab(), 'Build')
        assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
      })
    } finally {
      ctx.storage.set = store
    }
    await tab('Games')
  }
  scenario.revealed = null
  await click('Open games folder')
  check('the shelf shows the games folder and opens it', () => {
    assert.match(dom.window.document.querySelector('.cs-gfolder').textContent, /\/home\/u\/\.hermes\/hermretro\/games/)
    assert.equal(scenario.revealed, '/home/u/.hermes/hermretro/games')
  })
  const openGameMenu = async card => {
    await act(async () => { card.querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    return card.querySelector('.cs-gmenu')
  }
  const cometCard = () => cardFor('Comet Drift')
  check('the split arrow is closed until pressed', () => { assert.ok(!cometCard().querySelector('.cs-gmenu')) })
  {
    const menu = await openGameMenu(cometCard())
    check('without hardware tools Install is locked in the menu and the header chip offers to set up the Chromatic', () => {
      const install = [...menu.querySelectorAll('button')].find(node => /Install on Chromatic/.test(node.textContent))
      assert.ok(install.disabled); assert.match(install.textContent, /Needs your Chromatic/)
      assert.match(menu.textContent, /Open its chat/); assert.match(menu.textContent, /Show in folder/)
      assert.match(text(), /Emulator only · Set up my Chromatic/)
    })
    await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape' })) })
    check('Escape closes the game menu', () => { assert.ok(!cometCard().querySelector('.cs-gmenu')) })
  }
  {
    // A menu item's effect is checked here, in the host page's scenario: scenario.clipboard and scenario.notices
    // record what it copied and said (.agents/skills/hermretro-dev-page/references/adding.md, "A contribution to a slot").
    const reveal = ctx.os.revealPath
    ctx.os.revealPath = async () => false
    scenario.clipboard.length = 0; scenario.notices.length = 0
    await click('Show in folder', await openGameMenu(cometCard()))
    await settle()
    ctx.os.revealPath = reveal
    check('Show in folder on a remote Hermes copies the folder path and says so', () => {
      assert.deepEqual(scenario.clipboard, ['/home/u/ChromaticGames/CometDrift'])
      assert.ok(scenario.notices.some(notice => /Its folder path is copied/.test(notice.message)))
    })
  }
  scenario.calls.length = 0; scenario.inserted.length = 0
  await click('Fix in chat')
  await settle()
  const composer = () => dom.window.document.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''
  check("Fix in chat opens the game on Build with the build error in its message box, not sent", () => {
    assert.equal(currentTab(), 'Build'); assert.equal(dom.window.document.querySelector('.cs-b-sw h2')?.textContent, 'Robo Run')
    assert.match(composer(), /212 tiles/)
    assert.ok(!scenario.calls.some(call => /send|submit|openSession|newChat|insert/i.test(call[0])))
  })
  await tab('Games')
  scenario.status = answered({ ...complete, hardware_enabled: true })
  await studio.rerender()
  scenario.calls.length = 0; scenario.inserted.length = 0
  const asked = []
  let discoveryTimeout = null
  scenario.byMethod['plugin.hermretro.device_install'] = params => {
    asked.push(params)
    if (params.action === 'devices') {
      discoveryTimeout = scenario.timeoutByMethod['plugin.hermretro.device_install']
      return { ok: true, session: 'session-1', devices: [{ choice: '1', player: 1, location: '1-2.3' }], diagnostics: [{ code: 'CHROMATIC_PLAYER_AMBIGUOUS', message: 'Player 2 is used by more than one Chromatic.' }] }
    }
    if (params.action === 'confirm') {
      return { ok: true, confirm: 'confirm-1', title: 'Comet Drift', version: '0.1.0', device: { player: 1, location: '1-2.3' }, sizeBytes: 262144,
        sha256: 'ab'.repeat(32), lastFlashed: { gameVersion: '0.0.9', romSha256: 'cd'.repeat(32), device: { player: 1 } } }
    }
    if (params.action === 'flash') return { ok: true, record: { requestId: 'hermretro-page-9', phase: 'admitted', game: games[0].id, title: 'Comet Drift' } }
    return { ok: true, session: null, records: {} }
  }
  await click('Install on Chromatic', await openGameMenu(cometCard()))
  await settle()
  const flashDialog = () => dom.window.document.querySelector('[role="dialog"] .cs-flash')
  check('Install on Chromatic asks in its own dialog, with no chat; the one device found is chosen by itself, the scan\'s diagnostics still shown', () => {
    assert.equal(currentTab(), 'Games')
    assert.deepEqual(asked.map(params => params.action), ['devices', 'confirm'])
    assert.equal(asked[0].game, games.find(game => game.title === 'Comet Drift').id)
    assert.ok(!('romPath' in asked[0]), 'the page never names the ROM')
    assert.equal(discoveryTimeout, 120000, 'the scan is given past the default request budget')
    assert.deepEqual(asked[1], { action: 'confirm', session: 'session-1', choice: '1' })
    const shown = flashDialog()?.textContent ?? ''
    for (const fact of ['Comet Drift', '0.1.0', 'Player 1 · 1-2.3', '256 KB', 'ab'.repeat(32), 'Last flashed from this computer: 0.0.9 (Player 1)', 'This erases the game data on the cartridge, saves included.', 'Player 2 is used by more than one Chromatic.']) {
      assert.ok(shown.includes(fact), `the dialog names ${fact}`)
    }
    assert.ok(!scenario.calls.some(call => /openSession|newChat|insert/.test(call[0])), 'no chat and no agent turn')
  })
  await click('Install', flashDialog())
  await settle()
  check('Install sends that one confirmation, and the dialog closes', () => {
    assert.deepEqual(asked.find(params => params.action === 'flash'), { action: 'flash', session: 'session-1', confirm: 'confirm-1' })
    assert.ok(!flashDialog())
  })
  const comet = games.find(game => game.title === 'Comet Drift')
  scenario.deviceInstall = answered({ ok: true, session: null, records: { x: { requestId: 'hermretro-page-9', game: comet.id, title: 'Comet Drift', phase: 'settled', outcome: 'failed', error: 'device.program_failed' } } })
  await studio.rerender()
  await settle()
  check('a flash this page started that it first sees ended is told once, and its card says how it ended', () => {
    assert.equal(scenario.notices.filter(notice => /Install failed: device\.program_failed/.test(notice.message)).length, 1)
    assert.match(cometCard().textContent, /Install failed/)
  })
  await studio.rerender()
  check('and only once', () => { assert.equal(scenario.notices.filter(notice => /Install failed/.test(notice.message)).length, 1) })
  scenario.games = { isError: true, isFetching: false, error: Object.assign(new Error('unknown method'), { code: -32601 }) }
  await studio.rerender()
  check('a backend without the games RPC is reported honestly', () => { assert.match(text(), /cannot list your games yet/) })
  await opensNewGame('New game', dom.window.document, 'The library error action')
  scenario.games = answered({ games: [], device: { hardwareEnabled: true, skipped: false } })
  await studio.rerender()
  check('the empty library drops the example prompt shortcut', () => { assert.equal(heading(), 'No games yet'); assert.doesNotMatch(text(), /Remix Wrecklight/) })
  await opensNewGame('Create a new game', dom.window.document, 'The empty library action')
  await studio.close()
})
