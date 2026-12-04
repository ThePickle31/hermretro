import assert from 'node:assert/strict'

import { libraryGames } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, mount, page, scenario }) => {
  buildScenario()
  scenario.storage.page = 'games'
  scenario.connectionId = 'original-gateway'
  scenario.byMethod['plugin.hermretro.status'] = scenario.status.data
  const [comet, , , orbit] = libraryGames(1000)
  const unchecked = { ...orbit, state: 'unchecked', webExport: false, rom: null }
  let catalog = answered({ ok: true, games: [comet, unchecked], unavailable: [], pending: [] })
  scenario.games = key => key.at(-1) === 'catalog' ? catalog : undefined
  const studio = await mount(page)
  const connected = answered(await scenario.fns.status())
  scenario.status = connected
  await studio.rerender()
  const card = [...studio.node.querySelectorAll('article.cs-gcard')]
    .find(node => node.querySelector('h3')?.textContent === orbit.title)

  check('the Games catalog offers Play for an unchecked card without claiming its build is ready', () => {
    assert.equal(card.querySelector('.main').disabled, false)
    assert.doesNotMatch(card.querySelector('.cs-gline').textContent, /Ready|never built/i)
    const reads = scenario.queries.filter(query => query.key === 'games' && query.enabled)
    assert.ok(reads.length > 0 && reads.every(query => query.queryKey.at(-1) === 'catalog'))
  })
  const method = 'plugin.hermretro.games'
  scenario.byMethod[method] = () => catalog.data
  const active = scenario.queries.findLast(query => query.key === 'games' && query.enabled)
  await scenario.queryFns.get(JSON.stringify(active.queryKey))()
  check('the Games query asks the gateway for the catalog', () => {
    assert.deepEqual(scenario.paramsByMethod[method], { summary: true, catalog: true })
  })
  await click('Play', card)
  const playerKey = () => scenario.queries.findLast(query => query.key === 'player').queryKey
  const opening = playerKey()
  check('the unchecked card opens the right game through the ordinary player and status requests', () => {
    assert.equal(scenario.storage.emulatorGame, orbit.id)
    assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
    assert.equal(scenario.queries.findLast(query => query.key === 'gameBuildStatus').queryKey[3], orbit.id)
  })
  catalog = answered({ ...catalog.data, games: [{ ...comet, title: 'Comet Drift 2' }, unchecked] })
  await studio.rerender()
  check('a catalog refresh of another card preserves the selected Play request', () => {
    assert.deepEqual(playerKey(), opening)
  })
  scenario.player = { isError: true, error: new Error('Player unavailable') }
  await studio.rerender()
  await click('Refresh')
  check('retrying Play still has the catalog selection while build status is pending', () => {
    assert.equal(playerKey()[2], orbit.id)
    assert.notDeepEqual(playerKey(), opening)
  })

  for (const [state, unavailable] of [
    ['pending', { isPending: true }],
    ['failed', { isError: true, error: new Error('Status timed out') }]
  ]) {
    scenario.status = unavailable
    await studio.rerender()
    scenario.status = connected
    await studio.rerender()
    check(`Play resumes on the same gateway after a ${state} status read`, () => {
      assert.equal(playerKey()[2], orbit.id)
      assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
    })
  }

  await act(async () => { scenario.connectionId = 'different-gateway' })
  await studio.rerender()
  scenario.status = answered(await scenario.fns.status())
  await studio.rerender()
  check('a gateway change clears the catalog selection seed', () => {
    assert.equal(playerKey()[2], null)
  })
  await act(async () => { scenario.connectionId = 'original-gateway' })
  await studio.rerender()
  scenario.status = answered(await scenario.fns.status())
  await studio.rerender()
  check('returning to the original catalog does not revive the old Play request', () => {
    const restored = scenario.queries.findLast(query => query.key === 'games' && query.queryKey.at(-1) === 'catalog')
    assert.deepEqual(restored.queryKey, active.queryKey)
    assert.equal(scenario.storage.emulatorGame, orbit.id)
    assert.equal(playerKey()[2], null)
  })
  await studio.close()
})
