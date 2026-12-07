import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const at = 1796528700
  const long = JSON.stringify({ lines: Array.from({ length: 40 }, (_, index) => `line ${index}`) })
  const running = { place: 1, folder: '01-x', ...opus, state: 'running', started: at, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'chat-1', live: { tokens: {}, calls: 1, cost: null, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }
  let batch = { id: '2026-12-05_19-23-47', state: 'running', stop: false, started: at, prompt: { name: 'Rooftop', text: 'Make a cat platformer.' }, runs: [running] }
  const call = { id: 'w1', function: { name: 'read_file', arguments: '{"path":"a.c"}' } }
  const rows = [
    { role: 'user', text: 'Make a cat platformer.', timestamp: at },
    { role: 'assistant', text: '', timestamp: at + 1, tool_calls: [call] },
    { role: 'tool', tool_call_id: 'w1', tool_name: 'read_file', text: long, timestamp: at + 2 }
  ]
  const messages = [
    { role: 'assistant', content: '', timestamp: at + 1, tool_calls: [call] },
    { role: 'tool', tool_call_id: 'w1', content: long, timestamp: at + 2 }
  ]

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
  scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
  scenario.byMethod[rpc('benchmark_transcript')] = () => ({ ok: true, transcript: { partial: false, messages, cut: { '0:w1': { returned: 90_000 } }, seconds: {}, next: null } })
  scenario.byMethod['session.transcript'] = params => ({ session_id: params.session_id, rows: params.cursor ? [] : rows, next_cursor: params.cursor ?? 'after-1', reset: !params.cursor })
  const view = () => document.querySelector('.cs-bm-batch')
  const chat = () => document.querySelector('.cs-bm-one .cs-bm-chat')
  const returned = () => [...chat().querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === 'Returned')
  const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  holdTimers()
  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
  await press(view().querySelector('.cs-cart'))
  await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-turn')))
  await press(chat().querySelector('.cs-bm-chat-head [role="radio"]:nth-child(2)'))
  await until('Technical shows the step', () => Boolean(chat().querySelector('.cs-bm-io')))
  await press(returned().querySelector('.cs-bm-all'))
  check('the running run\'s result is shown whole', () => assert.ok(!returned().querySelector('.cs-bm-all'), 'Show all is gone'))

  batch = { ...batch, state: 'finished', runs: [{ ...running, state: 'finished', live: null, chat: 'chat-1', result: { state: 'finished', seconds: 60, calls: 1, cost: null, tokens: {}, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }] }
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
  await until('Technical reads the stored turn', () => /Model call 1/.test(chat()?.textContent ?? ''))

  check('the stored turn\'s cut result offers Show all again', () => {
    assert.ok(Boolean(returned().querySelector('.cs-bm-all')), 'Show all is offered')
    assert.match(chat().querySelector('.cs-bm-io-meta').textContent, /returned 90k characters/)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkTranscript'] })
