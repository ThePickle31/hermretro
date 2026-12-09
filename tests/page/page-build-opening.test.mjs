// A stored conversation opens without showing an empty one first, and its history is not drawn until what it leaves
// open (whether its thoughts show) is answered (page/pages/build/build-page.js, chat/history-answers.js).
import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
  buildScenario({ selected: 'fff666fff666' })
  scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, web: { sha256: 'sha-frog' } })], device: { hardwareEnabled: false, skipped: true } })
  const resumed = Promise.withResolvers()
  const flag = Promise.withResolvers()
  scenario.byMethod['session.resume'] = () => resumed.promise
  scenario.byMethod['config.get'] = () => flag.promise

  const seen = { empty: false, playCard: false, turns: [] }
  const watcher = new dom.window.MutationObserver(() => {
    seen.empty ||= /what to make or change/.test(dom.window.document.body.textContent)
    seen.playCard ||= dom.window.document.querySelector('.cs-b-pc') !== null
    const turn = dom.window.document.querySelector('.cs-b-turn')
    if (turn) seen.turns.push(turn.textContent)
  })
  watcher.observe(dom.window.document.body, { childList: true, subtree: true, characterData: true })

  const view = await mount(page)
  await settle()
  check('a conversation being opened says so from its first frame, never as an empty one with its play card', () => {
    assert.match(view.node.textContent, /Opening the conversation…/)
    assert.equal(seen.empty, false); assert.equal(seen.playCard, false)
  })

  resumed.resolve({ session_id: 'rt-frog', running: false, messages: [
    { role: 'user', content: 'make a frog', timestamp: 1000 },
    { role: 'assistant', reasoning: 'A frog needs a pond.', content: 'Here is a frog.', timestamp: 1010 }] })
  await settle(50)
  check('its history stays undrawn while Hermes has not said whether its thoughts show', () => {
    assert.deepEqual(seen.turns, []); assert.match(view.node.textContent, /Opening the conversation…/)
  })
  flag.resolve({ key: 'show_reasoning', value: '1', scope: 'session' })
  await settle(50)
  check('then it is drawn once, with them', () => {
    assert.ok(seen.turns.length > 0); assert.match(seen.turns[0], /Thought/)
    assert.doesNotMatch(view.node.textContent, /Opening the conversation…/)
  })
  watcher.disconnect()
  await view.close()
})
