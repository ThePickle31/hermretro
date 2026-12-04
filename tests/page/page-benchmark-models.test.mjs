// The Benchmark page's models: the lineup's chips, the panel that adds models from the bound backend's catalog, the
// effort, the lineups saved by name, saves that name only the group edited, a gateway from before the models, a
// read that brings another window's edit, and saved lineups that cannot be read.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, page, scenario, settle, tab, typeInto, button } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const sol = { provider: 'openai-codex', model: 'gpt-6.1-sol' }
  const retired = { provider: 'claude-sub', model: 'claude-2-retired' }
  const flagships = { id: 'f'.repeat(16), name: 'Flagships', models: [opus, sol], updated: 1 }
  const backend = {
    store: 'store-1', prompts: [], lineups: [flagships],
    setup: { prompt: null, text: 'Make a racing game.', models: [opus, retired], effort: 'high' }
  }
  const sent = { setup: [], lineup: [], remove: [] }
  let before = false // the gateway of the release before the models, still running: its read, its saves

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 2, models: ['claude-opus-5-5[1m]', 'claude-sonnet-5-5[1m]'] },
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: 1, models: ['gpt-6.1-sol'] },
    { slug: 'custom', name: 'Custom endpoint', authenticated: true, models: ['whatever'] },
    { slug: 'off', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
  scenario.byMethod[rpc('benchmark')] = () => before
    ? { ok: true, store: backend.store, prompts: backend.prompts, setup: { prompt: backend.setup.prompt, text: backend.setup.text } }
    : { ok: true, store: backend.store, prompts: backend.prompts, lineups: backend.lineups, setup: backend.setup }
  scenario.byMethod[rpc('benchmark_setup_save')] = params => {
    const { store, ...groups } = params
    sent.setup.push(groups)
    if (before) {
      // It knows the prompt and its text alone, and refuses a save without a text.
      if (typeof groups.text !== 'string') return { ok: false, code: 'INVALID', error: 'A prompt is at most 8,000 characters.' }
      backend.setup = { ...backend.setup, prompt: groups.prompt, text: groups.text }
      return { ok: true, setup: { prompt: groups.prompt, text: groups.text } }
    }
    backend.setup = { models: [], effort: 'high', ...backend.setup, ...groups }
    return { ok: true, setup: backend.setup }
  }
  scenario.byMethod[rpc('benchmark_lineup_save')] = params => {
    sent.lineup.push(params)
    const saved = { id: params.id ?? 'e'.repeat(16), name: params.name, models: params.models, updated: 2 }
    backend.lineups = [...backend.lineups.filter(lineup => lineup.id !== saved.id), saved]
    return { ok: true, lineups: backend.lineups, lineup: saved.id }
  }
  scenario.byMethod[rpc('benchmark_lineup_delete')] = params => {
    sent.remove.push(params)
    backend.lineups = backend.lineups.filter(lineup => lineup.id !== params.id)
    return { ok: true, lineups: backend.lineups }
  }
  const clock = holdTimers(500)
  const box = () => document.querySelector('.cs-bm-models')
  const chips = () => [...box().querySelectorAll('.cs-bm-chip')].map(node => node.querySelector('.cs-bm-chip-name').textContent)
  const picker = () => box().querySelector('select')
  const effort = () => box().querySelector('[role="radio"][aria-checked="true"]').textContent
  const row = name => [...box().querySelectorAll('.cs-b-mp-row')].find(node => node.textContent.includes(name))
  const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
  const choose = async value => {
    picker().value = value
    await act(async () => { picker().dispatchEvent(new dom.window.Event('change', { bubbles: true })) })
  }

  // The catalog is its own read: wait for it rather than for a fixed time (a loaded machine answers late).
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the setup and the catalog are read', () => Boolean(box()?.querySelector('[aria-label="Not available"]')))
  check('the lineup shows the remembered models in order, and the effort', () => {
    assert.deepEqual(chips(), ['Claude Opus 5.5', 'Claude 2 Retired'])
    assert.equal(effort(), 'High')
    assert.equal(picker().value, '')
  })
  check('a model the catalog no longer lists is marked, and only that one', () => {
    assert.deepEqual([...box().querySelectorAll('.cs-bm-chip')].map(node => Boolean(node.querySelector('[aria-label="Not available"]'))), [false, true])
  })

  await click('Add models', box())
  check('the panel lists the bound backend\'s signed-in providers, never the unnamed endpoint', () => {
    assert.deepEqual([...box().querySelectorAll('.cs-b-mp-prov .cs-b-mp-pname')].map(node => node.textContent), ['Claude Subscription', 'ChatGPT or Codex Subscription'])
    assert.deepEqual([...box().querySelectorAll('.cs-b-mp-row .cs-b-mp-label')].map(node => node.textContent), ['Claude Opus 5.5', 'Claude Sonnet 5.5'])
    assert.equal(row('Claude Opus 5.5').getAttribute('aria-selected'), 'true')
    assert.equal(row('Claude Sonnet 5.5').getAttribute('aria-selected'), 'false')
    assert.equal(box().querySelectorAll('.cs-b-mp-row .cs-b-mp-tick').length, 2, 'every row shows its tick box')
  })
  await press(row('Claude Sonnet 5.5'))
  await typeInto(box().querySelector('input[aria-label="Search models"]'), 'sol')
  await press(row('6.1'))
  await press(box().querySelector('button[aria-label="Remove Claude 2 Retired"]'))
  check('ticking models adds them in the order picked, across providers, and a chip\'s × removes one', () => {
    assert.equal(chips().length, 3)
    assert.deepEqual(chips().slice(0, 2), ['Claude Opus 5.5', 'Claude Sonnet 5.5'])
  })
  await clock.fire()
  check('the save names the models alone', () => {
    assert.deepEqual(sent.setup, [{ models: [opus, { provider: 'claude-sub', model: 'claude-sonnet-5-5[1m]' }, sol] }])
  })
  await press(row('6.1'))
  await click('Done', box())
  await clock.fire()
  check('unticking removes a model, and Done closes the panel', () => {
    assert.equal(chips().length, 2)
    assert.ok(!box().querySelector('.cs-bm-panel'))
  })

  sent.setup.length = 0
  await press([...box().querySelectorAll('[role="radio"]')].find(node => node.textContent === 'Max'))
  await clock.fire()
  check('the effort is saved alone', () => {
    assert.equal(effort(), 'Max')
    assert.deepEqual(sent.setup, [{ effort: 'max' }])
  })

  // While the name is typed the models come to equal a saved lineup's (Flagships): the save is still a new one.
  const kept = backend.setup.models
  await click('Save lineup', box())
  await typeInto(box().querySelector('input[aria-label="Lineup name"]'), 'Claude pair')
  await click('Add models', box())
  await press(row('Claude Sonnet 5.5'))
  await typeInto(box().querySelector('input[aria-label="Search models"]'), 'sol')
  await press(row('6.1'))
  await click('Done', box())
  check('the models now equal a saved lineup\'s, and the name is still being typed', () => {
    assert.equal(chips().length, 2)
    assert.equal(box().querySelector('input[aria-label="Lineup name"]').value, 'Claude pair')
  })
  await click('Save', box())
  await settle()
  check('a typed name makes a new lineup, whatever the models equal by then', () => { assert.equal(sent.lineup[0].id, null) })
  check('a lineup is saved by name with the models on the page, and becomes the chosen one', () => {
    assert.deepEqual(sent.lineup, [{ store: 'store-1', id: null, name: 'Claude pair', models: [opus, sol] }])
    assert.notDeepEqual(kept, [opus, sol])
    assert.equal(picker().value, 'e'.repeat(16))
    assert.ok(button('Save changes').disabled, 'nothing left to save')
  })
  await choose(flagships.id)
  await clock.fire()
  check('choosing a lineup replaces the models with its own', () => {
    assert.equal(chips().length, 2)
    assert.equal(chips()[0], 'Claude Opus 5.5')
    assert.deepEqual(backend.setup.models, [opus, sol])
  })
  await click('Delete', box())
  await settle()
  check('deleting the lineup leaves the models chosen', () => {
    assert.deepEqual(sent.remove, [{ store: 'store-1', id: flagships.id }])
    assert.equal(chips().length, 2)
    assert.equal(picker().value, '')
  })

  // Another window saved a new text; this page has an effort of its own waiting.
  backend.setup = { ...backend.setup, text: 'From another window.' }
  await press([...box().querySelectorAll('[role="radio"]')].find(node => node.textContent === 'Low'))
  await tab('Games')
  await settle()
  await tab('Benchmark')
  await settle()
  check('a read brings what another window saved, and this page\'s own edit stands', () => {
    assert.equal(document.querySelector('.cs-bm-prompt textarea').value, 'From another window.')
    assert.equal(effort(), 'Low')
    assert.equal(backend.setup.effort, 'low')
    assert.equal(backend.setup.text, 'From another window.')
  })

  await choose('')
  check('Unsaved lineup stays chosen though the models equal nothing saved or something saved', () => { assert.equal(picker().value, '') })

  // The same store answers a read again while the page stays (Check studio connection): what a save could not
  // put there is sent again.
  const refetch = async () => { await act(async () => { await scenario.queryClient.refetchQueries() }); await settle() }
  const working = scenario.byMethod[rpc('benchmark_setup_save')]
  scenario.byMethod[rpc('benchmark_setup_save')] = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be saved." })
  await press([...box().querySelectorAll('[role="radio"]')].find(node => node.textContent === 'Minimal'))
  await clock.fire()
  scenario.byMethod[rpc('benchmark_setup_save')] = working
  await refetch()
  await clock.fire()
  check('an edit the store refused is saved after a read of the same setup, the page still open', () => {
    assert.equal(effort(), 'Minimal')
    assert.equal(backend.setup.effort, 'minimal')
  })

  // The gateway of the release before this one is still running (an update under way): it answers no models and
  // cannot keep them, so the page offers the prompt alone until the gateway that can answers.
  before = true
  await refetch()
  check('a gateway from before the models gets the prompt box alone', () => {
    assert.ok(!box())
    assert.equal(document.querySelector('.cs-bm-prompt textarea').value, 'From another window.')
  })
  sent.setup.length = 0
  await typeInto(document.querySelector('.cs-bm-prompt textarea'), 'Typed during the update.')
  await clock.fire()
  check('and is sent the prompt alone', () => { assert.deepEqual(sent.setup, [{ prompt: null, text: 'Typed during the update.' }]) })
  before = false
  await refetch()
  check('the models are back, as they were, once the new gateway answers', () => {
    assert.equal(chips().length, 2)
    assert.equal(effort(), 'Minimal')
    assert.equal(document.querySelector('.cs-bm-prompt textarea').value, 'Typed during the update.')
  })

  backend.lineups = null
  await tab('Games')
  await tab('Benchmark')
  await settle()
  check('saved lineups that cannot be read turn their bar off and leave the lineup', () => {
    assert.ok(picker().disabled)
    assert.equal(chips().length, 2)
    assert.ok(!document.querySelector('.cs-bm-prompt select').disabled)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels'] })
