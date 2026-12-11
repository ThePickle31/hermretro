// The Build player loads a rebuilt game by itself, once the frame running the earlier build kept its battery save.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogJumpMessages, frogPost, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, frameAnswersWait, mount, page, scenario, settle }) => {
  const frog = frogPost({ rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' } })
  const library = game => answered({ games: [{ ...game, session: { storedId: 'st-old' } }], device: { hardwareEnabled: false, skipped: true } })
  const url = 'http://127.0.0.1:4567/tok/fff666fff666/index.html'
  buildScenario({ selected: frog.id })
  scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
  scenario.byMethod['session.resume'] = resumeConversation(frogJumpMessages)
  scenario.games = library(frog)
  scenario.player = answered({ url, romSha256: 'w1', buildId: 'frog-build', title: 'Frog Post' })
  frameAnswersWait()
  const conversation = await mount(page)
  await settle(100)
  const inlineFrame = () => conversation.node.querySelector('.cs-ip iframe')
  await act(async () => { conversation.node.querySelector('.cs-b-pc-go').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()

  const earlier = inlineFrame()
  const flushes = []
  const says = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: earlier.contentWindow, data })) })
  earlier.contentWindow.postMessage = command => command.type === 'flush' && flushes.push(command.id)
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await says({ cs: 'listening', saves: true })
  delete globalThis.getComputedStyle

  scenario.games = library({ ...frog, rom: { sha256: 'w2' }, web: { sha256: 'w2', builtAt: 2200, buildId: 'frog-build-2' } })
  await conversation.rerender()
  check('a rebuilt game waits for the running frame to keep its save', () => {
    assert.ok(inlineFrame() === earlier); assert.equal(flushes.length, 1)
  })
  await says({ cs: 'flushed', id: flushes[0], kept: true })
  scenario.player = answered({ url, romSha256: 'w2', buildId: 'frog-build-2', title: 'Frog Post' })
  await conversation.rerender()
  check('then the new build plays in a new frame', () => { assert.ok(inlineFrame()); assert.ok(inlineFrame() !== earlier) })
  await conversation.close()
})
