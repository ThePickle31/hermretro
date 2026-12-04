// The Benchmark page behind its flag: out of the nav until the status says the flag is on; the prompt box starts
// from the remembered setup, saves what is typed after a pause, saves and deletes prompts by name, keeps the box
// across a visit to another page and reads again when the backend refuses the store.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, nav, page, scenario, settle, tab, text, typeInto, button } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const racer = { id: 'a'.repeat(16), name: 'Racer', text: 'Make a racing game.', updated: 1 }
  let prompts = [racer]
  let rereads = 0
  const sent = { setup: [], save: [], remove: [] }
  let setupAnswer = params => ({ ok: true, setup: { prompt: params.prompt, text: params.text } })

  buildScenario()
  scenario.benchmark = () => ({
    ...answered({ ok: true, store: 'store-1', prompts, setup: { prompt: racer.id, text: 'Make a racing game with drifting.' } }),
    refetch: () => { rereads += 1 }
  })
  scenario.byMethod[rpc('benchmark_setup_save')] = params => { sent.setup.push(params); return setupAnswer(params) }
  scenario.byMethod[rpc('benchmark_prompt_save')] = params => {
    sent.save.push(params)
    if (params.name === 'Racer' && params.id === null) return { ok: false, code: 'INVALID', error: 'Another prompt is already called Racer.' }
    const saved = { id: params.id ?? 'b'.repeat(16), name: params.name, text: params.text, updated: 2 }
    prompts = [...prompts.filter(prompt => prompt.id !== saved.id), saved]
    return { ok: true, prompts, prompt: saved.id }
  }
  scenario.byMethod[rpc('benchmark_prompt_delete')] = params => {
    sent.remove.push(params)
    prompts = prompts.filter(prompt => prompt.id !== params.id)
    return { ok: true, prompts }
  }
  const clock = holdTimers(500)
  const box = () => document.querySelector('.cs-bm-prompt textarea')
  const picker = () => document.querySelector('.cs-bm-prompt select')
  const choose = async value => {
    picker().value = value
    await act(async () => { picker().dispatchEvent(new dom.window.Event('change', { bubbles: true })) })
  }

  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  const studio = await mount(page)
  await settle()
  check('with the flag off the nav has no Benchmark', () => {
    assert.ok(![...nav().querySelectorAll('button')].some(node => node.textContent.includes('Benchmark')))
  })

  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  await studio.rerender()
  await settle()
  check('with the flag on Benchmark is the last page, after Emulator', () => {
    const labels = [...nav().querySelectorAll('button')].map(node => node.firstChild?.textContent ?? node.textContent)
    assert.deepEqual(labels.slice(-2), ['Emulator', 'Benchmark'])
  })

  await tab('Benchmark')
  await settle()
  check('the box starts from the remembered setup: its prompt chosen, its text as left', () => {
    assert.equal(box().value, 'Make a racing game with drifting.')
    assert.equal(picker().value, racer.id)
    assert.deepEqual([...picker().options].map(option => option.textContent), ['Unsaved prompt', 'Racer'])
    assert.ok(button('Save changes') && !button('Save changes').disabled && button('Delete'))
  })
  await clock.fire()
  check('nothing is saved before an edit', () => { assert.deepEqual(sent.setup, []) })

  await typeInto(box(), 'Make a racing game with drifting and boosts.')
  check('an edit is not saved at once', () => { assert.deepEqual(sent.setup, []) })
  await clock.fire()
  check('it is saved after the pause, to the store it was read from', () => {
    assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: racer.id, text: 'Make a racing game with drifting and boosts.' }])
  })

  await click('Save changes')
  await settle()
  check('Save changes replaces the chosen prompt under its name', () => {
    assert.deepEqual(sent.save, [{ store: 'store-1', id: racer.id, name: 'Racer', text: 'Make a racing game with drifting and boosts.' }])
    assert.ok(button('Save changes').disabled, 'nothing left to save')
  })

  await choose('')
  await typeInto(box(), 'Make a fishing game.')
  await click('Save prompt')
  const name = () => document.querySelector('.cs-bm-bar input')
  await typeInto(name(), 'Racer')
  await click('Save')
  await settle()
  check('a refused name says why and keeps the name field', () => {
    assert.match(text(), /Another prompt is already called Racer\./)
    assert.equal(name().value, 'Racer')
  })
  await typeInto(name(), 'Fishing')
  await click('Save')
  await settle()
  check('a new prompt is saved by name and becomes the chosen one', () => {
    assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: null, name: 'Fishing', text: 'Make a fishing game.' })
    assert.equal(picker().value, 'b'.repeat(16))
    assert.ok(!name(), 'the name field is gone')
  })

  await choose(racer.id)
  check('choosing a saved prompt puts its text in the box', () => { assert.equal(box().value, 'Make a racing game with drifting and boosts.') })
  await click('Delete')
  await settle()
  check('Delete removes the prompt and keeps its text in the box, unsaved', () => {
    assert.deepEqual(sent.remove, [{ store: 'store-1', id: racer.id }])
    assert.equal(picker().value, '')
    assert.equal(box().value, 'Make a racing game with drifting and boosts.')
    assert.deepEqual([...picker().options].map(option => option.textContent), ['Unsaved prompt', 'Fishing'])
  })

  sent.setup.length = 0
  await typeInto(box(), 'Make a puzzle game.')
  await tab('Games')
  await settle()
  check('leaving the page saves what was waiting', () => {
    assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: null, text: 'Make a puzzle game.' }])
  })
  await tab('Benchmark')
  await settle()
  check('the box is as it was left, whatever the read still holds', () => { assert.equal(box().value, 'Make a puzzle game.') })

  setupAnswer = () => ({ ok: false, code: 'STORE_CHANGED', error: 'The saved prompts were read from another Hermes. Read them again.' })
  sent.setup.length = 0
  await typeInto(box(), 'Make a maze game.')
  await clock.fire()
  await typeInto(box(), 'Make a maze game with keys.')
  await clock.fire()
  check('a refused store reads again and is sent nothing more', () => {
    assert.equal(sent.setup.length, 1)
    assert.equal(rereads, 1)
    assert.equal(box().value, 'Make a maze game with keys.')
  })

  scenario.benchmark = answered({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be read." })
  await tab('Games')
  await tab('Benchmark')
  await settle()
  check('saved prompts that cannot be read say so, with no box to type into', () => {
    assert.match(text(), /saved prompts could not be read/)
    assert.ok(!box())
  })
})
