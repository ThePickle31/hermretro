import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, mount, page, scenario, settle }) => {
  const first = { model: 'gpt-6.2-sol', provider: 'openai-codex' }
  const second = { model: 'claude-opus-5-5', provider: 'anthropic' }
  const catalog = pick => answered({ ...pick, providers: [{ slug: pick.provider, name: pick.provider, authenticated: true, models: [pick.model] }] })

  buildScenario({ selected: 'new' })
  scenario.games = answered({ games: [], pending: [] })
  scenario.connectionId = 'first'
  scenario.models = queryKey => catalog(queryKey.includes('second') ? second : first)

  const view = await mount(page)
  await settle()
  const chip = () => view.node.querySelector('.cs-b-mp-chip').textContent

  check('New Game lists the models of the gateway the app is on', () => {
    assert.match(chip(), /GPT-6\.2 Sol/)
  })

  await act(async () => { scenario.connectionId = 'second' })
  await settle()
  check('and those of another gateway once the app is on that one', () => {
    assert.match(chip(), /Claude Opus 5\.5/)
  })
})
