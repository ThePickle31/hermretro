import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SETTING = 'plugin.hermretro.plugin_setting'
const PROMPT = "Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic."

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, cli, status, settle, host }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered(status({ hardware_enabled: false }))
  scenario.storage.setup = { onboarded: true, firmwareDone: true, devmodeDone: true }
  await render()

  const doc = dom.window.document
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const tones = () => [...doc.querySelectorAll('.cs-opt-row > span')].map(span => span.className)
  const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
  const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
  const title = () => doc.querySelector('.cs-opt h2').textContent
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }

  await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('Chromatic comes after Look', () => {
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-tabs button')].map(button => button.textContent).slice(0, 4), ['Game', 'Player', 'Look', 'Chromatic'])
  })

  await click('Chromatic', doc.querySelector('.cs-opt-tabs'))
  check('Chromatic shows the hardware switch and the set-up progress in the warning colour', () => {
    assert.deepEqual(rows(), ['Hardware tools: Off', 'Set up my Chromatic: 2 of 4'])
    assert.equal(tones()[1], 'cs-opt-warn')
    assert.deepEqual(hints(), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
  })

  const statusKey = JSON.stringify(scenario.queries.findLast(query => query.key === 'status').queryKey)
  const otherKey = JSON.stringify(['hermretro', 'status', 'another-chat', 'default', 'elsewhere'])
  const other = { ok: true, hardware_enabled: false }
  scenario.queryData.set(otherKey, other)
  scenario.byMethod[SETTING] = { ok: true, settings: { hardware_enabled: true } }
  scenario.queryData.set(statusKey, { ...scenario.status.data, polled: true })
  await press('ArrowDown')
  await press('ArrowRight')
  check('the hardware switch writes hardware_enabled into the newest status, counts the step at once and reads the status again', () => {
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'hardware_enabled', value: true })
    assert.equal(scenario.queryData.get(statusKey).hardware_enabled, true)
    assert.equal(scenario.queryData.get(statusKey).polled, true, 'the save merges into the newest status')
    assert.ok(scenario.queryData.get(otherKey) === other, 'another status entry is left as it was')
    assert.equal(scenario.written.has(otherKey), false, 'and is never written, so its error and time stay too')
    assert.deepEqual(rows(), ['Hardware tools: On', 'Set up my Chromatic: 3 of 4'])
    assert.deepEqual(scenario.invalidated.at(-1), ['hermretro', 'status'])
  })

  await press('ArrowDown')
  await press('Enter')
  check('Enter opens the set-up screen with each step and its state, on the first one left to do', () => {
    assert.equal(title(), 'Options › Set up')
    assert.deepEqual(rows(), ['Firmware: Done', 'Developer Mode: Done', 'Device software: Install', 'Hardware tools: On'])
    assert.deepEqual(tones(), ['cs-opt-good', 'cs-opt-good', 'cs-opt-warn', 'cs-opt-good'])
    assert.equal(current(), 'Device software')
    assert.deepEqual(hints(), ['↑↓Move', '↵Open', 'EscBack'])
  })

  const insert = host.composer.insertText
  const held = []
  host.composer.insertText = (...args) => new Promise(resolve => held.push(() => resolve(insert(...args))))
  const install = doc.querySelector('[aria-label="Install"]')
  install.focus()
  await act(async () => { install.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
  await settle()
  check('while its prompt is being sent, Device software has no ▶ and the focus is back on Options', () => {
    assert.equal(held.length, 1)
    assert.ok(rows().includes('Device software: Install'))
    assert.ok(doc.querySelector('[aria-label="Install"]') === null, 'no ▶ on Device software')
    assert.ok(doc.activeElement === doc.querySelector('.cs-opt-box'), 'focus on the Options box')
  })

  await press('Escape')
  await press('Enter')
  await press('Enter')
  check('leaving and reopening Set up keeps the send in flight: Enter sends nothing more', () => {
    assert.equal(title(), 'Options › Set up')
    assert.equal(current(), 'Device software')
    assert.equal(held.length, 1)
  })

  await act(async () => { held[0]() })
  await settle()
  host.composer.insertText = insert
  check('Device software sends the same install prompt the set-up steps do, then offers it again', () => {
    assert.deepEqual(scenario.inserted, [[null, PROMPT]])
    assert.ok(doc.querySelector('[aria-label="Install"]') !== null, 'the ▶ is back on Device software')
  })

  await press('ArrowUp')
  await press('ArrowUp')
  await press('Enter')
  check('Firmware marks itself not done in the set-up memory, and the cursor stays on it', () => {
    assert.equal(scenario.storage.setup.firmwareDone, false)
    assert.equal(scenario.storage.setup.devmodeDone, true)
    assert.ok(rows().includes('Firmware: To do'))
    assert.equal(current(), 'Firmware')
  })
  await press('Escape')
  await press('Enter')
  check('opened again, the screen starts on Firmware, now the first step left to do', () => assert.equal(current(), 'Firmware'))
  await press('Enter')
  check('Firmware done again, and the cursor stays where it was', () => {
    assert.equal(scenario.storage.setup.firmwareDone, true)
    assert.equal(current(), 'Firmware')
  })

  scenario.byMethod[SETTING] = { ok: true, settings: { hardware_enabled: false } }
  await press('ArrowDown')
  await press('ArrowDown')
  await press('ArrowDown')
  await press('Enter')
  check('Hardware tools flips the same switch and shows the saved value at once', () => {
    assert.equal(current(), 'Hardware tools')
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'hardware_enabled', value: false })
    assert.ok(rows().includes('Hardware tools: Off'))
  })

  await press('Escape')
  check('the tab agrees with the switch flipped on the screen', () => {
    assert.deepEqual(rows(), ['Hardware tools: Off', 'Set up my Chromatic: 2 of 4'])
  })

  scenario.status = answered(status({ hardware_enabled: true, deps: { toolchain_root: '/h/hermretro/.cache/toolchain', device_cli: cli('installed') } }))
  await render()
  await press('Enter')
  check('everything done: every step is done in the good colour', () => {
    assert.deepEqual(rows(), ['Firmware: Done', 'Developer Mode: Done', 'Device software: Done', 'Hardware tools: On'])
    assert.deepEqual(tones(), ['cs-opt-good', 'cs-opt-good', 'cs-opt-good', 'cs-opt-good'])
  })

  await press('Escape')
  check('and the progress is 4 of 4 in the good colour', () => {
    assert.deepEqual(rows(), ['Hardware tools: On', 'Set up my Chromatic: 4 of 4'])
    assert.equal(tones()[1], 'cs-opt-good')
  })
})
