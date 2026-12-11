import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SETTING = 'plugin.hermretro.plugin_setting'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto, holdTimers }) => {
  holdTimers()
  buildScenario({ selected: 'new' })
  const withStatus = extra => { scenario.status = answered({ ...complete, hardware_enabled: false, ...extra }) }
  withStatus({ live_player: false })
  scenario.games = answered({ games: [], pending: [] })
  scenario.models = answered({ model: 'claude-opus-5-5', provider: 'anthropic', providers: [
    { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-opus-5-5', 'claude-haiku-5-5'],
      capabilities: { 'claude-opus-5-5': { reasoning: true, can_disable_reasoning: false } } },
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol', 'gpt-5-mini'],
      capabilities: { 'gpt-6.2-sol': { fast: true, reasoning: true }, 'gpt-5-mini': { reasoning: true } } },
    { slug: 'gone', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
  const calls = []
  scenario.byMethod['session.create'] = params => {
    calls.push(['create', params])
    return { session_id: `rt-new-${calls.length}`, stored_session_id: `st-new-${calls.length}`, info: { model: params.model, provider: params.provider }, messages: [] }
  }
  scenario.byMethod['plugin.hermretro.build'] = params => { calls.push(['build', params]); return { ok: true } }
  scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
  await render()
  await settle()

  const doc = dom.window.document
  const menu = () => doc.querySelector('.cs-opt-box')
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
  const title = () => doc.querySelector('.cs-opt h2').textContent
  const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }
  const gear = async () => { await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
  const mode = () => doc.querySelector('.cs-b-opts [aria-checked="true"]')?.dataset.mode ?? null
  const chip = () => doc.querySelector('.cs-b-new .cs-b-mp-chip').textContent

  check('New Game starts with Build it when nothing is saved', () => assert.equal(mode(), 'build'))

  await gear()
  await settle()
  check('Game is the first tab: Start with, Model, Effort and Playable copy, with Hermes\'s default model shown but not saved', () => {
    assert.equal(doc.querySelector('.cs-opt-tabs [aria-selected="true"]').textContent, 'Game')
    assert.deepEqual(rows(), ['Start with: Build it', 'Model: Claude Opus 5.5', 'Effort: Default', 'Playable copy: Off'])
    assert.equal(current(), null)
    assert.deepEqual(hints(), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
    assert.equal(scenario.storage.buildModel, undefined)
  })

  await act(async () => { [...doc.querySelectorAll('.cs-opt-row b')].find(label => label.textContent === 'Model').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('a click on the Model row opens its screen', () => assert.equal(title(), 'Options › Model'))
  await press('Escape')
  check('and Esc comes back to the row that was clicked', () => {
    assert.equal(title(), 'Options')
    assert.equal(current(), 'Model')
  })
  await press('ArrowUp')
  await act(async () => { [...doc.querySelectorAll('.cs-opt-row')].find(row => row.querySelector('b').textContent === 'Model').querySelector('button').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
  await settle()
  await press('Escape')
  check('a click on the Model row\'s ▶ also leaves the cursor on Model', () => {
    assert.equal(title(), 'Options')
    assert.equal(current(), 'Model')
  })
  await press('ArrowUp')

  await press('ArrowRight')
  check('Start with is saved, and the untouched New Game follows it', () => {
    assert.equal(scenario.storage.buildStartWith, 'plan')
    assert.ok(rows().includes('Start with: Plan first'))
  })

  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowRight')
  check('Effort steps over the levels the model allows and saves the default for new chats', () => {
    assert.ok(rows().includes('Effort: Minimal'), 'no Off for a model that cannot turn reasoning off')
    assert.deepEqual(scenario.storage.buildModel, { model: 'claude-opus-5-5', provider: 'anthropic', effort: 'minimal' })
  })

  await press('ArrowLeft')
  check('Default stays in the cycle, and choosing it clears the saved effort', () => {
    assert.ok(rows().includes('Effort: Default'))
    assert.deepEqual(scenario.storage.buildModel, { model: 'claude-opus-5-5', provider: 'anthropic' })
  })
  await press('ArrowRight')

  await press('ArrowUp')
  await press('Enter')
  check('Enter on Model opens its own screen with every signed-in model and the current one marked', () => {
    assert.equal(title(), 'Options › Model')
    assert.equal(doc.querySelector('.cs-opt h2 em').textContent, 'Options › ')
    assert.ok(doc.querySelector('.cs-opt-tabs') === null, 'no tabs')
    assert.deepEqual(rows(), ['Claude Opus 5.5: ✓ Anthropic', 'Claude Haiku 5.5: Anthropic', 'GPT-6.2 Sol: ChatGPT or Codex Subscription', 'GPT-5 Mini: ChatGPT or Codex Subscription'])
    assert.equal(current(), 'Claude Opus 5.5')
    assert.deepEqual(hints(), ['↑↓Move', '↵Choose', 'EscBack'])
    assert.ok(menu().contains(doc.activeElement))
  })

  await press('ArrowDown')
  await press('ArrowUp')
  await press('ArrowUp')
  await press('ArrowDown')
  await press('ArrowDown')
  check('the arrows move over the models', () => assert.equal(current(), 'GPT-6.2 Sol'))

  await press('Escape')
  check('Esc goes back to the Game tab without changing the model', () => {
    assert.equal(title(), 'Options')
    assert.equal(current(), 'Model')
    assert.ok(rows().includes('Model: Claude Opus 5.5'))
    assert.equal(scenario.storage.buildModel.model, 'claude-opus-5-5')
  })

  await press('Enter')
  await press('ArrowDown')
  await press('ArrowDown')
  await press('Enter')
  check('Enter picks a model and goes back, and Fast shows for a model that offers it', () => {
    assert.equal(title(), 'Options')
    assert.equal(current(), 'Model')
    assert.deepEqual(rows(), ['Start with: Plan first', 'Model: GPT-6.2 Sol', 'Effort: Minimal', 'Fast: Off', 'Playable copy: Off'])
    assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'minimal' })
    assert.ok(menu().contains(doc.activeElement))
  })

  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowRight')
  check('Fast is saved with the default', () => {
    assert.ok(rows().includes('Fast: On'))
    assert.equal(scenario.storage.buildModel.fast, true)
  })

  await act(async () => { menu().querySelector('button[aria-label="GPT-6.2 Sol"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
  await settle()
  check('a click on the model\'s arrow opens the screen too, with the picked model marked', () => {
    assert.equal(title(), 'Options › Model')
    assert.equal(current(), null)
    assert.ok(rows().includes('GPT-6.2 Sol: ✓ ChatGPT or Codex Subscription'))
  })
  await act(async () => { [...doc.querySelectorAll('.cs-opt-row')].find(row => row.textContent.includes('GPT-5 Mini')).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('a click on a model picks it; Fast is hidden and turned off for a model without it', () => {
    assert.equal(title(), 'Options')
    assert.deepEqual(rows(), ['Start with: Plan first', 'Model: GPT-5 Mini', 'Effort: Minimal', 'Playable copy: Off'])
    assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-5-mini', provider: 'openai-codex', effort: 'minimal', fast: false })
  })

  const playable = () => doc.querySelectorAll('.cs-opt-row')[3]
  scenario.status = { isPending: true, isFetching: true, data: undefined }
  await render()
  check('before the status arrives Playable copy shows nothing and cannot change', () => {
    assert.equal(rows()[3], 'Playable copy: ')
    assert.equal(playable().querySelectorAll('button').length, 0)
  })
  withStatus({ live_player: false })
  await render()

  scenario.byMethod[SETTING] = { ok: true, settings: { live_player: true } }
  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowRight')
  check('Playable copy writes the live_player setting', () => {
    assert.equal(current(), 'Playable copy')
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'live_player', value: true })
    assert.ok(rows().includes('Playable copy: On'))
  })

  await press('Escape')
  await settle()
  check('New Game shows the saved Start with and the default model picked in Options', () => {
    assert.ok(menu() === null)
    assert.equal(mode(), 'plan')
    assert.match(chip(), /GPT-5 Mini/)
    assert.match(chip(), /Minimal/)
  })

  await click('Build it', doc.querySelector('.cs-b-opts'))
  await typeInto(doc.querySelector('textarea[aria-label="Your game idea"]'), 'a lighthouse game')
  await act(async () => { doc.querySelector('.cs-b-new .cs-b-send').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('the game starts the way it was chosen, on the default model', () => {
    assert.deepEqual(calls.find(([step]) => step === 'build')[1].plan, false)
    assert.equal(calls[0][1].model, 'gpt-5-mini')
  })

  await act(async () => { doc.querySelector('.cs-b-sw').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await act(async () => { doc.querySelector('.cs-b-sw-pop .cs-b-sw-new').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('after a start New Game goes back to the saved Start with', () => {
    assert.equal(mode(), 'plan')
    assert.equal(doc.querySelector('textarea[aria-label="Your game idea"]').value, '')
  })
})
