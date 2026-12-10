import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, mount, page, scenario, settle }) => {
  const MODELS = { first: 'gpt-6.2-sol', second: 'gpt-6.1-sol' }
  const asked = []

  buildScenario({ selected: 'new' })
  scenario.games = answered({ games: [], pending: [] })
  scenario.connectionId = 'first'
  scenario.byMethod['model.options'] = () => {
    const model = MODELS[scenario.connectionId]

    asked.push(scenario.connectionId)

    return { model, provider: 'openai-codex', providers: [{ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: [model] }] }
  }

  const view = await mount(page)
  const rows = () => [...view.node.querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' \u00b7 ')[0])
  const listing = async models => {
    for (let turn = 0; turn < 100 && rows().join() !== models.join(); turn++) await settle()

    return rows()
  }
  const moveTo = id => act(async () => { scenario.connectionId = id })
  const kept = id => scenario.queryClient.getQueryCache().findAll().find(query => query.queryKey[1] === 'models' && query.queryKey[2] === id)

  await settle()
  await act(async () => view.node.querySelector('.cs-b-mp-chip').click())
  const onFirst = await listing([MODELS.first])
  check('New Game lists the models of the gateway the app is on', () => {
    assert.deepEqual(onFirst, [MODELS.first])
  })

  await moveTo('second')
  const onSecond = await listing([MODELS.second])
  check('and those of another gateway once the app is on that one', () => {
    assert.deepEqual(onSecond, [MODELS.second])
  })

  const before = asked.length
  await act(async () => { await kept('first').fetch().catch(() => {}) })
  await moveTo('first')
  const back = await listing([MODELS.first])
  check('a read for the gateway the app has left is not sent to the one it is on', () => {
    assert.equal(asked.length, before)
    assert.deepEqual(back, [MODELS.first])
  })
}, { liveQueries: ['models'] })
