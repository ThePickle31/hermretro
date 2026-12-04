import assert from 'node:assert/strict'

import { libraryGames } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, buildScenario, check, emit, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const [game] = libraryGames(1000)
  const first = Promise.withResolvers()
  const second = Promise.withResolvers()
  const requests = []
  scenario.byMethod['plugin.hermretro.games'] = params => {
    requests.push(params)
    return requests.length === 1 ? first.promise : second.promise
  }

  const studio = await mount(page)
  await settle()
  assert.deepEqual(requests, [{ summary: true, catalog: true }])
  await act(async () => emit({
    type: 'plugin.hermretro.job',
    payload: { id: 'remove-pending-catalog', kind: 'delete', game: game.id, state: 'succeeded', result: { part: 'everything' } }
  }))
  await settle()
  await act(async () => first.resolve({ ok: true, games: [game] }))
  await settle()
  check('a deletion replaces the pending catalog request and discards its late response', () => {
    assert.equal(studio.node.querySelector('.cs-gcard h3')?.textContent, undefined)
    assert.deepEqual(requests, [{ summary: true, catalog: true }, { summary: true, catalog: true }])
  })
  await act(async () => second.resolve({ ok: true, games: [] }))
  await settle()
  check('the replacement catalog shows the confirmed empty shelf', () => {
    assert.match(studio.node.textContent, /No games yet/)
  })
  await studio.close()
}, { liveQueries: ['games'] })
