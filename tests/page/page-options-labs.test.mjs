import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SETTING = 'plugin.hermretro.plugin_setting'
const SETTINGS = { auto_update: true, hardware_enabled: false, live_player: true, image_generation: true }

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
  buildScenario({ selected: 'new' })
  const withStatus = extra => { scenario.status = answered({ ...complete, hardware_enabled: false, ...extra }) }
  withStatus({ flag_benchmark: false })
  await render()

  const doc = dom.window.document
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
  const arrows = () => doc.querySelectorAll('.cs-opt-row button').length
  const pages = () => [...doc.querySelectorAll('nav[aria-label="Studio pages"] button')].map(button => button.textContent)
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }

  await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await click('Labs', doc.querySelector('.cs-opt-tabs'))
  check('Labs shows the Benchmark page switch as the status has it', () => {
    assert.deepEqual(rows(), ['Benchmark page: Off'])
    assert.equal(arrows(), 2)
    assert.deepEqual(hints(), ['↑↓Move', '←→Change', 'EscBack'])
    assert.ok(!pages().includes('Benchmark'))
  })

  scenario.status = { isPending: true, isFetching: true, data: undefined }
  await render()
  check('with no status yet the row shows nothing and cannot change', () => {
    assert.deepEqual(rows(), ['Benchmark page: '])
    assert.equal(arrows(), 0)
  })

  withStatus({})
  await render()
  check('a status without the setting leaves the row unchangeable too', () => {
    assert.deepEqual(rows(), ['Benchmark page: '])
    assert.equal(arrows(), 0)
  })

  for (const saved of [false, true]) {
    withStatus({ flag_benchmark: saved, flags: ['benchmark'], env_flags: ['benchmark'] })
    await render()
    await press('ArrowRight')
    check(`a flag the environment turns on shows On and cannot be switched here, saved ${saved ? 'On' : 'Off'}`, () => {
      assert.deepEqual(rows(), ['Benchmark page: On'])
      assert.equal(arrows(), 0)
      assert.deepEqual(hints(), ['↑↓Move', 'EscBack'])
      assert.ok(!(SETTING in scenario.paramsByMethod))
    })
  }

  withStatus({ flag_benchmark: false })
  await render()

  scenario.byMethod[SETTING] = { ok: true, settings: { ...SETTINGS, flag_benchmark: true } }
  const next = doc.querySelector('[aria-label="Next Benchmark page"]')
  next.focus()
  await act(async () => { next.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
  await settle()
  check('a click on its value writes the setting, shows the answer and asks for the status again', () => {
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_benchmark', value: true })
    assert.deepEqual(rows(), ['Benchmark page: On'])
    assert.deepEqual(scenario.invalidated.at(-1), ['hermretro', 'status'])
    assert.deepEqual(scenario.notices, [])
  })

  scenario.status = answered({ ...complete, hardware_enabled: false, flag_benchmark: true, flags: ['benchmark'] })
  await render()
  check('a status answer listing the flag puts the Benchmark page in the nav', () => {
    assert.ok(pages().includes('Benchmark'))
    assert.deepEqual(rows(), ['Benchmark page: On'])
  })

  scenario.byMethod[SETTING] = { ok: false, code: 'NOT_STUDIO', error: 'Not here.' }
  await press('ArrowRight')
  check('then the arrows change it from where the click left the focus, and a refusal is a notice', () => {
    assert.ok(doc.querySelector('.cs-opt-box').contains(doc.activeElement))
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_benchmark', value: false })
    assert.deepEqual(scenario.notices, [{ kind: 'error', message: 'Not here.' }])
    assert.deepEqual(rows(), ['Benchmark page: On'])
  })

  scenario.byMethod[SETTING] = () => { throw new Error('socket closed') }
  await press('ArrowLeft')
  check('a failed call is a notice too', () => {
    assert.deepEqual(scenario.notices.at(-1), { kind: 'error', message: 'socket closed' })
    assert.deepEqual(rows(), ['Benchmark page: On'])
  })
})
