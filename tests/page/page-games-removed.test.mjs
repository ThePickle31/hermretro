// Run alone: node tests/page/page-games-removed.test.mjs [path to a node_modules folder]
// A delete that ends while Build is on screen, not the Games page: the Studio reads the library and the games' build
// status again at once, for a delete that finished and for one that failed after moving something; and a game
// installed again after its delete shows none of the deleted copy's install on Chromatic.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, complete, emit, mount, page, scenario, settle, tab }) => {
  buildScenario()
  scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
  const shown = await mount(page)
  await settle()
  const reread = () => scenario.invalidated.filter(key => Array.isArray(key) && ['games', 'gameBuildStatus'].includes(key[1])).map(key => key[1])
  const job = (id, fields) => ({ type: 'plugin.hermretro.job', payload: { id, kind: 'delete', game: 'aaa111aaa111', title: 'Comet Drift', ...fields } })

  scenario.invalidated.length = 0
  await act(async () => { emit(job('job-1', { state: 'running', step: 'deleting' })) })
  await act(async () => { emit(job('job-1', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: ['st-comet'], kept: [] } })) })
  check('a delete that finished while Build is shown reads the library and the build status again', () => {
    assert.ok(reread().includes('games') && reread().includes('gameBuildStatus'), reread().join(', '))
  })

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
  scenario.deviceInstall = answered({ ok: true, session: null, records: { x: settled } })
  await tab('Games')
  await settle()
  const card = () => [...shown.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === 'Comet Drift')?.textContent ?? ''
  check('its card says it was installed on Chromatic', () => { assert.match(card(), /Installed on Chromatic/) })
  await act(async () => { emit(job('job-3', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: [], kept: [] } })) })
  scenario.games = shelf(null)
  await shown.rerender()
  await settle()
  check('installed again after its delete, its card shows none of the deleted copy\'s install', () => {
    assert.doesNotMatch(card(), /Installed on Chromatic/)
  })
  await shown.close()
})
