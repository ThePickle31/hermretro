// The Build chat's words can be selected and copied inside Hermes Desktop, which turns selection off for its whole
// window (body { user-select: none }) and back on only in its own chat (page/pages/build/transcript/transcript.css.js).
import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

const DESKTOP = 'body { user-select: none; } button { user-select: none; }'

await runScenario(async ({ buildScenario, act, dom, emit, scenario, page, click, settle, typeInto, mount, check, answered, holdTimers }) => {
  holdTimers()
  const desktop = dom.window.document.createElement('style')
  desktop.textContent = DESKTOP
  dom.window.document.head.prepend(desktop)
  buildScenario({ selected: frogPost().id })
  scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' } })], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [
    { role: 'user', content: 'make the frog jump', timestamp: 1000 },
    { role: 'assistant', content: [{ type: 'text', text: 'It jumps now.' }], timestamp: 1001 }] })
  scenario.byMethod['prompt.submit'] = () => ({ ok: true })
  const view = await mount(page)
  await settle()
  const selection = selector => {
    const node = view.node.querySelector(selector)
    return node ? dom.window.getComputedStyle(node).getPropertyValue('user-select') : `no ${selector}`
  }
  const during = async (type, payload) => { await act(async () => { emit({ type, session_id: 'rt-of-st-frog', payload }) }); await settle() }

  await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'which way?')
  await click('Send', view.node.querySelector('.cs-b-comp'))
  await settle()
  await during('clarify.request', { request_id: 'q-1', question: 'How should the frog jump?', choices: ['High', 'Far'] })
  const asking = ['.cs-b-user', '.cs-b-agent', '.cs-b-qt', '.cs-b-card.ask button'].map(selection)
  await during('error', { message: 'provider went away' })
  check('the messages, questions and card text are selectable; their buttons are not', () => {
    assert.deepEqual(asking, ['text', 'text', 'text', 'none'])
    assert.equal(selection('.cs-b-card.bad p'), 'text')
  })
})
