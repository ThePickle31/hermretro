// Run alone: node tests/page/page-games-removed.test.mjs [path to a node_modules folder]
// A delete that ends while Build is on screen, not the Games page: the Studio reads the library and the games' build
// status again at once, for a delete that finished and for one that failed after moving something, and Build never
// opens the deleted chat again though the library it holds still names it; and a game installed again after a delete
// that ended with the Studio closed shows none of the deleted copy's install on Chromatic.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, complete, emit, mount, page, scenario, settle, tab }) => {
  // Build shows the game's own chat, open.
  const open = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready', rom: null,
    webExport: false, thumb: null, chat: null, error: null, session: { storedId: 'st-comet', thisProfile: true, exists: true } }
  buildScenario({ selected: open.id })
  scenario.games = answered({ ok: true, games: [open], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
  let shown = await mount(page)
  await settle()
  const resumed = () => scenario.calls.filter(call => call[0] === 'request' && call[1] === 'session.resume').length
  check('Build opens the game\'s chat', () => { assert.equal(resumed(), 1) })
  const reread = () => scenario.invalidated.filter(key => Array.isArray(key) && ['games', 'gameBuildStatus'].includes(key[1])).map(key => key[1])
  const job = (id, fields) => ({ type: 'plugin.hermretro.job', payload: { id, kind: 'delete', game: 'aaa111aaa111', title: 'Comet Drift', ...fields } })

  scenario.invalidated.length = 0
  await act(async () => { emit(job('job-1', { state: 'running', step: 'deleting' })) })
  await act(async () => { emit(job('job-1', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: ['st-comet'], kept: [] } })) })
  check('a delete that finished while Build is shown reads the library and the build status again', () => {
    assert.ok(reread().includes('games') && reread().includes('gameBuildStatus'), reread().join(', '))
  })
  await shown.rerender()
  await settle()
  check('and Build, whose library still names the deleted chat, does not open it again', () => { assert.equal(resumed(), 1) })

  scenario.invalidated.length = 0
  await act(async () => { emit(job('job-2', { state: 'running', step: 'deleting' })) })
  await act(async () => {
    emit(job('job-2', { state: 'failed', error: { ok: false, code: 'TRASH_FAILED', error: 'It could not be moved.', part: 'everything', trashed: ['/g/.hermretro-installs/previous/x'] } }))
  })
  check('so does one that failed after moving something', () => { assert.ok(reread().includes('games'), reread().join(', ')) })

  // Its install on Chromatic settled while Games was shown, then the game was deleted and installed again into the
  // same folder: the same library id, and no flash record on the shelf.
  const settled = { requestId: 'hermretro-page-1', game: 'aaa111aaa111', title: 'Comet Drift', phase: 'settled', outcome: 'succeeded', stage: null }
  const comet = { id: 'aaa111aaa111', title: 'Comet Drift', displayTitle: 'Comet Drift', projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready',
    rom: { sha256: 'c-rom', size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null, session: null, card: null,
    version: '0.1.0', job: null, install: { mode: 'game' }, section: 'downloaded', source: false, flash: { ok: true }, deviceOp: null }
  const shelf = deviceOp => answered({ ok: true, games: [{ ...comet, deviceOp }], unavailable: [], pending: [], device: { hardwareEnabled: true, skipped: false } })
  scenario.status = answered({ ...complete, hardware_enabled: true })
  scenario.games = shelf(settled)
  let cachedUnder = null // the status read is cached under the key it was read with, as the query client keeps it
  scenario.deviceInstall = key => {
    cachedUnder ??= JSON.stringify(key)
    return JSON.stringify(key) === cachedUnder ? answered({ ok: true, session: null, records: { x: settled } }) : undefined
  }
  await tab('Games')
  await settle()
  const card = () => [...shown.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === 'Comet Drift')?.textContent ?? ''
  check('its card says it was installed on Chromatic', () => { assert.match(card(), /Installed on Chromatic/) })
  await shown.close() // the user went to a Hermes chat: the Studio is not mounted when the delete ends
  await act(async () => { emit(job('job-3', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: [], kept: [] } })) })
  scenario.games = shelf(null)
  shown = await mount(page)
  await settle()
  check('installed again after a delete that ended with the Studio closed, its card is there with none of the deleted copy\'s install', () => {
    assert.equal(card() !== '', true)
    assert.equal(/Installed on Chromatic|Install outcome|Check/.test(card()), false, card())
  })
  await shown.close()
})
