// A stored conversation opens without showing an empty one first, and its history is drawn once what it leaves open
// (whether its thoughts show) has been asked (page/pages/build/build-page.js, chat/history-answers.js).
import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
  buildScenario({ selected: 'fff666fff666' })
  scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' } })], device: { hardwareEnabled: false, skipped: true } })
  const resumed = Promise.withResolvers()
  scenario.byMethod['session.resume'] = () => resumed.promise
  let flagReads = 0
  scenario.byMethod['config.get'] = () => { flagReads++; return { key: 'show_reasoning', value: '1', scope: 'session' } }

  const drawn = []
  let readsWhenDrawn = null
  const watcher = new dom.window.MutationObserver(() => {
    drawn.push(dom.window.document.body.textContent)
    if (readsWhenDrawn === null && dom.window.document.querySelector('.cs-b-turn')) readsWhenDrawn = flagReads
  })
  watcher.observe(dom.window.document.body, { childList: true, subtree: true, characterData: true })

  const view = await mount(page)
  await settle()
  check('a conversation being opened says so from its first frame, never as an empty one', () => {
    assert.match(view.node.textContent, /Opening the conversation…/)
    assert.ok(drawn.length > 0); assert.ok(!drawn.some(text => /what to make or change/.test(text)), 'the empty conversation was drawn first')
    assert.ok(view.node.querySelector('.cs-b-pc') === null, 'a play card before the conversation')
  })

  resumed.resolve({ session_id: 'rt-frog', running: false, messages: [
    { role: 'user', content: 'make a frog', timestamp: 1000 },
    { role: 'assistant', reasoning: 'A frog needs a pond.', content: 'Here is a frog.', timestamp: 1010 }] })
  await settle(50)
  check('its history is drawn after Hermes said whether its thoughts show, with them', () => {
    assert.equal(readsWhenDrawn, 1); assert.equal(flagReads, 1)
    assert.match(view.node.querySelector('.cs-b-turn').textContent, /Thought/)
  })
  watcher.disconnect()
  await view.close()
})
