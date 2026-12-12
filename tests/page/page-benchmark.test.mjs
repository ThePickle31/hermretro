// The Benchmark page behind its flag, read through TanStack Query's real cache.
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
  scenario.storage.page = 'benchmark'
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
    if (backend.busy) return { ok: false, code: 'STATE_UNAVAILABLE', error: 'The saved prompts could not be changed.' }
    backend.prompts = backend.prompts.filter(prompt => prompt.id !== params.id)
    return { ok: true, prompts: backend.prompts }
  }
  const clock = holdTimers(500)
  const box = () => document.querySelector('.cs-bm-prompt textarea')
  const saved = () => document.querySelector('.cs-bm-prompt .cs-bm-name')
  const menu = () => document.querySelector('.cs-bm-prompt .cs-bm-menu')
  const chosen = () => saved().textContent
  const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
  const open = async () => { if (!menu()) await press(saved()) }
  const shut = async () => { if (menu()) await press(saved()) }
  const choices = () => [...menu().querySelectorAll('[role="menuitemradio"]')]
  const listed = async () => {
    await open()
    const names = choices().map(node => node.textContent)
    await shut()
    return names
  }
  const choose = async name => {
    await open()
    await press(choices().find(node => node.textContent === name))
  }
  const pick = async label => {
    await open()
    await click(label, menu())
  }

  const studio = await mount(page)
  await settle()
  check('with the flag off a remembered Benchmark opens Build with its own player visit', () => {
    assert.ok(studio.node.querySelector('[data-page="build"] .cs-b-head'))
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
  check('the name opens nothing until pressed', () => { assert.ok(!menu()) })
  await open()
  check('the box starts from the remembered setup: its prompt chosen, its text as left', () => {
    assert.equal(box().value, 'Make a racing game with drifting.')
    assert.equal(chosen(), 'Racer')
    assert.deepEqual(choices().map(node => [node.textContent, node.getAttribute('aria-checked')]), [['Racer', 'true'], ['Unsaved prompt', 'false']])
    assert.ok(button('Save changes') && !button('Save changes').disabled && button('Save as new') && button('Delete'))
  })
  await shut()
  await clock.fire()
  check('nothing is saved before an edit', () => { assert.deepEqual(sent.setup, []) })

  await typeInto(box(), 'Make a racing game with drifting and boosts.')
  check('an edit is not saved at once', () => { assert.deepEqual(sent.setup, []) })
  await clock.fire()
  check('it is saved after the pause, to the store it was read from', () => {
    assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: racer.id, text: 'Make a racing game with drifting and boosts.' }])
  })

  await pick('Save changes')
  await settle()
  check('Save changes replaces the chosen prompt under its name, and the menu closes', () => {
    assert.deepEqual(sent.save, [{ store: 'store-1', id: racer.id, name: 'Racer', text: 'Make a racing game with drifting and boosts.' }])
    assert.ok(!menu())
  })
  await open()
  check('nothing is left to save', () => { assert.ok(button('Save changes').disabled) })

  await choose('Unsaved prompt')
  await typeInto(box(), 'Make a fishing game.')
  await open()
  check('with no prompt chosen only a new one can be saved', () => { assert.ok(!button('Save changes') && !button('Delete') && button('Save as new')) })
  await pick('Save as new')
  const name = () => document.querySelector('.cs-bm-naming input')
  await typeInto(name(), 'Racer')
  await click('Save')
  await settle()
  check('a refused name says why in the menu, beside the name still typed', () => {
    assert.equal(menu().querySelector('[role="alert"]').textContent, 'Another prompt is already called Racer.')
    assert.equal(name().value, 'Racer')
  })
  check('only the saved ones are in the part that scrolls: the name field and the refusal stay under it', () => {
    const scrolled = menu().querySelector('.cs-bm-choices')
    assert.equal(scrolled.querySelectorAll('[role="menuitemradio"]').length, choices().length)
    assert.ok(!scrolled.contains(name()) && !scrolled.contains(menu().querySelector('[role="alert"]')))
  })
  await act(async () => { box().dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
  check('a press outside closes the menu', () => assert.ok(!menu()))
  await pick('Save as new')
  check('opened again it has forgotten the name and the refusal', () => {
    assert.equal(name().value, '')
    assert.ok(!menu().querySelector('[role="alert"]'))
  })
  await act(async () => { name().dispatchEvent(new dom.window.FocusEvent('focusout', { bubbles: true, relatedTarget: box() })) })
  check('focus that leaves the menu closes it', () => assert.ok(!menu()))
  const away = async () => {
    await act(async () => {
      box().dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true }))
      box().focus()
    })
  }
  await pick('Save as new')
  await typeInto(name(), 'Racer')
  held = 'next'
  await click('Save')
  await away()
  await act(async () => { held() })
  await settle()
  await open()
  check('a refusal that comes after its menu was closed is not said in the next one', () => assert.ok(!menu().querySelector('[role="alert"]')))
  await pick('Save as new')
  await typeInto(name(), 'Fishing')
  held = 'next'
  await click('Save')
  await typeInto(box(), 'Make a fishing game. With a boat.')
  await act(async () => { held() })
  await settle()
  await clock.fire()
  check('a new prompt is saved by name and becomes the chosen one, and what was typed meanwhile stays', () => {
    assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: null, name: 'Fishing', text: 'Make a fishing game.' })
    assert.equal(chosen(), 'Fishing')
    assert.ok(!menu(), 'the menu is gone')
    assert.ok(document.activeElement === saved(), 'focus is on the button')
    assert.equal(box().value, 'Make a fishing game. With a boat.')
    assert.deepEqual(sent.setup.at(-1), { store: 'store-1', prompt: 'b'.repeat(16), text: 'Make a fishing game. With a boat.' })
  })
  await open()
  held = 'next'
  await click('Save changes', menu())
  await away()
  await act(async () => { held() })
  await settle()
  check('a save answered after its menu was closed is kept, and focus stays where the owner went', () => {
    assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: 'b'.repeat(16), name: 'Fishing', text: 'Make a fishing game. With a boat.' })
    assert.ok(!menu())
    assert.ok(document.activeElement === box(), 'focus is in the prompt')
  })

  await choose('Racer')
  check('choosing a saved prompt puts its text in the box and focus back on the menu\'s button', () => {
    assert.equal(box().value, 'Make a racing game with drifting and boosts.')
    assert.ok(document.activeElement === saved(), 'focus is on the button')
  })
  backend.busy = true
  await pick('Delete')
  await settle()
  check('a refused delete says why in the menu, under its actions, and keeps the prompt', () => {
    assert.equal(menu().querySelector('[role="alert"]').textContent, 'The saved prompts could not be changed.')
    assert.ok(!menu().querySelector('.cs-bm-choices [role="menuitem"], .cs-bm-choices [role="alert"]'))
    assert.equal(menu().querySelectorAll('[role="menuitem"]').length, 3)
    assert.equal(chosen(), 'Racer')
  })
  backend.busy = false
  await pick('Delete')
  await settle()
  const afterDelete = await listed()
  check('Delete removes the prompt and keeps its text in the box, unsaved', () => {
    assert.deepEqual(sent.remove, [{ store: 'store-1', id: racer.id }, { store: 'store-1', id: racer.id }])
    assert.ok(!menu(), 'the menu is gone')
    assert.equal(chosen(), 'Unsaved prompt')
    assert.equal(box().value, 'Make a racing game with drifting and boosts.')
    assert.deepEqual(afterDelete, ['Fishing', 'Unsaved prompt'])
  })

  sent.setup.length = 0
  await typeInto(box(), 'Make a puzzle game.')
  await tab('Games')
  await settle()
  check('leaving the page saves what was waiting', () => {
    assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: null, text: 'Make a puzzle game.' }])
  })
  await tab('Benchmark')
  const onReturn = await listed()
  check('back on the page the box is as it was left and the list as it now is, before the store is read again', () => {
    assert.equal(box().value, 'Make a puzzle game.')
    assert.deepEqual(onReturn, ['Fishing', 'Unsaved prompt'])
  })
  backend.prompts = [...backend.prompts, { id: 'c'.repeat(16), name: 'Elsewhere', text: 'Saved from another page.', updated: 3 }]
  await tab('Games')
  await tab('Benchmark')
  await settle()
  const afterRead = await listed()
  check('a read of the same store shows the prompts it now holds', () => { assert.deepEqual(afterRead, ['Fishing', 'Elsewhere', 'Unsaved prompt']) })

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

  await choose('Unsaved prompt')
  await typeInto(box(), 'Make a game with two boats.')
  await pick('Save as new')
  await typeInto(name(), 'Boats')
  held = 'next'
  await click('Save')
  await tab('Games')
  await tab('Benchmark')
  await choose('Elsewhere')
  await choose('Unsaved prompt')
  await act(async () => { held() })
  await settle()
  const afterLateSave = await listed()
  check('a save that answers after another choice was made, here of no prompt, leaves that choice', () => {
    assert.equal(chosen(), 'Unsaved prompt')
    assert.equal(box().value, 'Saved from another page.')
    assert.ok(afterLateSave.includes('Boats'), 'the saved prompt is still listed')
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

  scenario.status = answered({ ...complete, hardware_enabled: false, flags: [] })
  await studio.rerender()
  await settle()
  check('removing the flag while viewing Benchmark opens a working Build visit', () => {
    assert.ok(studio.node.querySelector('[data-page="build"] .cs-b-head'))
  })
  await studio.close()
}, { liveQueries: ['benchmark'] })
