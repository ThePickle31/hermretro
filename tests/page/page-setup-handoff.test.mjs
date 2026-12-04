// From setup to the first game: onboarding's last screen hands the idea to Build's New Game box (unsent, with Build it
// or Plan first kept), the box keeps it across pages, a missing model provider is said with where to fix it, the
// opt-in demo during the install, and the hardware settings link aimed at the hermretro profile.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, createRoot, dom, host, mount, scenario, page, root, render, shows, heading, click, tab, currentTab, settle, button, typeInto, check, answered, status, doctor, installAnswer, complete, cli }) => {
  const doc = dom.window.document
  const sent = () => scenario.calls.filter(call => call[1] === 'session.create' || call[1] === 'prompt.submit' || call[0] === 'newChat' || call[0] === 'insert')

  scenario.status = answered(status()); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'done', fraction: 1 })
  scenario.ambient = complete; scenario.routes = []; scenario.byProfile = {}
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.models = answered({ provider: 'openai-codex', model: 'gpt-x', providers: [{ slug: 'openai-codex', name: 'ChatGPT', authenticated: true, models: ['gpt-x'] }] })
  scenario.storage = { page: 'build', buildSelected: 'new', buildNewGame: { idea: 'a frog who delivers mail', plan: true } }
  await render()
  const box = () => doc.querySelector('.cs-b-new textarea')
  check('New Game opens the saved draft without sending anything', () => { assert.equal(sent().length, 0) })
  await typeInto(box(), 'a frog who delivers mail across a flooded town, with boats')
  await tab('Games'); await tab('Build')
  check('leaving Build and coming back keeps the draft', () => {
    assert.equal(box().value, 'a frog who delivers mail across a flooded town, with boats')
  })

  // The hermretro profile lists providers, none signed in: say so, with the way there (no model is called to find out).
  scenario.models = answered({ providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] })
  await render()
  check('no signed-in provider: a notice names the hermretro profile and keeps the idea', () => {
    const notice = doc.querySelector('.cs-b-provider')
    assert.ok(notice, 'the provider notice')
    assert.match(notice.textContent, /No model provider is signed in for the hermretro profile yet\./)
    assert.match(notice.textContent, /Your idea stays here until you send it/)
    assert.match(notice.textContent, /check that \u201cApplies to\u201d is hermretro/, 'Settings keep the last Applies to choice, on any profile')
    assert.equal(box().value, 'a frog who delivers mail across a flooded town, with boats')
  })
  scenario.models = { data: { providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] }, isFetching: true }
  await render()
  check('while the providers are asked again (back from Settings), the earlier answer is not shown', () => {
    assert.ok(!doc.querySelector('.cs-b-provider'))
  })
  scenario.models = answered({ providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] })
  await render()
  scenario.navigations.length = 0
  await click('Open provider settings', doc.querySelector('.cs-b-provider'))
  check('Open provider settings goes to Settings › Providers', () => {
    assert.deepEqual(scenario.navigations, ['/settings?tab=providers'])
  })

  // Sending is the user's own press, through New Game's normal start.
  scenario.models = answered({ provider: 'openai-codex', model: 'gpt-x', providers: [{ slug: 'openai-codex', name: 'ChatGPT', authenticated: true, models: ['gpt-x'] }] })
  const builds = []
  const submits = []
  scenario.byMethod['session.create'] = () => ({ session_id: 'rt-first', stored_session_id: 'st-first', info: { model: 'gpt-x', provider: 'openai-codex' }, messages: [] })
  scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = params => { builds.push(params); return { ok: true } }
  await render()
  await click('Plan first', doc.querySelector('.cs-b-new'))
  await act(async () => { doc.querySelector('.cs-b-new .cs-b-send').click() })
  await settle()
  check('send starts a planning New Game with the words as written, then the kept draft is cleared', () => {
    assert.deepEqual(builds.at(-1), { action: 'start', stored: 'st-first', name: null, plan: true })
    assert.equal(submits.at(-1).text, 'a frog who delivers mail across a flooded town, with boats')
    assert.equal(scenario.storage.buildNewGame, null)
  })

  // A failed start keeps the draft.
  scenario.storage.buildSelected = 'new'
  scenario.byMethod['session.create'] = () => { throw new Error('gateway is restarting') }
  const second = doc.createElement('div'); doc.body.appendChild(second)
  const secondRoot = createRoot(second)
  await act(async () => { root.render(null); secondRoot.render(page.render()) })
  await typeInto(second.querySelector('.cs-b-new textarea'), 'a moth who collects lamps')
  await act(async () => { second.querySelector('.cs-b-new .cs-b-send').click() })
  await settle()
  check('a start that fails keeps the idea in the box and in storage', () => {
    assert.match(scenario.notices.at(-1).message, /Could not start the conversation: gateway is restarting/)
    assert.equal(second.querySelector('.cs-b-new textarea').value, 'a moth who collects lamps')
    assert.deepEqual(scenario.storage.buildNewGame, { idea: 'a moth who collects lamps', plan: false })
  })
  // Hermes opened the conversation but refused its first message: the game did not start, so the idea stays too.
  scenario.byMethod['session.create'] = () => ({ session_id: 'rt-refused', stored_session_id: 'st-refused', info: { model: 'gpt-x', provider: 'openai-codex' }, messages: [] })
  scenario.byMethod['prompt.submit'] = () => { throw new Error('the gateway refused the turn') }
  await act(async () => { second.querySelector('.cs-b-new .cs-b-send').click() })
  await settle()
  check('a first message Hermes refused keeps the idea in the box and in storage, and the start is undone', () => {
    assert.match(scenario.notices.at(-1).message, /Could not start the conversation: Hermes did not take the first message/)
    assert.equal(second.querySelector('.cs-b-new textarea').value, 'a moth who collects lamps')
    assert.deepEqual(scenario.storage.buildNewGame, { idea: 'a moth who collects lamps', plan: false })
    assert.deepEqual(builds.at(-1), { action: 'cancel', stored: 'st-refused' })
  })
  await act(async () => { secondRoot.unmount() }); second.remove()
  delete scenario.byMethod['session.create']; delete scenario.byMethod['prompt.submit']; delete scenario.byMethod['plugin.hermretro.build']

  await act(async () => { root.unmount() })
})
