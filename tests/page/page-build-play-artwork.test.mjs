// A playable game with no saved conversation frame still shows its shelf artwork.
import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, mount, page, scenario }) => {
  const game = frogPost({ imageVersion: 'art-version', web: { sha256: 'w1' } })
  buildScenario({ selected: game.id })
  scenario.games = answered({ games: [game] })
  const targets = new Set()
  let intersect
  globalThis.IntersectionObserver = class {
    constructor(callback) { intersect = target => callback([{ target, isIntersecting: true }]) }
    observe(node) { targets.add(node) }
    unobserve(node) { targets.delete(node) }
    disconnect() { targets.clear() }
  }

  const view = await mount(page)
  const play = () => view.node.querySelector('.cs-b-pc-screen')
  const artwork = () => scenario.queries.filter(query => query.key === 'gameImage' && query.queryKey[3] === game.id).at(-1)
  const target = [...targets].find(node => play()?.contains(node))
  check('a Play card stands by with its image request disabled outside the viewport', () => {
    assert.ok(target)
    assert.equal(artwork().enabled, false)
    assert.ok(play().querySelector('img') === null, 'the Play control does not show an image')
  })

  const cover = 'data:image/png;base64,COVER'
  scenario.byMethod['plugin.hermretro.game_image'] = { ok: true, thumb: cover, cover: true }
  await act(async () => intersect(target))
  const answer = await scenario.fns.gameImage()
  scenario.gameImage = answered(answer)
  await view.rerender()
  check('the visible Play card reads and displays the versioned cover', () => {
    assert.equal(artwork().enabled, true)
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.game_image'], { id: game.id, version: game.imageVersion })
    assert.equal(play().querySelector('img').getAttribute('src'), cover)
    assert.equal(play().querySelector('img').alt, 'Frog Post cover art')
    const interval = artwork().refetchInterval
    assert.equal(interval({ state: { error: { code: 'UNAVAILABLE' } } }), 30_000)
    assert.equal(interval({ state: { error: null } }), false)
  })

  const thumbnail = 'data:image/png;base64,THUMBNAIL'
  scenario.games = answered({ games: [{ ...game, imageVersion: undefined, thumb: thumbnail }] })
  await view.rerender()
  check('an older gateway still shows its inline title screen without an artwork request', () => {
    assert.equal(artwork().enabled, false)
    assert.equal(play().querySelector('img').getAttribute('src'), thumbnail)
    assert.equal(play().querySelector('img').alt, 'Frog Post title screen')
  })
  await view.close()
})
