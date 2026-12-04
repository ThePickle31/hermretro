// Run alone: node tests/page/page-games-install.test.mjs [path to a node_modules folder]
// The Games page's downloaded games: reading a link, the review card and its two installs, installing as a job the
// page follows (through a reload too), update detection, updating, the choice an edited game asks for, going back and
// Reinstall. Every new RPC goes to the hermretro profile only (callStudioOnly).
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SOURCE = { canonical: 'https://github.com/someone/space-game', url: 'https://github.com/someone/space-game', ref: 'main', subdir: null }
const COMMIT = 'a'.repeat(40)
const READ = {
  ok: true, source: SOURCE, commit: COMMIT, title: 'Space Game', id: 'ab'.repeat(16), version: '0.2.0', author: 'Someone',
  licence: 'MIT', mode: 'game+source', cover: 'data:image/png;base64,COVER', containsCode: true, plugins: ['plugins/fx.c'],
  modes: { game: { ok: true, problems: [], size: 131072 }, 'game+source': { ok: false, problems: [{ code: 'NO_SOURCE', path: 'project', message: "The game's project/ folder is missing." }], size: 140000 } },
  problems: [], warnings: [], alreadyInstalled: [], conflict: null
}
const installed = (extra = {}) => ({
  id: 'ddd444ddd444', title: 'Comet Drift', displayTitle: 'Comet Drift', source: true, projectRoot: '/home/u/games/Comet', kind: 'gbstudio', state: 'ready',
  rom: { sha256: 'r1', size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null, session: null, card: null,
  version: '0.0.1', job: null,
  install: { source: SOURCE.canonical, ref: 'main', commit: 'c'.repeat(40), mode: 'game', edited: false, repair: false, previous: null,
    update: { available: false, version: '0.0.1', remoteVersion: null }, ...extra }
})
const job = (fields = {}) => ({ id: 'job-1', kind: 'update', game: 'ddd444ddd444', title: 'Comet Drift', state: 'running', step: 'fetching', ...fields })

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) => {
  buildScenario()
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: [installed()], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.gameUpdates = answered({ ok: true, checking: false })
  const shelf = await mount(page)
  await settle()
  const doc = dom.window.document
  const section = () => doc.querySelector('section[aria-label="Downloaded"]')
  const field = () => section().querySelector('input[aria-label="Game link"]')
  const button = (label, scope = doc) => [...scope.querySelectorAll('button')].find(node => node.textContent === label)
  const comet = () => [...doc.querySelectorAll('.cs-shelf .cs-gcard')].find(node => /Comet Drift/.test(node.textContent))
  const menu = async () => {
    await act(async () => { comet().querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    return comet().querySelector('.cs-gmenu')
  }
  const tell = async payload => { await act(async () => { emit({ type: 'plugin.hermretro.job', payload }) }) }
  const sent = method => scenario.paramsByMethod[`plugin.hermretro.${method}`]

  check('the Downloaded heading holds the link field and Read, and the check starts when the page opens', () => {
    assert.equal(section().querySelector('h3').textContent, 'Downloaded')
    assert.equal(field().getAttribute('placeholder'), 'Game link')
    assert.ok(button('Read', section()).disabled, 'nothing to read yet')
    const updates = scenario.queries.find(query => query.key === 'gameUpdates')
    assert.equal(updates.refetchOnMount, 'always'); assert.equal(updates.refetchInterval, 3_600_000)
  })

  // Reading: only the reply to the latest press, for the link still in the field, is kept.
  const replies = []
  scenario.byMethod['plugin.hermretro.game_inspect'] = params => new Promise(resolve => replies.push({ params, resolve }))
  await typeInto(field(), 'someone/old-game')
  await click('Read', section())
  check('Read says it is reading', () => assert.ok(button('Reading…', section())?.disabled))
  await typeInto(field(), 'someone/space-game')
  await click('Read', section())
  await act(async () => { replies[1].resolve(READ) })
  await act(async () => { replies[0].resolve({ ...READ, title: 'Old Game' }) })
  await settle()
  const review = () => section().querySelector('.cs-dl-review')
  check('the review card shows what the latest Read found, and a late answer to an earlier one is dropped', () => {
    assert.equal(replies[1].params.link, 'someone/space-game')
    assert.equal(review().querySelector('h3').textContent, 'Space Game')
    assert.doesNotMatch(section().textContent, /Old Game/)
    assert.equal(review().querySelector('img.cover').getAttribute('src'), 'data:image/png;base64,COVER')
    assert.equal(review().querySelector('.cs-dl-meta').textContent, 'Someone · 0.2.0 · 128 KB · MIT')
    assert.deepEqual([...review().querySelectorAll('.cs-dl-findings li')].map(item => item.textContent), ["The game's project/ folder is missing."])
    const code = [...review().querySelectorAll('.cs-gst')].find(tag => tag.textContent === 'Contains code')
    assert.equal(code?.getAttribute('title'), 'plugins/fx.c')
    assert.ok(!button('Install game', review()).disabled)
    const source = button('Install game + source', review())
    assert.ok(source.disabled)
    assert.equal(source.parentElement.getAttribute('title'), "The game's project/ folder is missing.", 'its blocker')
    assert.ok(button('Cancel', review()))
  })

  await typeInto(field(), 'someone/other-game')
  check('a review gives way when the field holds another link', () => assert.ok(review() === null, 'the review card is closed'))
  await typeInto(field(), 'someone/space-game')
  check('and stays gone when the field holds its link again: it is read again', () => assert.ok(review() === null, 'the review card is closed'))
  await click('Read', section())
  await act(async () => { replies.at(-1).resolve(READ) })
  await settle()

  scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
  await click('Install game', review())
  await settle()
  const installJob = sent('game_install')
  check('Install game starts a job for exactly what was read, its request id kept before it was sent', () => {
    assert.deepEqual({ ...installJob, requestId: undefined }, { source: SOURCE, commit: COMMIT, mode: 'game', title: 'Space Game', identity: 'ab'.repeat(16), requestId: undefined })
    assert.ok(installJob.requestId && scenario.storage.gameJobs[installJob.requestId])
    assert.equal(scenario.calls.filter(([kind, method]) => kind === 'request' && method === 'plugin.hermretro.game_install').length, 1)
    assert.ok(button('Installing…', review())?.disabled)
    assert.ok(section().querySelector('.cs-gcard') === null, 'no second card while its review card shows it')
    assert.ok(button('Cancel', review()).disabled)
    assert.match(section().querySelector('[aria-live="polite"]').textContent, /Space Game: Installing…/)
    assert.equal(scenario.queries.filter(query => query.key === 'gameJobs').at(-1).refetchInterval, 2_000, 'read every 2 s while it runs')
  })
  await typeInto(field(), 'someone/other-game')
  await typeInto(field(), 'someone/space-game')
  check('an edit while it installs drops the review and keeps the install in sight', () => {
    assert.ok(review() === null, 'the review card is closed')
    assert.match(section().textContent, /Installing…/)
  })
  await click('Read', section())
  await act(async () => { replies.at(-1).resolve(READ) })
  await settle()
  check('read again while it installs, the card shows the install and offers no second one', () => {
    assert.ok(button('Install game', review())?.disabled)
    assert.ok(button('Install game + source', review())?.disabled)
    assert.match(review().textContent, /Installing…/)
    assert.ok(section().querySelector('.cs-gcard') === null, 'one card for it')
  })
  await tell(job({ id: installJob.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'failed', step: null, error: { ok: false, code: 'SOURCE_MOVED', error: 'The game changed since it was read; read it again.' } }))
  await settle()
  check('an install this card did not start never decides it: its failure leaves the card\'s actions free', () => {
    assert.ok(!button('Install game', review()).disabled)
    assert.doesNotMatch(review().textContent, /Installing…/)
    assert.equal(scenario.storage.gameJobs[installJob.requestId], undefined, 'and it is no longer followed')
  })
  scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
  await click('Install game', review())
  await settle()
  const ownJob = sent('game_install')
  await tell(job({ id: ownJob.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null, result: { ok: true } }))
  await settle()
  check('its own install finished closes the review card, and it is no longer followed', () => {
    assert.ok(review() === null, 'the review card is closed')
    assert.equal(scenario.storage.gameJobs[ownJob.requestId], undefined)
  })

  // A link to a game already installed: Update or Installed, or the other source's refusal.
  scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...READ, alreadyInstalled: [{ id: 'ddd444ddd444', root: '/home/u/games/Comet', title: 'Comet Drift', sameSource: true, mode: 'game', ref: 'main', commit: 'c'.repeat(40) }] })
  await click('Read', section())
  await settle()
  const tags = () => [...review().querySelectorAll('.cs-gst')].map(tag => tag.textContent)
  check('the same source at another commit offers Update, in the holder\'s mode and its size', () => {
    assert.ok(!button('Update', review()).disabled)
    assert.ok(button('Install game', review()) === undefined, 'an update does not offer Install game')
    assert.ok(!tags().includes('Contains code'), 'a game alone takes none of the code')
    assert.equal(review().querySelector('.cs-dl-meta').textContent, 'Someone · 0.2.0 · 128 KB · MIT')
  })
  scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId }) })
  await click('Update', review())
  check('Update installs the reviewed commit over the holder, in its mode', () => {
    assert.equal(sent('game_install').holder, 'ddd444ddd444')
    assert.equal(sent('game_install').mode, 'game')
    assert.equal(sent('game_install').commit, COMMIT)
  })
  const reviewed = sent('game_install')
  await tell(job({ id: reviewed.requestId, state: 'needsChoice', step: null, choices: ['keep_mine', 'take_theirs', 'keep_both'], expect: { baseline: { commit: 'c'.repeat(40), mode: 'game' }, source: SOURCE, commit: COMMIT } }))
  await settle()
  const dialog = () => doc.querySelector('[role="dialog"]')
  check('an edited game asks first: the dialog and its three choices', () => {
    assert.equal(dialog()?.querySelector('h2').textContent, 'You edited this game')
    assert.deepEqual([...dialog().querySelectorAll('button')].map(node => node.textContent), ['Keep mine', 'Take theirs', 'Keep both'])
    assert.ok(review() === null, 'the review card gave way to the choice')
  })
  await click('Take theirs', dialog())
  await settle()
  check('Take theirs sends the reviewed change again with the choice and what it was asked about', () => {
    const again = sent('game_install')
    assert.notEqual(again.requestId, reviewed.requestId)
    assert.equal(again.choice, 'take_theirs')
    assert.deepEqual(again.expect.source, SOURCE)
    assert.equal(again.holder, 'ddd444ddd444')
    assert.ok(dialog() === null, 'the dialog closes')
  })
  await tell(job({ id: sent('game_install').requestId, state: 'succeeded', step: null, result: { ok: true } }))

  // The same game from another source: Overwrite, Rename or Skip; Overwrite asks again with what it changes.
  const holder = { id: 'ddd444ddd444', title: 'Comet Drift', root: '/home/u/games/Comet' }
  const changes = { deleted: ['notes.md', 'project/'], replaced: ['game.json'], added: ['LICENSE'] }
  scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...READ, alreadyInstalled: [{ ...holder, sameSource: false }], conflict: { holder, changes: { game: changes, 'game+source': null }, rename: { title: 'Comet Drift (1)', taken: [{ id: 'ddd444ddd444', title: 'Comet Straße' }, { id: 'fff666fff666', title: 'Pixel Pals' }] } } })
  await click('Read', section())
  await settle()
  await click('Install game', review())
  await settle()
  const labels = () => [...dialog().querySelectorAll('button')].map(node => node.textContent)
  check('installing the same game from another source asks Overwrite, Rename or Skip', () => {
    assert.equal(dialog()?.querySelector('h2').textContent, 'You already have Comet Drift')
    assert.deepEqual(labels(), ['Overwrite', 'Rename', 'Skip'])
  })
  await click('Skip', dialog())
  await settle()
  check('Skip installs nothing', () => {
    assert.ok(dialog() === null, 'the dialog closes')
    assert.equal(sent('game_install').conflict, undefined)
  })
  scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
  await click('Install game', review())
  await settle()
  await click('Rename', dialog())
  await settle()
  const title = () => dialog().querySelector('input[aria-label="Title"]')
  const rename = () => [...dialog().querySelectorAll('button')].find(node => node.textContent.startsWith('Rename'))
  check('Rename asks the title, starting from the suggested one, with no length that cuts it', () => {
    assert.equal(dialog().querySelector('h2').textContent, 'Rename')
    assert.equal(title().value, 'Comet Drift (1)')
    assert.equal(title().getAttribute('maxlength'), null)
    assert.deepEqual(labels(), ['Rename', 'Cancel'])
    assert.equal(sent('game_install').conflict, undefined)
  })
  const why = () => rename().querySelector('.cs-why')?.textContent
  await typeInto(title(), 'comet STRAẞE ')
  check('a title another library game has is refused, letter case aside as the backend compares it', () => {
    assert.ok(rename().disabled)
    assert.equal(why(), 'Taken')
  })
  await typeInto(title(), 'pixel pals')
  check('a title the Read found is taken, though the shelf has not caught up with it', () => assert.equal(why(), 'Taken'))
  await tell(job({ id: 'delete-0', kind: 'delete', game: 'fff666fff666', title: 'Pixel Pals', state: 'failed', step: null, error: { ok: false, part: 'everything', trashed: ['previous'], deleted: [] } }))
  check('a delete that stopped part way leaves the title taken', () => assert.equal(why(), 'Taken'))
  await tell(job({ id: 'delete-1', kind: 'delete', game: 'fff666fff666', title: 'Pixel Pals', state: 'succeeded', step: null, result: { ok: true, part: 'everything', deleted: [] } }))
  check('a title whose game was deleted since the Read is free', () => assert.ok(!rename().disabled))
  await typeInto(title(), '  ')
  check('an empty title is refused', () => assert.ok(rename().disabled))
  await typeInto(title(), ` ${'A'.repeat(59)}🎮 `)
  check('a title is measured trimmed, in characters', () => assert.ok(!rename().disabled))
  await typeInto(title(), 'A'.repeat(61))
  check('a title longer than a card allows is refused', () => assert.equal(why(), 'Too long'))
  await typeInto(title(), ' Comet Drift Again ')
  const enter = composing => act(async () => { title().dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', isComposing: composing, bubbles: true, cancelable: true })) })
  await enter(true)
  check('Enter while an input method composes installs nothing', () => assert.equal(sent('game_install').conflict, undefined))
  await enter(false)
  await settle()
  check('Enter installs beside the game you have, as the title typed', () => {
    assert.deepEqual(sent('game_install').conflict, { choice: 'rename', holder: 'ddd444ddd444', title: 'Comet Drift Again' })
    assert.equal(sent('game_install').mode, 'game')
    assert.ok(dialog() === null, 'the dialog closes')
  })
  const renamed = sent('game_install')
  await tell(job({ id: renamed.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null, result: { ok: true } }))
  await settle()

  await click('Read', section())
  await settle()
  scenario.byMethod['plugin.hermretro.game_delete'] = () => ({ ok: true, choices: [{ part: 'everything', ok: true }], trash: { ok: true }, chats: [{ ids: ['s1'] }, { ids: ['s2'] }], kept: [], busy: false, revision: 'r'.repeat(64) })
  await click('Install game', review())
  await settle()
  await click('Overwrite', dialog())
  await settle()
  const listed = () => [...dialog().querySelectorAll('section')].map(part => [part.querySelector('h4').textContent, [...part.querySelectorAll('li')].map(item => item.textContent)])
  check('Overwrite asks again, with what goes, what is replaced and what is added', () => {
    assert.deepEqual(sent('game_delete'), { action: 'plan', id: 'ddd444ddd444' })
    assert.equal(dialog().querySelector('h2').textContent, 'Overwrite Comet Drift?')
    assert.deepEqual(listed(), [['Deleted', ['notes.md', 'project/', '2 chats']], ['Replaced', ['game.json']], ['Added', ['LICENSE']]])
    assert.deepEqual(labels(), ['Overwrite', 'Cancel'])
  })
  await click('Overwrite', dialog())
  await settle()
  const overwrote = sent('game_install')
  check('confirmed, Overwrite installs with the plan it showed', () => {
    assert.deepEqual(overwrote.conflict, { choice: 'overwrite', holder: 'ddd444ddd444', revision: 'r'.repeat(64) })
    assert.ok(dialog() === null, 'the dialog closes')
  })
  await tell(job({ id: overwrote.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null, result: { ok: true, replaced: { id: 'ddd444ddd444', deleted: ['s1', 's2'] }, warning: '1 of its chats could not be deleted.' } }))
  await settle()
  check('an install that overwrote a game tells what the delete left', () => {
    assert.ok(scenario.notices.some(note => note.kind === 'warning' && note.message === '1 of its chats could not be deleted.'))
  })

  const withSource = { ...READ, modes: { ...READ.modes, 'game+source': { ok: true, problems: [], size: 140000 } } }
  scenario.byMethod['plugin.hermretro.game_inspect'] = () => withSource
  await click('Read', section())
  await settle()
  check('both installs offered give both sizes', () => assert.equal(review().querySelector('.cs-dl-meta').textContent, 'Someone · 0.2.0 · 128 KB, 137 KB with source · MIT'))
  scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...withSource, alreadyInstalled: [{ id: 'ddd444ddd444', sameSource: true, mode: 'game+source', ref: 'main', commit: 'c'.repeat(40) }] })
  await click('Read', section())
  await settle()
  check('an Update that takes the source says it contains code, with the size it installs', () => {
    assert.ok(!button('Update', review()).disabled)
    assert.ok(tags().includes('Contains code'))
    assert.equal(review().querySelector('.cs-dl-meta').textContent, 'Someone · 0.2.0 · 137 KB · MIT')
  })
  await click('Cancel', review())

  // The shelf: update available, its versions, and the changes in the card's menu.
  scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: '0.0.2' }, previous: { version: '0.0.1', commit: 'b'.repeat(40) } })], unavailable: [], pending: [] })
  await shelf.rerender()
  check('Update available names both versions', () => assert.match(comet().querySelector('.cs-gline').textContent, /Update available: 0\.0\.1 → 0\.0\.2/))
  scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: null } })], unavailable: [], pending: [] })
  await shelf.rerender()
  check('a version the check could not read gives the plain tag', () => {
    assert.match(comet().querySelector('.cs-gline').textContent, /Update available$/)
  })
  scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: '0.0.2' }, previous: { version: '0.0.1', commit: 'b'.repeat(40) } })], unavailable: [], pending: [] })
  await shelf.rerender()
  scenario.byMethod['plugin.hermretro.game_update'] = params => ({ ok: true, job: job({ id: params.requestId }) })
  await click('Update', await menu())
  await settle()
  check('Update in the menu starts the game\'s update, and while it runs nothing on its card can be used', () => {
    assert.deepEqual(Object.keys(sent('game_update')).sort(), ['id', 'requestId'])
    assert.match(comet().querySelector('.cs-gline').textContent, /Updating…/)
    assert.ok(comet().querySelector('.cs-split .main').disabled && comet().querySelector('.cs-split .caret').disabled)
    assert.ok(comet().querySelector('.cs-cart').disabled, 'the cartridge does not play')
  })
  const updateJob = sent('game_update')
  scenario.notices.length = 0
  await tell(job({ id: updateJob.requestId, state: 'failed', step: null, error: { ok: false, code: 'RECOVERY_NEEDED', error: 'The update is in place, but the change could not finish. What it left is kept at /games/.hermretro-installs/recovered/Comet-1.' } }))
  await tell(job({ id: updateJob.requestId, state: 'failed', step: null, error: { ok: false, code: 'RECOVERY_NEEDED', error: 'again' } }))
  check('a failed change tells its sentence, with where its copy is, once', () => {
    assert.equal(scenario.notices.length, 1)
    assert.match(scenario.notices[0].message, /kept at \/games\/\.hermretro-installs\/recovered\/Comet-1/)
    assert.ok(!comet().querySelector('.cs-split .main').disabled)
  })
  scenario.games = answered({ ok: true, games: [{ ...installed({ previous: { version: '0.0.1', commit: 'b'.repeat(40) } }), job: job({ id: updateJob.requestId, state: 'failed', step: null }) }], unavailable: [], pending: [] })
  await shelf.rerender()
  scenario.byMethod['plugin.hermretro.game_go_back'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'go_back' }) })
  await click('Go back to 0.0.1', await menu())
  await settle()
  check('Go back starts the go back and says so on the card, though the shelf still holds the update that ended', () => {
    assert.ok(sent('game_go_back').requestId)
    assert.match(comet().querySelector('.cs-gline').textContent, /Going back…/)
    assert.ok(comet().querySelector('.cs-split .main').disabled && comet().querySelector('.cs-cart').disabled)
  })
  const goBack = sent('game_go_back')
  await tell(job({ id: goBack.requestId, kind: 'go_back', state: 'needsChoice', step: null, expect: { baseline: { commit: 'c'.repeat(40), mode: 'game' }, previous: 'b'.repeat(40) } }))
  await settle()
  check('the choice dialog opens for the go back too', () => assert.ok(dialog()))
  scenario.games = answered({ ok: true, games: [installed({ commit: 'e'.repeat(40) })], unavailable: [], pending: [] })
  await shelf.rerender()
  await settle()
  check('the dialog closes by itself once the game changed since it asked', () => {
    assert.ok(dialog() === null, 'the dialog closes')
    assert.equal(scenario.storage.gameJobs[goBack.requestId], undefined)
  })

  scenario.games = answered({ ok: true, games: [installed({ previous: { version: null, commit: 'b'.repeat(40) }, repair: true })], unavailable: [], pending: [] })
  await shelf.rerender()
  {
    const items = [...(await menu()).querySelectorAll('button')].map(node => node.textContent)
    check('without a version the row is plain Go back, and a deleted ROM offers Reinstall', () => {
      assert.ok(items.includes('Go back') && items.includes('Reinstall'))
      assert.ok(!items.includes('Update'), 'no update seen')
    })
  }
  scenario.byMethod['plugin.hermretro.game_update'] = params => ({ ok: true, job: job({ id: params.requestId }) })
  await click('Reinstall', comet().querySelector('.cs-gmenu'))
  check('Reinstall asks for the same commit again', () => assert.equal(sent('game_update').repair, true))

  // An answer lost on the way: the job is read for by its id until it is found, or dropped by an answer asked after
  // its start that does not know it.
  await tell(job({ id: sent('game_update').requestId, state: 'succeeded', step: null }))
  scenario.byMethod['plugin.hermretro.game_update'] = () => { throw new Error('the connection dropped') }
  const jobsRead = () => scenario.queries.filter(query => query.key === 'gameJobs').at(-1)
  // game_jobs read through the page's own query, so each answer carries the time the page asked it.
  const askJobs = async jobs => {
    scenario.byMethod['plugin.hermretro.game_jobs'] = () => ({ ok: true, jobs })
    return answered(await scenario.fns.gameJobs())
  }
  const early = await askJobs([])
  await new Promise(resolve => setTimeout(resolve, 5))
  await click('Reinstall', await menu())
  await settle()
  const lost = sent('game_update').requestId
  check('a change whose answer was lost stays followed by its id, and game_jobs is read until it is known', () => {
    assert.ok(scenario.storage.gameJobs[lost])
    assert.equal(jobsRead().refetchInterval, 2_000)
  })
  scenario.gameJobs = early
  await shelf.rerender()
  check('an answer asked before the start was sent does not drop it', () => assert.ok(scenario.storage.gameJobs[lost]))
  scenario.notices.length = 0
  await new Promise(resolve => setTimeout(resolve, 5))
  scenario.gameJobs = await askJobs([job({ id: lost, state: 'failed', step: null, error: { ok: false, code: 'GAME_BUSY', error: 'This game is open in a conversation.' } })])
  await shelf.rerender()
  check('the job is found by its id, and its failure told', () => {
    assert.match(scenario.notices[0]?.message ?? '', /open in a conversation/)
    assert.equal(scenario.storage.gameJobs[lost], undefined)
  })
  await click('Reinstall', await menu())
  await settle()
  const unknown = sent('game_update').requestId
  await new Promise(resolve => setTimeout(resolve, 5))
  scenario.gameJobs = await askJobs([])
  await shelf.rerender()
  check('a job the gateway does not know (it restarted) is dropped', () => {
    assert.equal(scenario.storage.gameJobs[unknown], undefined)
    assert.equal(jobsRead().refetchInterval, false)
  })
})
