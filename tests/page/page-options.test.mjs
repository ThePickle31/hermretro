import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SKINS = [{ id: 'hermes-midnight', name: 'Nous Black', swatch: '#15171c' }, { id: 'hermes-blue', name: 'Nous Blue', swatch: '#0053fd' }]

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, settle }) => {
  buildScenario({ selected: 'new' })
  scenario.optionSkins = answered({ ok: true, url: 'http://127.0.0.1:9/t/demo/index.html', skins: SKINS, skin: 'hermes-midnight' })
  scenario.games = answered({ ok: true, games: [{ id: 'plain', title: 'Plain', imageVersion: null }, { id: 'newest', title: 'Newest', imageVersion: 'b'.repeat(24) }, { id: 'older', title: 'Older', imageVersion: 'a'.repeat(24) }] })
  scenario.gameImage = key => answered({ ok: true, thumb: `data:image/png;base64,${key[3]}`, cover: false })
  scenario.storage.inlinePlayer = { view: 'screen', scale: 2, finish: '', panel: true }
  scenario.byMethod['plugin.hermretro.skins_folder'] = { ok: true, path: '/h/hermretro/skins' }
  await render()

  const doc = dom.window.document
  const menu = () => doc.querySelector('.cs-opt-box')
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
  const tabs = () => [...doc.querySelectorAll('.cs-opt-tabs button')].map(button => button.textContent)
  const shownTab = () => doc.querySelector('.cs-opt-tabs [aria-selected="true"]')?.textContent ?? null
  const press = async name => {
    const event = new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(event) })
    return event.defaultPrevented
  }
  const gear = () => doc.querySelector('.cs-opt-gear')

  check('the menu is closed', () => {
    assert.ok(menu() === null, 'no menu')
    assert.equal(gear().getAttribute('aria-pressed'), 'false')
    assert.ok(doc.querySelector('.cs-pad > .cs-bg:not([hidden])'))
  })
  assert.equal(await press('ArrowRight'), false, 'a closed menu takes no key')
  assert.deepEqual(scenario.storage.inlinePlayer, { view: 'screen', scale: 2, finish: '', panel: true })

  await act(async () => { gear().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('Settings opens Options on the Game tab, with the page out of the nav', () => {
    assert.ok(menu())
    assert.equal(gear().getAttribute('aria-pressed'), 'true')
    assert.equal(doc.querySelector('.cs-opt h2').textContent, 'Options')
    assert.deepEqual(tabs(), ['Game', 'Player', 'Look', 'Chromatic', 'Studio', 'Labs'])
    assert.equal(shownTab(), 'Game')
    assert.ok(doc.querySelector('nav[aria-label="Studio pages"] [aria-current]') === null, 'no page current')
    assert.ok(doc.querySelector('.cs-pad').classList.contains('cs-opt-open'))
  })

  await click('Player', doc.querySelector('.cs-opt-tabs'))
  check('the Player tab shows the inline player\'s choices', () => {
    assert.deepEqual(rows(), ['View: Screen', 'Skin: Nous Black', 'Scale: 2×', 'Playtest panel: Open', 'Your skins: Open folder'])
    assert.equal(current(), null)
    assert.match(doc.querySelector('.cs-opt-shell').src, /\/t\/demo\/codex-annotations\/chromatic-hermes-midnight\.webp$/)
    assert.equal(doc.querySelector('.cs-opt-screen').src, 'data:image/png;base64,newest', 'the first game with a picture, newest first, is on its screen')
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
  })

  assert.equal(await press('ArrowRight'), false, 'no key acts on a row not shown')
  assert.equal(await press('Enter'), false)
  assert.equal(scenario.storage.inlinePlayer.view, 'screen')
  assert.equal(await press('ArrowDown'), true)
  check('the first arrow shows the cursor where it was, without moving it', () => assert.equal(current(), 'View'))
  assert.equal(await press('ArrowRight'), true)
  await press('ArrowDown')
  await press('ArrowLeft')
  await press('ArrowDown')
  await press('ArrowRight')
  check('arrows change the player settings the inline player keeps', () => {
    assert.deepEqual(scenario.storage.inlinePlayer, { view: 'device', scale: 3, finish: 'hermes-blue', panel: true })
    assert.deepEqual(rows().slice(0, 3), ['View: Chromatic', 'Skin: Nous Blue', 'Scale: 3×'])
    assert.equal(current(), 'Scale')
    assert.match(doc.querySelector('.cs-opt-shell').src, /chromatic-hermes-blue\.webp$/)
  })

  await act(async () => { menu().querySelector('[aria-label="Previous Playtest panel"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
  check('a click on an arrow changes its row', () => {
    assert.equal(scenario.storage.inlinePlayer.panel, false)
    assert.ok(rows().includes('Playtest panel: Closed'))
  })

  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowDown')
  await press('Enter')
  await settle()
  check('Enter on Your skins shows the skins folder', () => {
    assert.equal(current(), 'Your skins')
    assert.ok(scenario.calls.some(([, method]) => method === 'plugin.hermretro.skins_folder'))
    assert.equal(scenario.revealed, '/h/hermretro/skins')
  })

  for (let i = 0; i < 6; i++) await press('ArrowUp')
  await press('ArrowRight')
  check('up past the first row reaches the tabs, where the arrows switch tab', () => {
    assert.equal(shownTab(), 'Look')
    assert.equal(current(), null)
    assert.deepEqual(rows(), ['Background: Nous Platformer'])
    assert.ok(doc.querySelector('.cs-opt-preview .cs-bg-preview'))
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['↑↓Move', '←→Change', 'EscBack'], 'no Open on a tab with nothing to open')
  })

  await press('ArrowDown')
  await press('ArrowRight')
  check('Blank is saved and shows a plain preview', () => {
    assert.equal(scenario.storage.background, 'blank')
    assert.deepEqual(rows(), ['Background: Blank'])
    assert.ok(doc.querySelector('.cs-opt-preview.blank'))
    assert.ok(doc.querySelector('.cs-pad > .cs-bg:not([hidden])') === null, 'no background shown')
  })

  await click('Player', doc.querySelector('.cs-opt-tabs'))
  await press('ArrowDown')
  check('a click on a tab opens it at its first row', () => {
    assert.equal(shownTab(), 'Player')
    assert.equal(current(), 'View')
  })

  const keyOn = async (target, init) => {
    const event = new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
    await act(async () => { target.dispatchEvent(event) })
    return event.defaultPrevented
  }
  const folderAsks = () => scenario.calls.filter(([, method]) => method === 'plugin.hermretro.skins_folder').length
  const asked = folderAsks()
  for (let i = 0; i < 6; i++) await press('ArrowDown')
  const next = menu().querySelector('[aria-label="Next View"]')
  next.focus()
  const enterOnButton = await keyOn(next, { key: 'Enter' })
  const shiftArrow = await keyOn(menu(), { key: 'ArrowRight', shiftKey: true })
  const outside = doc.createElement('button')
  doc.body.appendChild(outside)
  const enterOutside = await keyOn(outside, { key: 'Enter' })
  outside.remove()
  check('Enter on a focused button never runs the cursor\'s row, and Shift or focus outside leave keys alone', () => {
    assert.equal(current(), 'Your skins')
    assert.equal(enterOnButton, true, 'a button on a row the cursor is not on takes no Enter')
    assert.equal(shiftArrow, false)
    assert.equal(enterOutside, false)
    assert.equal(folderAsks(), asked, 'the skins folder was not asked for again')
    assert.equal(scenario.storage.inlinePlayer.view, 'device')
  })
  menu().querySelector('[aria-label="Previous View"]').focus()
  for (let i = 0; i < 6; i++) await press('ArrowUp')
  await press('ArrowRight')
  const afterSwitch = doc.activeElement
  await press('ArrowDown')
  check('a tab switched from a focused row button keeps the keys in the menu', () => {
    assert.equal(shownTab(), 'Look')
    assert.ok(afterSwitch === menu(), 'focus moves to the menu')
    assert.equal(current(), 'Background')
  })
  await press('ArrowUp')
  await press('ArrowLeft')

  assert.equal(await press('Escape'), true)
  check('Esc closes the menu and the page comes back', () => {
    assert.ok(menu() === null, 'no menu')
    assert.equal(gear().getAttribute('aria-pressed'), 'false')
    assert.ok(!doc.querySelector('.cs-pad').classList.contains('cs-opt-open'))
    assert.equal(doc.querySelector('nav[aria-label="Studio pages"] [aria-current]')?.textContent, 'Build')
  })
  assert.equal(await press('ArrowLeft'), false, 'a closed menu takes no key')
  assert.equal(scenario.storage.inlinePlayer.view, 'device')
})
