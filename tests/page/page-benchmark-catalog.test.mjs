import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, complete, dom, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const FULL = ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol']
  const SHORT = ['gpt-6.1-sol']
  const gated = { provider: 'openai-codex', model: 'gpt-6.2-sol' }
  const again = new Map()
  const realSetInterval = globalThis.setInterval
  const realClearInterval = globalThis.clearInterval
  let listed = SHORT
  let total = null
  let reads = 0
  let next = 2_000_000
  let ahead = 0
  const realNow = Date.now

  Date.now = () => realNow() + ahead

  globalThis.setInterval = (fn, ms, ...args) => {
    if (ms !== 5_000) return realSetInterval(fn, ms, ...args)
    next += 1; again.set(next, fn); return next
  }
  globalThis.clearInterval = id => (again.delete(id) ? undefined : realClearInterval(id))

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => {
    reads += 1
    return { model: 'gpt-6.1-sol', provider: 'openai-codex', providers: [
      { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: total ?? listed.length, models: listed }] }
  }
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a racing game.', models: [gated], effort: 'high' } })

  const pill = () => document.querySelector('.cs-bm-box > .cs-bm-foot button[aria-haspopup="dialog"]')
  const sheet = () => document.querySelector('.cs-bm-sheet')
  const rows = () => [...sheet().querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' · ')[0])
  const head = () => sheet().querySelector('.cs-b-mp-head').textContent
  const marked = () => Boolean(sheet().querySelector('.cs-bm-chip [aria-label="Not available"]'))
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const askAgain = async () => {
    const due = [...again.values()]
    const before = reads

    ahead += 5_000
    await act(async () => { for (const run of due) run() })
    await until('the catalog was read again', () => reads > before)
    await settle()
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup and the catalog are read', () => Boolean(pill()) && reads === 1)
  await act(async () => { pill().click() })
  await until('the lineup is open', () => Boolean(sheet()) && rows().length > 0)
  check('the first answer is shown as it came and is asked again', () => {
    assert.deepEqual(rows(), SHORT)
    assert.ok(marked())
    assert.ok(again.size > 0)
  })

  listed = FULL
  await askAgain()
  check('the second answer brings the models the first one left out, and is not asked again', () => {
    assert.deepEqual(rows(), FULL)
    assert.equal(head(), 'ChatGPT or Codex Subscription· 3 models')
    assert.ok(!marked())
    assert.equal(reads, 2)
    assert.equal(again.size, 0)
  })

  const readNow = async () => {
    const before = reads

    await act(async () => { await scenario.queryClient.invalidateQueries({ predicate: query => query.queryKey[1] === 'benchmarkModels' }) })
    await until('the catalog was read', () => reads > before)
    await settle()
  }

  listed = SHORT
  await readNow()
  check('a later answer that leaves models out keeps them listed until it is asked again', () => {
    assert.deepEqual(rows(), FULL)
    assert.equal(head(), 'ChatGPT or Codex Subscription· 3 models')
    assert.ok(!marked())
    assert.ok(again.size > 0)
  })

  await readNow()
  check('a read before the five seconds are over keeps them too, and the answer is still asked again', () => {
    assert.deepEqual(rows(), FULL)
    assert.ok(!marked())
    assert.equal(reads, 4)
    assert.ok(again.size > 0)
  })

  await askAgain()
  check('models the second answer leaves out too are gone', () => {
    assert.deepEqual(rows(), SHORT)
    assert.ok(marked())
    assert.equal(reads, 5)
    assert.equal(again.size, 0)
  })

  listed = [...SHORT, 'gpt-5.6-sol']
  await readNow()
  await askAgain()
  listed = SHORT
  total = 2
  await readNow()
  check('an answer that lists only some of its models keeps the others listed and rules no model out', () => {
    assert.deepEqual(rows(), [...SHORT, 'gpt-5.6-sol'])
    assert.equal(head(), 'ChatGPT or Codex Subscription· 2 models')
    assert.ok(!marked())
  })

  listed = []
  await readNow()
  await askAgain()
  await askAgain()
  check('a provider that lists none of the models it reports rules no model out either', () => {
    assert.equal(again.size, 0)
    assert.ok(!marked())
  })
}, { liveQueries: ['benchmark', 'benchmarkModels'] })
