import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const ANTHROPIC = { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-opus-5-5', 'claude-haiku-5-5'] }
const CODEX = { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol', 'gpt-5-mini'] }

await runScenario(async ({ act, dom, scenario, buildScenario, render, check, answered, settle }) => {
  buildScenario({ selected: 'new' })
  scenario.games = answered({ games: [], pending: [] })
  scenario.storage.buildModel = { model: 'gpt-5-mini', provider: 'openai-codex' }
  await render()

  const doc = dom.window.document
  const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
  const labels = () => [...doc.querySelectorAll('.cs-opt-row b')].map(label => label.textContent)
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }
  const reopen = async () => {
    await press('Escape')
    await press('Enter')
  }
  const answer = async providers => {
    scenario.models = answered({ model: 'claude-opus-5-5', provider: 'anthropic', providers })
    await render()
    await settle()
  }

  await act(async () => { doc.querySelector('.cs-b-new .cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('New Game\'s Effort waits for the models', () => {
    const levels = [...doc.querySelectorAll('.cs-b-mp-levels button')]
    assert.ok(levels.length > 0)
    assert.ok(levels.every(level => level.disabled))
  })
  await act(async () => { doc.querySelector('.cs-b-new .cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })

  await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowRight')
  check('the Effort row waits for the models too, and saves nothing meanwhile', () => {
    const row = [...doc.querySelectorAll('.cs-opt-row')].find(item => item.querySelector('b').textContent === 'Effort')
    assert.equal(row.querySelector('span').textContent, '')
    assert.equal(row.querySelectorAll('button').length, 0)
    assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-5-mini', provider: 'openai-codex' })
  })
  await press('ArrowUp')
  await press('Enter')
  check('the Model screen opens empty while the models load, and the arrows leave its cursor alone', () => {
    assert.equal(doc.querySelector('.cs-opt h2').textContent, 'Options › Model')
    assert.deepEqual(labels(), [])
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['EscBack'], 'nowhere to move, nothing to choose')
  })
  await press('ArrowDown')
  await press('ArrowUp')

  await answer([ANTHROPIC, CODEX])
  check('models that arrive after it opened put the cursor on the current one', () => {
    assert.equal(labels().length, 4)
    assert.equal(current(), 'GPT-5 Mini')
  })

  delete scenario.models
  await reopen()
  await answer([ANTHROPIC])
  check('a list without the current model starts at its first row', () => assert.equal(current(), 'Claude Opus 5.5'))
  await press('ArrowDown')
  await answer([ANTHROPIC, CODEX])
  check('once the cursor was moved, models that arrive later leave it where it is', () => assert.equal(current(), 'Claude Haiku 5.5'))
})
