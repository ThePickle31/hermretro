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
    observe(node) { watched.set(node, isIntersecting => this.callback([{ target: node, isIntersecting }])) }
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
  const seen = (node, near) => act(async () => watched.get(node)?.(near))
  assert.equal(turns.length, 2)
  // As a browser does, the observer first says where each turn it was given is: both far from the view.
  await seen(turns[0], false)
  await seen(turns[1], false)
  await settle()
  check('a turn that has not come near the view asks for none of its pictures', () => {
    assert.ok(watched.has(turns[0]) && watched.has(turns[1]))
    assert.equal(asked, 0)
  })
  await seen(turns[1], true)
  await settle()
  check('the turn in view does not load the pictures of the one above it', () => assert.equal(asked, 0))
  await seen(turns[0], true)
  await settle()
  check('its pictures load once it comes near', () => {
    assert.ok(asked > 0)
    assert.ok(!watched.has(turns[0]), 'and it is watched no longer')
  })

  // The user reads the second turn, 40 px under the top of the view; then the first turn grows by 60 px.
  const scroller = view.node.querySelector('.cs-b-tx')
  let scrollTop = 300
  Object.defineProperty(scroller, 'scrollTop', { configurable: true, get: () => scrollTop, set: value => { scrollTop = value } })
  let height = 2000
  Object.defineProperty(scroller, 'scrollHeight', { configurable: true, get: () => height })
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

  // The user reads the end of the second turn, whose top is above the view; a picture loads above the last part.
  const part = turns[1].querySelector('.cs-b-her').lastElementChild
  turns[1].getBoundingClientRect = box(-400, 900)
  part.getBoundingClientRect = box(250, 300)
  await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
  part.getBoundingClientRect = box(312, 362)
  await act(async () => grown())
  check('a picture that loads above the part being read, in its own turn, leaves that part where it was', () => assert.equal(scrollTop, 362))

  // A long message fills the view from above its top, and the next part starts under the view: pictures that
  // settle down there move that part, not what the user reads.
  const long = turns[1].querySelector('.cs-b-user')
  long.getBoundingClientRect = box(-50, 800)
  part.getBoundingClientRect = box(700, 750)
  scrollTop = 300
  await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
  part.getBoundingClientRect = box(760, 810)
  await act(async () => grown())
  check('what moves under the view moves nothing the user reads', () => assert.equal(scrollTop, 300))
  long.getBoundingClientRect = box(10, 860)
  await act(async () => grown())
  check('and the long message is still the place kept', () => assert.equal(scrollTop, 360))

  // At the bottom, the user opens a thought one line longer as a picture above it loads: the thought stays where it
  // was, and the view no longer follows the end while it is open.
  const fold = closing => act(async () => part.dispatchEvent(new dom.window.CustomEvent('cs-b-fold', { bubbles: true, detail: { closing } })))
  scrollTop = 1500
  await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
  part.getBoundingClientRect = box(300, 340)
  await fold(false)
  height = 2020
  part.getBoundingClientRect = box(330, 370)
  await act(async () => grown())
  part.getBoundingClientRect = box(300, 340)
  height = 2100
  await act(async () => grown())
  check('a thought opened at the bottom stays where it was as the conversation grows', () => assert.equal(scrollTop, 1530))

  // Folded again, the view is back at the end and follows it once more.
  await fold(true)
  height = 2030
  await act(async () => grown())
  height = 2100
  await act(async () => grown())
  check('a thought folded again at the bottom follows the end again', () => assert.equal(scrollTop, 2100))

  delete globalThis.IntersectionObserver
  delete globalThis.ResizeObserver
  await view.close()
})
