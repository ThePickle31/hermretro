import assert from 'node:assert/strict'

import { libraryGames } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ answered, buildScenario, check, click, mount, page, scenario }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const [comet, , , orbit] = libraryGames(1000)
  const unchecked = { ...orbit, state: 'unchecked', webExport: false, rom: null }
  const catalog = answered({ ok: true, games: [comet, unchecked], unavailable: [], pending: [] })
  scenario.games = key => key.at(-1) === 'catalog' ? catalog : undefined
  const studio = await mount(page)
  const card = [...studio.node.querySelectorAll('article.cs-gcard')]
    .find(node => node.querySelector('h3')?.textContent === orbit.title)

  check('the Games catalog offers Play for an unchecked card without claiming its build is ready', () => {
    assert.equal(card.querySelector('.main').disabled, false)
    assert.doesNotMatch(card.querySelector('.cs-gline').textContent, /Ready|never built/i)
    const reads = scenario.queries.filter(query => query.key === 'games' && query.enabled)
    assert.ok(reads.length > 0 && reads.every(query => query.queryKey.at(-1) === 'catalog'))
  })
  await click('Play', card)
  check('the unchecked card opens the right game through the ordinary player and status requests', () => {
    assert.equal(scenario.storage.emulatorGame, orbit.id)
    assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
    assert.equal(scenario.queries.findLast(query => query.key === 'gameBuildStatus').queryKey.at(-1), orbit.id)
  })
  await studio.close()
})
