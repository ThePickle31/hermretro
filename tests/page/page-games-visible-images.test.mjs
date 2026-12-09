// The version-only shelf asks for artwork when a cartridge enters the viewport.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { libraryGames } from './games-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, mount, page, scenario, tab }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const targets = new Set()
  let visible
  globalThis.IntersectionObserver = class {
    constructor(callback) { visible = (target, isIntersecting) => callback([{ target, isIntersecting }]) }
    observe(node) { targets.add(node) }
    unobserve(node) { targets.delete(node) }
    disconnect() { targets.clear() }
  }

  const [comet, robo] = libraryGames(1000).map(({ thumb, ...game }) => ({ ...game, imageVersion: 'first' }))
  const shelf = (version = 'first') => answered({ ok: true, games: [{ ...comet, imageVersion: version }, robo] })
  scenario.games = shelf()
  scenario.byMethod['plugin.hermretro.games'] = () => scenario.games.data
  const studio = await mount(page)
  const card = name => [...studio.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === name)
  const artwork = id => scenario.queries.filter(query => query.key === 'gameImage' && query.queryKey[3] === id).at(-1)
  const cometButton = card(comet.title).querySelector('.cs-cart')
  const roboButton = card(robo.title).querySelector('.cs-cart')
  await scenario.fns.games()
  check('the shelf asks for summaries and leaves offscreen artwork disabled', () => {
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.games'], { summary: true })
    assert.ok(targets.has(cometButton) && targets.has(roboButton))
    assert.equal(artwork(comet.id).enabled, false)
    assert.equal(artwork(robo.id).enabled, false)
  })

  check('a card says nothing about its picture before it was asked for', () => assert.ok(cometButton.querySelector('.ph small') === null, 'no note yet'))
  await act(async () => visible(cometButton, true))
  check('entering the viewport enables artwork for just that game version', () => {
    assert.equal(artwork(comet.id).enabled, true)
    assert.equal(artwork(comet.id).queryKey[4], 'first')
    assert.equal(artwork(robo.id).enabled, false)
  })

  scenario.gameImage = key => key[3] === comet.id && key[4] === 'first'
    ? answered({ ok: true, thumb: 'data:image/png;base64,COVER', cover: true })
    : undefined
  await studio.rerender()
  check('the visible cover is displayed using the actual image kind', () => {
    assert.equal(cometButton.querySelector('img').alt, 'Comet Drift cover art')
    assert.equal(cometButton.querySelector('img').className, 'late', 'a picture that was waited for fades in')
    assert.ok(roboButton.querySelector('img') === null, 'Robo has no visible image')
  })

  await act(async () => visible(cometButton, false))
  scenario.games = shelf('second')
  await studio.rerender()
  check('an external artwork change invalidates its cache key and waits until the cartridge is visible again', () => {
    assert.equal(artwork(comet.id).queryKey[4], 'second')
    assert.equal(artwork(comet.id).enabled, false)
    assert.ok(cometButton.querySelector('img') === null, 'Comet has no visible image')
  })
  await tab('Emulator')
  check('leaving Games releases its image observers', () => assert.equal(targets.size, 0))
  await studio.close()
})
