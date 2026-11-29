// Run alone: node tests/page/page-games-sections.test.mjs [path to a node_modules folder]
// The Games page's two sections (My games, Downloaded), no chat for a game without its source, Delete and its
// dialog, and Install on Chromatic followed on the card: its write, its end, an unknown outcome and Check, through a
// reload too.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const game = (id, title, fields = {}) => ({
  id, title, displayTitle: title, projectRoot: `/home/u/games/${title}`, kind: 'gbstudio', state: 'ready',
  rom: { sha256: `${id}-rom`, size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null,
  session: null, card: null, version: '0.1.0', job: null, install: null, section: 'mine', source: true, flash: { ok: true },
  deviceOp: null, ...fields
})
const INSTALL = { source: 'https://github.com/someone/game', ref: 'main', commit: 'c'.repeat(40), edited: false, repair: false, previous: null,
  update: { available: false, version: '0.1.0', remoteVersion: null } }
const MINE = game('aaa111aaa111', 'Mine', { session: { storedId: 'st-mine', thisProfile: true, exists: true } })
const REMIX = game('bbb222bbb222', 'Remix')
const ALONE = game('ccc333ccc333', 'Alone', { section: 'downloaded', source: false, install: { ...INSTALL, mode: 'game' } })
const BOTH = game('ddd444ddd444', 'Both', { section: 'downloaded', install: { ...INSTALL, mode: 'game+source' } })
const flashing = (fields = {}) => ({ requestId: 'hermretro-page-1', game: ALONE.id, title: 'Alone', phase: 'admitted', outcome: null, stage: 'write', ...fields })

await runScenario(async ({ act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  scenario.status = answered({ ...complete, hardware_enabled: true })
  const library = games => answered({ ok: true, games, unavailable: [], pending: [], device: { hardwareEnabled: true, skipped: false } })
  scenario.games = library([MINE, REMIX, ALONE, BOTH])
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.gameUpdates = answered({ ok: true, checking: false })
  const shelf = await mount(page)
  await settle()
  const doc = dom.window.document
  const section = label => doc.querySelector(`section[aria-label="${label}"]`)
  const titles = label => [...section(label).querySelectorAll('.cs-gcard h3')].map(node => node.textContent)
  const cardOf = title => [...doc.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === title)
  const menu = async title => {
    await act(async () => { cardOf(title).querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    return cardOf(title).querySelector('.cs-gmenu')
  }
  const rows = async title => [...(await menu(title)).querySelectorAll('button')].map(node => node.querySelector('span')?.textContent)
  const closeMenu = async () => { await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) }) }

  check('My games holds the games of the user\'s own, a remix too, then the blank cartridge; Downloaded the downloaded ones', () => {
    assert.equal(section('My games').querySelector('h3').textContent, 'My games')
    assert.deepEqual(titles('My games'), ['Mine', 'Remix', 'Blank cartridge'])
    assert.equal(section('Downloaded').querySelector('h3').textContent, 'Downloaded')
    assert.deepEqual(titles('Downloaded'), ['Alone', 'Both'])
  })

  const alone = await rows('Alone')
  await closeMenu()
  const both = await rows('Both')
  await closeMenu()
  check('a game without its source has no chat on its card: no Open its chat, no cover art', () => {
    assert.ok(!alone.includes('Open its chat'), alone.join(', '))
    assert.ok(!alone.includes('Make cover art'))
    assert.ok(alone.includes('Install on Chromatic') && alone.includes('Delete'))
    assert.ok(both.includes('Open its chat') && both.includes('Make cover art'))
  })

  scenario.games = library([MINE, REMIX, { ...ALONE, state: 'unbuilt', rom: null, webExport: false }, BOTH])
  await shelf.rerender()
  check('with no ROM, a game without its source offers no Build in chat', () => {
    const main = cardOf('Alone').querySelector('.cs-split .main')
    assert.equal(main.textContent, 'Play')
    assert.ok(main.disabled)
  })

  // Delete.
  const plans = {
    [ALONE.id]: { ok: true, choices: [{ part: 'everything', ok: true }], trash: { ok: true }, chats: [], kept: [], busy: false, revision: 'rev-alone' },
    [BOTH.id]: { ok: true, choices: [{ part: 'game', ok: true }, { part: 'source', ok: false, code: 'NO_CHECKED_ROM' }, { part: 'everything', ok: true }],
      trash: { ok: true }, chats: [], kept: [], busy: false, revision: 'rev-both' }
  }
  const deletes = []
  scenario.byMethod['plugin.hermretro.game_delete'] = params => {
    if (params.action === 'plan') return plans[params.id]
    deletes.push(params)
    return { ok: true, job: { id: params.requestId, kind: 'delete', game: params.id, title: 'Both', state: 'running', step: 'checking' } }
  }
  const dialog = () => doc.querySelector('[role="dialog"] .cs-delete')
  const dialogButtons = () => [...dialog().querySelectorAll('button')].map(node => [node.textContent, node.disabled])
  await click('Delete', await menu('Both'))
  await settle()
  check('Delete asks Delete <title>? with the game\'s choices, one that cannot run disabled with its reason, and Cancel', () => {
    assert.equal(dialog().querySelector('h2').textContent, 'Delete Both?')
    assert.deepEqual(dialogButtons(), [['Game', false], ['SourceIts checked ROM is gone', true], ['Both', false], ['Cancel', false]])
  })
  await click('Game', dialog())
  await settle()
  check('a choice starts the delete as a job with the plan\'s revision, and the dialog closes', () => {
    assert.equal(deletes.length, 1)
    assert.deepEqual({ ...deletes[0], requestId: undefined }, { action: 'delete', id: BOTH.id, part: 'game', revision: 'rev-both', requestId: undefined })
    assert.ok(typeof deletes[0].requestId === 'string' && deletes[0].requestId.length > 8, 'its own request id')
    assert.ok(!dialog())
    assert.match(cardOf('Both').textContent, /Deleting…/)
  })
  await click('Delete', await menu('Alone'))
  await settle()
  check('a game with one choice says Delete', () => { assert.deepEqual(dialogButtons(), [['Delete', false], ['Cancel', false]]) })
  await click('Cancel', dialog())
  plans[ALONE.id] = { ...plans[ALONE.id], trash: { ok: false, code: 'NO_TRASH', error: 'none' } }
  await click('Delete', await menu('Alone'))
  await settle()
  check('with no usable trash every choice is disabled', () => { assert.deepEqual(dialogButtons(), [['DeleteNo trash for this folder', true], ['Cancel', false]]) })
  await click('Cancel', dialog())
  plans[ALONE.id] = { ...plans[ALONE.id], trash: { ok: true }, hermes: { ok: false, code: 'HERMES_TOO_OLD', error: 'Update Hermes to delete a game that has chats.' } }
  await click('Delete', await menu('Alone'))
  await settle()
  check('a Hermes too old to read its chats says to update it, not Busy', () => { assert.deepEqual(dialogButtons(), [['DeleteUpdate Hermes to delete a game with chats', true], ['Cancel', false]]) })
  await click('Cancel', dialog())
  await act(async () => { emit({ type: 'plugin.hermretro.job', payload: { id: deletes[0].requestId, kind: 'delete', game: BOTH.id, title: 'Both', state: 'failed', error: { ok: false, code: 'CHATS_LEFT', error: '1 of its chats could not be deleted. Delete them from the sidebar.', part: 'source', trashed: ['/p'], deleted: [], left: ['c'] } } }) })
  check('a delete that failed is told once, with its sentence', () => {
    assert.ok(scenario.notices.some(notice => notice.kind === 'error' && /could not be deleted/.test(notice.message)))
  })

  // Install on Chromatic, followed on the card.
  scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: flashing() }, BOTH])
  scenario.deviceInstall = answered({ ok: true, session: { game: ALONE.id, state: 'flashing' }, records: { x: flashing() } })
  await shelf.rerender()
  const deviceQuery = () => scenario.queries.filter(query => query.key === 'deviceInstall').at(-1)
  check('a write shows on its card and keeps the card busy; the page reads its status every second', () => {
    assert.match(cardOf('Alone').textContent, /Installing on Chromatic… \(write\)/)
    assert.ok([...doc.querySelectorAll('[aria-live="polite"]')].some(node => /Alone: Installing on Chromatic/.test(node.textContent)), 'announced')
    assert.ok(cardOf('Alone').querySelector('.cs-split .caret').disabled)
    assert.equal(deviceQuery().enabled, true)
    assert.equal(deviceQuery().refetchInterval({ state: { data: scenario.deviceInstall.data } }), 1000)
  })
  const settled = flashing({ phase: 'settled', outcome: 'succeeded', stage: null })
  scenario.deviceInstall = answered({ ok: true, session: null, records: { x: settled } })
  scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: settled }, BOTH])
  await shelf.rerender()
  await settle()
  check('its end is told once, and its card says so', () => {
    assert.equal(scenario.notices.filter(notice => /Installed on Chromatic: Alone/.test(notice.message)).length, 1)
    assert.doesNotMatch(cardOf('Alone').textContent, /Installing/)
    assert.match(cardOf('Alone').textContent, /Installed on Chromatic/)
  })
  await shelf.rerender()
  check('and only once', () => { assert.equal(scenario.notices.filter(notice => /Installed on Chromatic/.test(notice.message)).length, 1) })

  const unknown = flashing({ phase: 'settled', outcome: 'unknown', stage: null, requestId: 'hermretro-page-2' })
  scenario.deviceInstall = answered({ ok: true, session: null, records: { x: unknown } })
  scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: unknown }, BOTH])
  await shelf.rerender()
  const checks = []
  scenario.byMethod['plugin.hermretro.device_install'] = params => {
    checks.push(params)
    return { ok: true, record: { ...unknown, outcome: 'failed', error: 'device.program_failed' } }
  }
  const unknownRows = await rows('Alone')
  check('an unknown outcome says so and offers Check; every other action stays', () => {
    assert.match(cardOf('Alone').textContent, /Install outcome unknown/)
    assert.ok(unknownRows.includes('Check') && unknownRows.includes('Install on Chromatic') && unknownRows.includes('Delete'))
  })
  await click('Check', cardOf('Alone').querySelector('.cs-gmenu'))
  await settle()
  check('Check asks the backend again and tells what it found', () => {
    assert.deepEqual(checks, [{ action: 'check', game: ALONE.id }])
    assert.ok(scenario.notices.some(notice => /Install failed: device.program_failed/.test(notice.message)))
  })
  await shelf.close()

  // A reload during a write, or a delete: the shelf's records show them again.
  scenario.deviceInstall = undefined
  scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: flashing() }, { ...BOTH, job: { id: 'job-9', kind: 'delete', game: BOTH.id, title: 'Both', state: 'running', step: 'deleting' } }])
  const again = await mount(page)
  await settle()
  check('after a reload the write and the delete show again, and the write is followed', () => {
    assert.match(cardOf('Alone').textContent, /Installing on Chromatic/)
    assert.match(cardOf('Both').textContent, /Deleting…/)
    assert.equal(deviceQuery().enabled, true)
  })
  await again.close()

  scenario.games = library([])
  const empty = await mount(page)
  await settle()
  check('an empty library still shows the Downloaded heading', () => {
    assert.equal(section('Downloaded')?.querySelector('h3').textContent, 'Downloaded')
  })
  await empty.close()
})
