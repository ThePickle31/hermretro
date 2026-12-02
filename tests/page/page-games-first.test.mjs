import assert from 'node:assert/strict'

import { libraryGames } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, button, check, click, emit, mount, page, scenario }) => {
  buildScenario()
  scenario.storage.page = 'games'
  delete scenario.games
  const [comet, , , orbit] = libraryGames(1000)
  const baseline = { commit: 'a'.repeat(40), mode: 'game' }
  const installed = { ...orbit, section: 'downloaded', install: baseline }
  const job = { id: 'update-1', game: orbit.id, kind: 'update', state: 'needsChoice', expect: { baseline } }
  scenario.storage.gameJobs = { [job.id]: { method: 'plugin.hermretro.game_update', params: { id: orbit.id } } }
  scenario.gameJobs = answered({ ok: true, jobs: [job] })
  const initial = answered({ ok: true, partial: true, games: [comet] })
  let complete
  scenario.games = key => key.at(-1) === 'first' ? initial : complete
  const studio = await mount(page)
  const titles = () => [...studio.node.querySelectorAll('.cs-gcard .main')]
    .map(action => action.closest('article').querySelector('h3').textContent)

  check('the first Games response has a working Play action while the full shelf loads', () => {
    assert.deepEqual(titles(), [comet.title])
    assert.equal(button('Play').disabled, false)
  })
  check('the incomplete shelf keeps an update choice for a game still loading', () => {
    assert.ok(scenario.storage.gameJobs[job.id])
    assert.equal(button('Keep mine'), undefined)
  })
  await click('Play')
  check('first-response Play opens the selected game while build status and the full shelf load', () => {
    assert.equal(scenario.storage.emulatorGame, comet.id)
    assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
  })

  await click('Games')
  await act(async () => emit({
    type: 'plugin.hermretro.job',
    payload: { id: 'delete-1', game: comet.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' } }
  }))
  check('a removal stops showing cards from the first snapshot', () => {
    assert.deepEqual(titles(), [])
  })

  complete = answered({ ok: true, games: [installed], unavailable: [], pending: [] })
  await studio.rerender()
  check('the complete shelf replaces the first snapshot and restores the saved choice', () => {
    assert.deepEqual(titles(), [orbit.title])
    assert.ok(button('Keep mine'))
  })
  await studio.close()
})
