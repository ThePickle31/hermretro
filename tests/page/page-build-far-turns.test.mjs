// Every turn stays in the conversation: one far from the view waits for its pictures, and a picture that loads
// above the turn being read does not move it.
import assert from 'node:assert/strict'

import { frogJumpMessages, frogPost, frogSprite, resumeConversation } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
  const frog = frogPost()
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-far' } }], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = resumeConversation(() => [
    ...frogJumpMessages(),
    { role: 'user', content: 'thanks', timestamp: 5000 },
    { role: 'assistant', content: 'Any time.', timestamp: 5010 }
  ])
  let asked = 0
  scenario.byMethod['plugin.hermretro.asset'] = params => { asked += 1; return frogSprite(params.path) }

  // The page's observers, held here: which turns are near the view, and when the conversation grows.
  const watched = new Map()
  let grown
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback }
    observe(node) { watched.set(node, () => this.callback([{ target: node, isIntersecting: true }])) }
    unobserve(node) { watched.delete(node) }
    disconnect() {}
  }
  globalThis.ResizeObserver = class {
    constructor(callback) { grown = callback }
    observe() {}
    disconnect() {}
  }

  const view = await mount(page)
  await settle(100)
  const turns = [...view.node.querySelectorAll('.cs-b-turn')]
  const near = node => act(async () => watched.get(node)?.())
  check('a turn that has not come near the view asks for none of its pictures', () => {
    assert.equal(turns.length, 2)
    assert.ok(watched.has(turns[0]) && watched.has(turns[1]))
    assert.equal(asked, 0)
  })
  await near(turns[1])
  await settle()
  check('the turn in view does not load the pictures of the one above it', () => assert.equal(asked, 0))
  await near(turns[0])
  await settle()
  check('its pictures load once it comes near', () => {
    assert.ok(asked > 0)
    assert.ok(!watched.has(turns[0]), 'and it is watched no longer')
  })

  // The user reads the second turn, 40 px under the top of the view; then the first turn grows by 60 px.
  const scroller = view.node.querySelector('.cs-b-tx')
  let scrollTop = 300
  Object.defineProperty(scroller, 'scrollTop', { configurable: true, get: () => scrollTop, set: value => { scrollTop = value } })
  Object.defineProperty(scroller, 'scrollHeight', { configurable: true, get: () => 2000 })
  Object.defineProperty(scroller, 'clientHeight', { configurable: true, get: () => 500 })
  const box = (top, bottom) => () => ({ top, bottom })
  scroller.getBoundingClientRect = box(100, 600)
  turns[0].getBoundingClientRect = box(-200, 90)
  turns[1].getBoundingClientRect = box(140, 900)
  await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
  turns[1].getBoundingClientRect = box(200, 960)
  await act(async () => grown())
  check('a picture that loads above the turn being read leaves that turn where it was', () => assert.equal(scrollTop, 360))
  turns[1].getBoundingClientRect = box(140, 1100)
  scrollTop = 300
  await act(async () => grown())
  check('what grows under it moves nothing', () => assert.equal(scrollTop, 300))

  delete globalThis.IntersectionObserver
  delete globalThis.ResizeObserver
  await view.close()
})
