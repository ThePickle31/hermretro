// The Benchmark page while an update is under way: the page is the new one, the gateway still the release before
// the models (its store holds a version 1 setup: the prompt and its text). The page offers the prompt alone; once
// the new gateway answers, what was typed is still there and the models can be picked and saved.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, page, scenario, settle, tab, typeInto } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  // What the store's files hold; each gateway answers and writes them its own way.
  const disk = { prompt: null, text: 'Make a racing game.', models: null, effort: null }
  const sent = []
  let updated = false

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 1, models: ['claude-opus-5-5[1m]'] }] })
  const setup = () => updated
    ? { prompt: disk.prompt, text: disk.text, models: disk.models ?? [], effort: disk.effort ?? 'high' }
    : { prompt: disk.prompt, text: disk.text }
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], ...(updated ? { lineups: [] } : {}), setup: setup() })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => {
    const { store, ...groups } = params
    sent.push(groups)
    // The release before the models takes the prompt and its text, always both.
    if (!updated && typeof groups.text !== 'string') return { ok: false, code: 'INVALID', error: 'A prompt is at most 8,000 characters.' }
    Object.assign(disk, updated ? groups : { prompt: groups.prompt, text: groups.text })
    return { ok: true, setup: setup() }
  }
  const clock = holdTimers(500)
  const text = () => document.querySelector('.cs-bm-prompt textarea')
  const pill = () => document.querySelector('.cs-bm-box > .cs-bm-foot button[aria-haspopup="dialog"]')
  const sheet = () => document.querySelector('.cs-bm-sheet')
  const refetch = async () => { await act(async () => { await scenario.queryClient.refetchQueries() }); await settle() }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await settle()
  check('a gateway from before the models gets the prompt box alone', () => {
    assert.equal(text().value, 'Make a racing game.')
    assert.ok(!pill())
  })
  await typeInto(text(), 'Typed during the update.')
  await clock.fire()
  check('and is sent the prompt and its text, nothing it does not know', () => {
    assert.deepEqual(sent, [{ prompt: null, text: 'Typed during the update.' }])
    assert.equal(disk.text, 'Typed during the update.')
  })

  updated = true
  await refetch()
  check('once the new gateway answers, what was typed is there and the models can be added', () => {
    assert.equal(text().value, 'Typed during the update.')
    assert.match(pill().textContent, /^Add models$/)
  })
  sent.length = 0
  await click('Add models')
  check('the lineup opens empty', () => assert.equal(sheet().querySelectorAll('.cs-bm-chip').length, 0))
  for (let turn = 0; turn < 100 && !sheet().querySelector('.cs-b-mp-row'); turn++) await settle()
  await act(async () => { sheet().querySelector('.cs-b-mp-row').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await clock.fire()
  check('a model picked now is saved, alone', () => {
    assert.deepEqual(sent, [{ models: [{ provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }] }])
    assert.equal(disk.text, 'Typed during the update.')
  })
}, { liveQueries: ['benchmark', 'benchmarkModels'] })
