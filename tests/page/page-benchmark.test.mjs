// The Benchmark page behind its flag, its read through TanStack Query's real cache: out of the nav until the status
// says the flag is on; the prompt box starts from the remembered setup, saves what is typed after a pause, saves and
// deletes prompts by name (keeping what is typed meanwhile), shows the list as it now is after a visit to another
// page, sends an unsaved draft again once its store answers, and stops when the backend refuses the store.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, nav, page, scenario, settle, tab, text, typeInto, button } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const racer = { id: 'a'.repeat(16), name: 'Racer', text: 'Make a racing game.', updated: 1 }
  // The backend: one store, answering as backend/benchmark does.
  const backend = { store: 'store-1', prompts: [racer], setup: { prompt: racer.id, text: 'Make a racing game with drifting.' }, reads: 0 }
  const sent = { setup: [], save: [], remove: [] }
  let setupAnswer = params => { backend.setup = { prompt: params.prompt, text: params.text }; return { ok: true, setup: backend.setup } }
  let held = null // a prompt save held open: call it to let the answer through

  buildScenario()
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod[rpc('benchmark')] = () => {
    backend.reads += 1
    return { ok: true, store: backend.store, prompts: backend.prompts, setup: backend.setup }
  }
  scenario.byMethod[rpc('benchmark_setup_save')] = params => { sent.setup.push(params); return setupAnswer(params) }
  scenario.byMethod[rpc('benchmark_prompt_save')] = async params => {
    sent.save.push(params)
    if (held === 'next') await new Promise(resolve => { held = resolve })
    if (params.name === 'Racer' && params.id === null) return { ok: false, code: 'INVALID', error: 'Another prompt is already called Racer.' }
    const saved = { id: params.id ?? (params.name === 'Boats' ? 'd' : 'b').repeat(16), name: params.name, text: params.text, updated: 2 }
    backend.prompts = [...backend.prompts.filter(prompt => prompt.id !== saved.id), saved]
    return { ok: true, prompts: backend.prompts, prompt: saved.id }
  }
  scenario.byMethod[rpc('benchmark_prompt_delete')] = params => {
    sent.remove.push(params)
    backend.prompts = backend.prompts.filter(prompt => prompt.id !== params.id)
    return { ok: true, prompts: backend.prompts }
  }
  const clock = holdTimers(500)
  const box = () => document.querySelector('.cs-bm-prompt textarea')
  const picker = () => document.querySelector('.cs-bm-prompt select')
  const listed = () => [...picker().options].map(option => option.textContent)
  const choose = async value => {
    picker().value = value
    await act(async () => { picker().dispatchEvent(new dom.window.Event('change', { bubbles: true })) })
  }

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
    assert.deepEqual(listed(), ['Unsaved prompt', 'Racer'])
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
  held = 'next'
  await click('Save')
  await typeInto(box(), 'Make a fishing game. With a boat.')
  await act(async () => { held() })
  await settle()
  await clock.fire()
  check('a new prompt is saved by name and becomes the chosen one, and what was typed meanwhile stays', () => {
    assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: null, name: 'Fishing', text: 'Make a fishing game.' })
    assert.equal(picker().value, 'b'.repeat(16))
    assert.ok(!name(), 'the name field is gone')
    assert.equal(box().value, 'Make a fishing game. With a boat.')
    assert.deepEqual(sent.setup.at(-1), { store: 'store-1', prompt: 'b'.repeat(16), text: 'Make a fishing game. With a boat.' })
  })

  await choose(racer.id)
  check('choosing a saved prompt puts its text in the box', () => { assert.equal(box().value, 'Make a racing game with drifting and boosts.') })
  await click('Delete')
  await settle()
  check('Delete removes the prompt and keeps its text in the box, unsaved', () => {
    assert.deepEqual(sent.remove, [{ store: 'store-1', id: racer.id }])
    assert.equal(picker().value, '')
    assert.equal(box().value, 'Make a racing game with drifting and boosts.')
    assert.deepEqual(listed(), ['Unsaved prompt', 'Fishing'])
  })

  sent.setup.length = 0
  await typeInto(box(), 'Make a puzzle game.')
  await tab('Games')
  await settle()
  check('leaving the page saves what was waiting', () => {
    assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: null, text: 'Make a puzzle game.' }])
  })
  await tab('Benchmark')
  check('back on the page the box is as it was left and the list as it now is, before the store is read again', () => {
    assert.equal(box().value, 'Make a puzzle game.')
    assert.deepEqual(listed(), ['Unsaved prompt', 'Fishing'])
  })
  backend.prompts = [...backend.prompts, { id: 'c'.repeat(16), name: 'Elsewhere', text: 'Saved from another page.', updated: 3 }]
  await tab('Games')
  await tab('Benchmark')
  await settle()
  check('a read of the same store shows the prompts it now holds', () => { assert.deepEqual(listed(), ['Unsaved prompt', 'Fishing', 'Elsewhere']) })

  const working = setupAnswer
  setupAnswer = () => { throw new Error('gateway away') }
  sent.setup.length = 0
  await typeInto(box(), 'Make a tower game.')
  await tab('Games')
  await settle()
  setupAnswer = working
  await tab('Benchmark')
  await settle()
  await clock.fire()
  check('a draft the gateway never took is sent again once its store answers a read', () => {
    assert.equal(box().value, 'Make a tower game.')
    assert.equal(sent.setup.length, 2)
    assert.equal(backend.setup.text, 'Make a tower game.')
  })

  setupAnswer = params => { working(params); throw new Error('the answer was lost') }
  await typeInto(box(), 'Make a tower game with a dragon.')
  await clock.fire()
  setupAnswer = working
  await typeInto(box(), 'Make a tower game.')
  await clock.fire()
  check('a save whose answer was lost leaves the store unknown: the text typed back is saved again', () => {
    assert.equal(backend.setup.text, 'Make a tower game.')
  })

  await choose('')
  await typeInto(box(), 'Make a game with two boats.')
  await click('Save prompt')
  await typeInto(name(), 'Boats')
  held = 'next'
  await click('Save')
  await tab('Games')
  await tab('Benchmark')
  await choose('c'.repeat(16))
  await choose('')
  await act(async () => { held() })
  await settle()
  check('a save that answers after another choice was made, here of no prompt, leaves that choice', () => {
    assert.equal(picker().value, '')
    assert.equal(box().value, 'Saved from another page.')
    assert.ok(listed().includes('Boats'), 'the saved prompt is still listed')
  })

  let lose = null
  setupAnswer = params => new Promise((_resolve, reject) => { lose = () => reject(new Error('the answer was lost')) })
  await typeInto(box(), 'Make a kite game.')
  await clock.fire()
  setupAnswer = working
  await typeInto(box(), 'Make a kite game with wind.')
  await tab('Games')
  await act(async () => { lose() })
  await settle()
  await tab('Benchmark')
  check('an edit made while a save was on its way is saved after it, though that save got no answer', () => {
    assert.equal(backend.setup.text, 'Make a kite game with wind.')
  })

  setupAnswer = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be saved." })
  await typeInto(box(), 'Make a tower game with moats.')
  await clock.fire()
  check('a save the backend could not make says so under the box', () => { assert.match(text(), /saved prompts could not be saved/) })

  setupAnswer = () => ({ ok: false, code: 'STORE_CHANGED', error: 'The saved prompts were read from another Hermes. Read them again.' })
  sent.setup.length = 0
  const reads = backend.reads
  backend.store = 'store-2'
  backend.setup = { prompt: null, text: 'What the other Hermes holds.' }
  await typeInto(box(), 'Make a maze game.')
  await clock.fire()
  await settle()
  check('a refused store is sent nothing more, and the store that answers now starts its own box', () => {
    assert.equal(sent.setup.length, 1)
    assert.equal(backend.reads, reads + 1)
    assert.equal(box().value, 'What the other Hermes holds.')
  })

  scenario.byMethod[rpc('benchmark')] = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be read." })
  await tab('Games')
  await tab('Benchmark')
  await settle()
  check('saved prompts that cannot be read say so, with no box to type into', () => {
    assert.match(text(), /saved prompts could not be read/)
    assert.ok(!box())
  })
}, { liveQueries: ['benchmark'] })
