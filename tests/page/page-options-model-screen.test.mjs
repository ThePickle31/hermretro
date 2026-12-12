import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const opus = 'claude-opus-5-5'
const anthropic = models => ({ slug: 'anthropic', name: 'Anthropic', authenticated: true, models,
  capabilities: { [opus]: { reasoning: true, can_disable_reasoning: false }, 'claude-haiku-5-5': { reasoning: false } } })
const codex = models => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models,
  capabilities: { 'gpt-6.2-sol': { fast: true, reasoning: true }, 'gpt-5-mini': { reasoning: true } } })

await runScenario(async ({ act, dom, scenario, buildScenario, render, check, answered, complete, settle, typeInto, holdTimers }) => {
  holdTimers()
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, hardware_enabled: false, live_player: true })
  scenario.games = answered({ games: [], pending: [] })
  scenario.storage.buildModel = { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'none' }
  const offer = providers => { scenario.models = answered({ model: opus, provider: 'anthropic', providers }) }
  offer([anthropic([opus, 'claude-haiku-5-5']), codex(['gpt-6.2-sol', 'gpt-5-mini'])])
  const creates = []
  scenario.byMethod['session.create'] = params => {
    creates.push(params)
    return { session_id: `rt-${creates.length}`, stored_session_id: `st-${creates.length}`, info: { model: params.model, provider: params.provider }, messages: [] }
  }
  scenario.byMethod['plugin.hermretro.build'] = { ok: true }
  scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
  let scrolled = 0
  dom.window.HTMLElement.prototype.scrollIntoView = () => { scrolled += 1 }
  await render()
  await settle()

  const doc = dom.window.document
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
  const title = () => doc.querySelector('.cs-opt h2').textContent
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }
  const clickOn = async node => {
    await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    await settle()
  }
  const label = text => [...doc.querySelectorAll('.cs-opt-row b')].find(node => node.textContent === text)

  await clickOn(doc.querySelector('.cs-b-new .cs-b-mp-chip'))
  await clickOn(doc.querySelector('.cs-b-mp-rail [aria-label="Anthropic"]'))
  await clickOn(doc.querySelector(`.cs-b-mp-row[title="${opus} · Anthropic"]`))
  check('New Game\'s own picker drops a carried effort the next model rejects', () => {
    assert.equal(scenario.storage.buildModel.model, opus)
    assert.ok(!('effort' in scenario.storage.buildModel))
  })
  scenario.storage.buildModel = { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'none' }
  await render()

  await clickOn(doc.querySelector('.cs-opt-gear'))
  check('a saved Off shows for a model that can turn reasoning off', () => assert.ok(rows().includes('Effort: Off')))

  await press('ArrowDown')
  await press('ArrowDown')
  await press('Enter')
  await press('ArrowUp')
  await press('ArrowUp')
  await press('Enter')
  check('a model that cannot turn reasoning off drops the carried Off', () => {
    assert.ok(rows().includes('Model: Claude Opus 5.5'))
    assert.ok(rows().includes('Effort: Default'))
    assert.ok(!('effort' in scenario.storage.buildModel))
  })
  await press('ArrowDown')
  const seen = []
  for (let i = 0; i < 8; i++) {
    await press('ArrowRight')
    seen.push(rows()[2])
  }
  check('its Effort never offers Off', () => assert.ok(!seen.includes('Effort: Off'), seen.join(', ')))

  await press('ArrowUp')
  await press('Enter')
  await press('ArrowDown')
  await press('Enter')
  check('a model with a fixed effort drops the chosen effort too', () => {
    assert.ok(rows().includes('Model: Claude Haiku 5.5'))
    assert.ok(rows().includes('Effort: Default'))
    assert.ok(!('effort' in scenario.storage.buildModel))
  })

  await press('Enter')
  await press('ArrowDown')
  check('the Model screen starts on the current model and moves', () => assert.equal(current(), 'GPT-6.2 Sol'))
  offer([anthropic(['claude-sonnet-5-5', opus, 'claude-haiku-5-5']), codex(['gpt-6.2-sol', 'gpt-5-mini'])])
  await render()
  check('a refreshed list with a model above keeps the cursor on the same model', () => assert.equal(current(), 'GPT-6.2 Sol'))
  offer([anthropic(['claude-sonnet-5-5', opus, 'claude-haiku-5-5']), codex(['gpt-5-mini'])])
  await render()
  check('a refreshed list without that model puts the cursor on a row that is there', () => assert.equal(current(), 'Claude Sonnet 5.5'))
  check('the cursor never scrolls anything but the list', () => assert.equal(scrolled, 0))
  check('a row is one line of a fixed height, so the list shows whole rows', () => {
    const row = dom.window.getComputedStyle(doc.querySelector('.cs-opt-row'))
    assert.equal(row.getPropertyValue('height'), '41px')
    assert.equal(row.getPropertyValue('white-space'), 'nowrap')
    assert.equal(dom.window.getComputedStyle(doc.querySelector('.cs-opt-row b')).getPropertyValue('text-overflow'), 'ellipsis')
  })
  check('model rows declare their model column as minmax(50%, 1fr)', () => {
    const columns = dom.window.getComputedStyle(doc.querySelector('.cs-opt-row.pick')).getPropertyValue('grid-template-columns')
    assert.match(columns, /minmax\(50%,\s*1fr\)/)
  })
  await press('Escape')

  await clickOn(label('Model'))
  check('a click anywhere on the Model row opens its screen', () => assert.equal(title(), 'Options › Model'))
  await press('Escape')

  const tab = [...doc.querySelectorAll('.cs-opt-tabs button')].find(button => button.textContent === 'Game')
  tab.focus()
  await clickOn(tab)
  await press('ArrowDown')
  await press('ArrowDown')
  await press('Enter')
  check('after a click on a tab, the arrows bring the focus back so Enter opens the row', () => assert.equal(title(), 'Options › Model'))
  await press('Escape')
  await press('Escape')

  await typeInto(doc.querySelector('textarea[aria-label="Your game idea"]'), 'a moth game')
  await clickOn(doc.querySelector('.cs-b-new .cs-b-send'))
  check('the next chat is made without the dropped effort', () => {
    assert.equal(creates.at(-1).model, 'claude-haiku-5-5')
    assert.ok(!('reasoning_effort' in creates.at(-1)))
  })
})
