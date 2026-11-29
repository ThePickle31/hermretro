// Run alone: node tests/page/page-games-removed.test.mjs [path to a node_modules folder]
// A delete that ends while Build is on screen, not the Games page: the Studio reads the library and the games' build
// status again at once, for a delete that finished and for one that failed after moving something.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, emit, mount, page, scenario, settle }) => {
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
  await shown.close()
})
