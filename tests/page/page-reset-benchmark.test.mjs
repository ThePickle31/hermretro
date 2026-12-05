// The factory reset's Benchmark part: offered only where the benchmark holds something, kept unless the user says
// otherwise, deleted after Games, and never deleted while it is not offered.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, dom, scenario, settingsPages, mount, settle, click, check, typeInto }) => {
  const document = dom.window.document
  const STUDIO = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }
  const HOME = { connectionId: 'local', profile: 'default', targetProfile: 'default' }
  const log = []
  const stops = []
  const parts = {
    games: { bytes: 130e6, count: 14 }, history: { bytes: 31e6 }, chats: { count: 2 }, profile: { ours: true }, settings: {},
    toolchain: { bytes: 2.4e9, custom: false }, logs: { bytes: 15e6 }, benchmark: { bytes: 0 }
  }

  scenario.routes = [STUDIO, HOME]
  scenario.byMethod['plugin.hermretro.status'] = () => ({ ok: true, plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } }, profile: { studio: { exists: true, ours: true, installed: true } } })
  scenario.byMethod['plugins.manage'] = params => { log.push(`update:${params.action}`); return { ok: true, unchanged: true } }
  scenario.byMethod['plugin.hermretro.studio_profile'] = () => ({ ok: true })
  scenario.byMethod['plugin.hermretro.reset_plan'] = () => ({ ok: true, parts })
  scenario.requestProfileHook = (route, method, params) => {
    if (route.profile === 'default') {
      const answer = scenario.byMethod[method]
      if (!answer) throw Object.assign(new Error('unknown method'), { code: -32601 })
      return typeof answer === 'function' ? answer(params) : answer
    }
    if (method === 'plugin.hermretro.status') return { ...scenario.byMethod['plugin.hermretro.status'](), profile: { is_studio: true } }
    if (method === 'plugin.hermretro.reset_plan') return { ok: true, parts }
    if (method === 'plugin.hermretro.reset') { log.push(params.part); if (params.part === 'stop') stops.push(params.parts); return { ok: true, removed_bytes: 1e6 } }
    if (method === 'session.active_list') return { sessions: [] }
    if (method === 'plugins.manage') { log.push(`studio:${params.action}`); return { ok: true, gateway_reloaded: true } }
    throw new Error(`unexpected ${method}`)
  }
  const dialog = () => document.querySelector('[role=dialog]')
  const said = () => dialog()?.textContent.replace(/\s+/g, ' ') ?? ''
  const choice = label => [...document.querySelectorAll('[data-segmented]')].find(node => node.getAttribute('aria-label') === label)
  const chosen = label => choice(label).querySelector('[aria-pressed=true]').textContent
  const pick = async (label, value) => {
    const button = [...choice(label).querySelectorAll('button')].find(node => node.textContent === value)
    await act(async () => { button.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const open = async () => {
    await click('Factory reset…'); await settle(40)
  }
  const confirm = async () => {
    await click('Continue', dialog())
    await typeInto(dialog().querySelector('input'), 'reset')
    await click('Reset', dialog()); await settle(60)
  }

  await mount(settingsPages[0])
  await open()
  check('a benchmark that holds nothing is not a part of the reset', () => {
    assert.ok(!choice('Benchmark'))
    assert.doesNotMatch(said(), /Benchmark/)
  })
  await click('Delete everything', dialog())
  await pick('Studio profile', 'Keep')
  await confirm()
  check('deleting everything does not ask for a part that was not offered', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'games', 'chats', 'settings', 'toolchain', 'update:update'])
    assert.doesNotMatch(said(), /Benchmark/)
  })
  await click('Close', dialog())

  parts.benchmark = { bytes: 48e6 }
  log.length = 0
  await open()
  check('a benchmark with something in it is a part of its own, kept at first like the games', () => {
    assert.match(said(), /Benchmark48\.0 MB/)
    assert.deepEqual(['Games', 'Benchmark'].map(chosen), ['Keep', 'Keep'])
    assert.deepEqual([...dialog().querySelectorAll('[role=group]')].map(node => node.getAttribute('aria-label')).slice(0, 3), ['Games', 'Benchmark', 'Build history'])
  })
  await pick('Studio profile', 'Keep')
  await click('Continue', dialog())
  check('kept, it is listed under Keep with its size', () => {
    assert.match(said(), /Keep.*Benchmark48\.0 MB/)
  })
  await click('Back', dialog())
  await pick('Benchmark', 'Delete')
  await confirm()
  check('chosen for deletion alone, it goes where the games would and the games stay', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'benchmark', 'chats', 'settings', 'toolchain', 'update:update'])
  })
  await click('Close', dialog())

  log.length = 0
  await open()
  await pick('Studio profile', 'Keep')
  await pick('Games', 'Delete')
  await pick('Benchmark', 'Delete')
  await confirm()
  check('with the games it goes after them and before the chats', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'games', 'benchmark', 'chats', 'settings', 'toolchain', 'update:update'])
  })
  check('the stop names every part to come, so the backend can refuse one before anything stops', () => {
    assert.deepEqual(stops.at(-1), ['history', 'logs', 'games', 'benchmark', 'chats', 'settings', 'toolchain'])
  })
})
