// A run that ends while a read of its chat is still out, the chat deleted in Hermes: the last read is refused first,
// the earlier one after it, and what happened stays in the chat's place.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const run = { place: 1, folder: '01-x', ...opus, state: 'running', started: Date.now() / 1000 - 90, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'local-run-1', live: null }
  let batch = { id: '2026-12-05_19-23-47', state: 'running', stop: false, started: 1796528627, prompt: { name: 'Nous test', text: 'Make a cat platformer.' }, runs: [run] }
  const reads = []

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [opus], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
  scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
  scenario.byMethod[rpc('benchmark_timeline')] = () => ({ ok: true, more: 0, errors: {}, steps: [{ at: 4, tool: 'write_file', calls: 1, errors: 0, seconds: 1 }] })
  scenario.byMethod['session.transcript'] = () => new Promise((_, refuse) => reads.push(() => refuse(new Error('not_found'))))
  const view = () => document.querySelector('.cs-bm-batch')
  const one = () => document.querySelector('.cs-bm-one')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  holdTimers()
  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
  await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the chat is being read', () => reads.length === 1 && Boolean(one()?.querySelector('.cs-bm-chat')))

  batch = { ...batch, state: 'finished', runs: [{ ...run, state: 'finished', chat: 'local-run-1', result: { state: 'finished', seconds: 600, error: null, calls: 1, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }] }
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
  await until('the ended run reads its chat once more', () => reads.length === 2)
  await act(async () => { reads[1]() })
  await until('what happened shows in the chat\'s place', () => Boolean(one()?.querySelector('.cs-bm-under > .cs-bm-steps li')))
  await act(async () => { reads[0]() })
  await settle()
  check('the earlier read\'s refusal, arriving last, leaves what happened in place', () => {
    assert.ok(!one().querySelector('.cs-bm-chat'))
    assert.ok(one().querySelector('.cs-bm-under > .cs-bm-steps li'))
    assert.equal(reads.length, 2)
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkTimeline'] })
