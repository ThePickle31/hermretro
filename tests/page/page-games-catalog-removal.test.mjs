import assert from 'node:assert/strict'

import { libraryGames } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, complete, emit, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'catalog-gateway' }
  scenario.connectionId = route.connectionId
  scenario.routes = [route]
  scenario.status = { isPending: true }
  const status = 'plugin.hermretro.status'
  const games = 'plugin.hermretro.games'
  scenario.byMethod[status] = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
  scenario.byMethod[games] = () => assert.fail('The catalog must use the confirmed Studio route')
  const [game] = libraryGames(1000)
  const first = Promise.withResolvers()
  const second = Promise.withResolvers()
  const requests = []
  scenario.requestProfileHook = (target, method, params) => {
    if (method === status) return complete
    if (method !== games) return null
    requests.push([target.connectionId, params])
    return requests.length === 1 ? first.promise : second.promise
  }

  const studio = await mount(page)
  scenario.status = answered(await scenario.fns.status())
  await studio.rerender()
  await settle()
  const catalogRequest = [route.connectionId, { summary: true, catalog: true }]
  assert.deepEqual(requests, [catalogRequest])
  await act(async () => emit({
    type: 'plugin.hermretro.job',
    payload: { id: 'remove-pending-catalog', kind: 'delete', game: game.id, state: 'succeeded', result: { part: 'everything' } }
  }))
  await settle()
  await act(async () => first.resolve({ ok: true, games: [game] }))
  await settle()
  check('a deletion replaces the pending catalog request and discards its late response', () => {
    assert.equal(studio.node.querySelector('.cs-gcard h3')?.textContent, undefined)
    assert.deepEqual(requests, [catalogRequest, catalogRequest])
  })
  await act(async () => second.resolve({ ok: true, games: [] }))
  await settle()
  check('the replacement catalog shows the confirmed empty shelf', () => {
    assert.match(studio.node.textContent, /No games yet/)
  })
  await studio.close()
}, { liveQueries: ['games'] })
