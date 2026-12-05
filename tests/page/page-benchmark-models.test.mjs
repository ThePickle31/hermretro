// The Benchmark page's models: the lineup's chips, the panel that adds models from the bound backend's catalog, the
// effort, the lineups saved by name, saves that name only the group edited, a read that brings another window's edit or
// lineup, and saved lineups that cannot be read. (An update under way: page-benchmark-update.test.mjs.)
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

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 2, models: ['claude-opus-5-5[1m]', 'claude-sonnet-5-5[1m]'] },
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: 1, models: ['gpt-6.1-sol'] },
    { slug: 'custom', name: 'Custom endpoint', authenticated: true, models: ['whatever'] },
    { slug: 'off', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: backend.store, prompts: backend.prompts, lineups: backend.lineups, setup: backend.setup })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => {
    const { store, ...groups } = params
    sent.setup.push(groups)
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

  // Another window chose another lineup; this page had been filled from Claude pair.
  await choose('e'.repeat(16))
  await clock.fire()
  backend.lineups = [...backend.lineups, { id: 'd'.repeat(16), name: 'Solo', models: [sol], updated: 3 }]
  backend.setup = { ...backend.setup, models: [sol] }
  await refetch()
  check('a read that brings another lineup\'s models chooses that lineup, not the one this page was filled from', () => {
    assert.equal(chips().length, 1)
    assert.equal(picker().value, 'd'.repeat(16))
    assert.ok(button('Save changes').disabled, 'nothing to save over another lineup')
  })

  // Another window changed Solo, saved a new lineup and chose it; this page, its list of lineups now old, changes
  // only the effort: the save's answer brings the other window's models, and the page reads the store for its lineups.
  const fresh = { id: 'c'.repeat(16), name: 'Fresh', models: [sol, opus], updated: 4 }
  backend.lineups = [...backend.lineups.map(lineup => (lineup.name === 'Solo' ? { ...lineup, models: [opus] } : lineup)), fresh]
  backend.setup = { ...backend.setup, models: fresh.models }
  await press([...box().querySelectorAll('[role="radio"]')].find(node => node.textContent === 'Medium'))
  await clock.fire()
  await until('the page reads the store after a save brings other models', () => picker().value === fresh.id)
  check('the read that brings the saved lineups chooses the one the models equal', () => {
    assert.equal(chips().length, 2)
    assert.ok(button('Save changes').disabled, 'nothing to save over it')
  })

  // The same again with a slow read, a lineup name being typed: the other window chose a new lineup. Until the read
  // answers no lineup is chosen and nothing is saved by name; an edit made meanwhile stays unsaved, though the
  // models it leaves are a saved lineup's (Solo's) once the read answers.
  await choose('')
  await press(button('Save lineup'))
  await typeInto(box().querySelector('input[aria-label="Lineup name"]'), 'Typed')
  const read = scenario.byMethod[rpc('benchmark')]
  const named = sent.lineup.length
  let answer = null
  scenario.byMethod[rpc('benchmark')] = () => new Promise(resolve => { answer = () => resolve(read()) })
  backend.lineups = [...backend.lineups.map(lineup => (lineup.name === 'Solo' ? { ...lineup, models: [sol] } : lineup)), { id: 'f'.repeat(16), name: 'Newer', models: [opus, sol], updated: 5 }]
  backend.setup = { ...backend.setup, models: [opus, sol] }
  await press([...box().querySelectorAll('[role="radio"]')].find(node => node.textContent === 'Low'))
  await clock.fire()
  await until('the page asks for the store again', () => answer !== null)
  const name = () => box().querySelector('input[aria-label="Lineup name"]')
  const saveName = () => [...box().querySelectorAll('button')].find(node => node.textContent === 'Save')
  await act(async () => { name().dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })) })
  check('until the lineups are read again none is chosen and no name is saved', () => {
    assert.deepEqual(chips(), ['Claude Opus 5.5', 'GPT-6.1 Sol'])
    assert.equal(picker().value, '')
    assert.ok(picker().disabled)
    assert.ok(saveName().disabled)
    assert.equal(sent.lineup.length, named)
    assert.equal(name().value, 'Typed')
  })
  await press(box().querySelector('.cs-bm-chip button'))
  scenario.byMethod[rpc('benchmark')] = read
  await act(async () => { answer() })
  await until('the slow read answers', () => !picker().disabled)
  check('an edit made while the lineups were old stays unsaved, though a saved lineup has its models', () => {
    assert.deepEqual(chips(), ['GPT-6.1 Sol'])
    assert.equal(picker().value, '')
    assert.equal(button('Save changes'), undefined)
    assert.equal(name().value, 'Typed')
    assert.ok(!saveName().disabled)
  })
  await choose(fresh.id)
  check('choosing a lineup fills the list from it again', () => assert.equal(chips().length, 2))
  await press(box().querySelector('.cs-bm-chip button'))
  check('editing its models keeps Save changes with that lineup', () => {
    assert.equal(picker().value, fresh.id)
    assert.ok(!button('Save changes').disabled)
  })

  backend.lineups = null
  await tab('Games')
  await tab('Benchmark')
  await settle()
  check('saved lineups that cannot be read turn their bar off and leave the lineup', () => {
    assert.ok(picker().disabled)
    assert.equal(chips().length, 1)
    assert.ok(!document.querySelector('.cs-bm-prompt select').disabled)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels'] })
