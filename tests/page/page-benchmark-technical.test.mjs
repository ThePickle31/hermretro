import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const result = { state: 'finished', seconds: 60, error: null, calls: 5, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 5 }
  const batch = {
    id: '2026-12-05_19-23-47', state: 'finished', stop: false, started: 1796528627, prompt: { name: 'Rooftop', text: 'Make a cat platformer.' },
    runs: [{ place: 1, folder: '01-x', ...opus, state: 'finished', started: 1796528627, result, game: { title: null, made: false, playable: false }, chat: 'chat-1', watch: 'chat-1' }]
  }
  const at = 1796528700
  const wrapped = (id, calls) => ({ id, function: { name: 'tool_call', arguments: JSON.stringify({ calls }) } })
  const read = { name: 'read_file', arguments: { path: 'src/main.c' } }
  const build = { name: 'chromatic_rom_build', arguments: {} }
  const rows = [
    { role: 'user', text: 'Make a cat platformer.', timestamp: at },
    { role: 'assistant', text: '', timestamp: at + 1, tool_calls: [{ id: 'r1', function: { name: 'write_file', arguments: '{"path":"a.c"}' } }] },
    { role: 'tool', tool_call_id: 'r1', tool_name: 'write_file', text: '{"wrote":"a.c"}', timestamp: at + 2 },
    { role: 'assistant', text: '', timestamp: at + 3, tool_calls: [{ id: 'r1', function: { name: 'write_file', arguments: '{"path":"b.c"}' } }] },
    { role: 'tool', tool_call_id: 'r1', tool_name: 'write_file', text: '{"wrote":"b.c"}', timestamp: at + 4 },
    { role: 'assistant', text: '', timestamp: at + 5, tool_calls: [wrapped('w1', [read, build])] },
    { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', args: { calls: [build] }, text: '{"buildRef":"built"}', timestamp: at + 6 },
    { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', args: { calls: [read] }, text: '{"ok":true}', timestamp: at + 7 },
    { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', text: '{"hidden":true}', display_kind: 'hidden', timestamp: at + 7.5 },
    { role: 'assistant', text: '', timestamp: at + 8, tool_calls: [{ id: 't1', function: { name: 'terminal', arguments: '{"command":"make","timeout":60}' } }] },
    { role: 'tool', tool_call_id: 't1', tool_name: 'terminal', text: 'built', timestamp: at + 9 }
  ]

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
  scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
  scenario.byMethod['session.transcript'] = params => ({ session_id: params.session_id, rows: params.cursor ? [] : rows, next_cursor: params.cursor ?? 'after-1', reset: !params.cursor })
  const view = () => document.querySelector('.cs-bm-batch')
  const chat = () => document.querySelector('.cs-bm-one .cs-bm-chat')
  const radios = () => [...chat().querySelectorAll('.cs-bm-chat-head [role="radio"]')]
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const code = (exchange, label) => [...exchange.querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === label)?.querySelector('pre').textContent ?? null

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-history button')))
  await click('Rooftop', document.querySelector('.cs-bm-history'))
  await until('the batch is open', () => Boolean(view()?.querySelector('.cs-cart')))
  await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-wk')))

  check('the readings are one Tab stop, Simple first', () => {
    assert.deepEqual(radios().map(node => [node.textContent, node.getAttribute('aria-checked'), node.tabIndex]), [['Simple', 'true', 0], ['Technical', 'false', -1]])
  })
  await act(async () => { radios()[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })) })
  check('an arrow key picks the next reading', () => {
    assert.deepEqual(radios().map(node => [node.getAttribute('aria-checked'), node.tabIndex]), [['false', -1], ['true', 0]])
    assert.ok(document.activeElement === radios()[1], 'focus follows the pick')
  })

  check('a call id used twice keeps each call with what it sent and its own result', () => {
    const [first, second] = [...chat().querySelectorAll('.cs-bm-io')]
    assert.deepEqual([code(first, 'Sent'), code(first, 'Returned')], ['{\n  "path": "a.c"\n}', '{\n  "wrote": "a.c"\n}'])
    assert.deepEqual([code(second, 'Sent'), code(second, 'Returned')], ['{\n  "path": "b.c"\n}', '{\n  "wrote": "b.c"\n}'])
  })
  check('the members of one wrapped call each keep their own result, never a hidden row', () => {
    const [, , reading, building] = [...chat().querySelectorAll('.cs-bm-io')]
    assert.deepEqual([reading.querySelector('code').textContent, code(reading, 'Sent'), code(reading, 'Returned')], ['read_file', '{\n  "path": "src/main.c"\n}', '{\n  "ok": true\n}'])
    assert.deepEqual([building.querySelector('code').textContent, code(building, 'Sent'), code(building, 'Returned')], ['chromatic_rom_build', 'no arguments', '{\n  "buildRef": "built"\n}'])
    assert.ok(!/hidden/.test(chat().textContent))
  })
  check('a terminal call with more than its command shows every argument it sent', () => {
    const terminal = [...chat().querySelectorAll('.cs-bm-io')].at(-1)
    assert.equal(code(terminal, 'Sent'), '{\n  "command": "make",\n  "timeout": 60\n}')
    assert.equal(code(terminal, 'Returned'), 'built')
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'] })
