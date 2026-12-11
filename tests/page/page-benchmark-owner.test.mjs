// What the owner does with an ended batch on the Benchmark page: a rating, the same batch run again, the export,
// a game kept as their own, a run's chat opened, what a run did step by step, batches read side by side, and
// batches deleted, one or several.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' }
  ]
  const result = more => ({
    state: 'finished', seconds: 1200, error: null, calls: 200, cost: { usd: 12, status: 'estimated' }, tokens: {},
    tools: { chromatic_rom_build: 2 }, tool_errors: 4, builds: 2, tool_calls: 40, ...more
  })
  const made = { title: 'Bolt Bounce', made: true, playable: true }
  const batch = (id, runs) => ({
    id, state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, effort: 'max', turns: 60,
    runs: runs.map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, rating: null, kept: false, chat: `chat-${index + 1}`, ...run }))
  })
  const first = batch('2026-12-04_10-00-00', [
    { state: 'finished', result: result({}), game: made },
    { state: 'finished', result: result({ seconds: 2400, cost: { usd: 8, status: 'estimated' }, tool_errors: 0 }), game: made }
  ])
  // The same models again: one finished slower, the other failed and counts toward nothing but how many finished.
  const second = batch('2026-12-03_10-00-00', [
    { state: 'finished', result: result({ seconds: 1800, cost: { usd: 10, status: 'estimated' }, tool_errors: 2 }), game: made, rating: 5 },
    { state: 'failed', result: result({ state: 'failed', seconds: 30, cost: { usd: 1, status: 'estimated' } }), game: { title: null, made: false, playable: false }, chat: null }
  ])
  // A third: the first model finished its chat without making a game, which is finished and counts toward no number.
  const third = batch('2026-12-02_10-00-00', [
    { state: 'finished', result: result({ seconds: 5, cost: { usd: 0, status: 'estimated' }, tool_errors: 0, builds: 0 }), game: { title: null, made: false, playable: false } }
  ])
  const backend = { batches: [first, second, third], refuse: null }
  const asked = { rate: [], start: [], export: [], keep: [], timeline: [], compare: [], delete: [] }
  const answer = more => backend.refuse ? { ok: false, code: 'X', error: backend.refuse } : { ok: true, ...more }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pairs[0].model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
  scenario.byMethod[rpc('benchmark_rate')] = params => {
    asked.rate.push([params.store, params.batch, params.run, params.stars])
    if (!backend.refuse) {
      backend.batches.find(item => item.id === params.batch).runs.find(run => run.folder === params.run).rating = params.stars
    }
    return answer({ rating: params.stars })
  }
  scenario.byMethod[rpc('benchmark_run_start')] = params => {
    asked.start.push(params)
    if (backend.refuse) return answer()
    const started = { ...batch('2026-12-04_11-00-00', [{ state: 'running', result: null, game: { title: null, made: false, playable: false } }, { state: 'waiting', result: null, game: { title: null, made: false, playable: false } }]), state: 'running' }
    backend.batches = [started, ...backend.batches]
    return { ok: true, batch: started }
  }
  scenario.byMethod[rpc('benchmark_export')] = params => {
    asked.export.push(params.batch)
    return answer({ path: '/home/u/benchmark/batch/x/export.json' })
  }
  scenario.byMethod[rpc('benchmark_batch_delete')] = params => {
    asked.delete.push(params.batches)
    if (backend.refuse) return answer()
    backend.batches = backend.batches.filter(item => !params.batches.includes(item.id))
    return { ok: true, deleted: params.batches }
  }
  scenario.byMethod[rpc('benchmark_keep')] = params => {
    asked.keep.push([params.batch, params.run])
    if (!backend.refuse) first.runs[0].kept = true
    return answer({ game: 'abcd' })
  }
  scenario.byMethod[rpc('benchmark_timeline')] = params => {
    asked.timeline.push(params.run)
    return {
      ok: true, more: 3, errors: { terminal: 2, write_file: 1 },
      steps: [
        { at: 4, tool: 'write_file', calls: 3, errors: 1, seconds: 2 },
        { at: 3725, tool: 'chromatic_rom_build', calls: 1, errors: 0, seconds: 9 },
        { at: null, tool: 'terminal', calls: 2, errors: 2, seconds: 1 }
      ]
    }
  }
  scenario.byMethod[rpc('benchmark_compare')] = params => {
    asked.compare.push(params.batches)
    return answer({ batches: params.batches.map(id => backend.batches.find(item => item.id === id)) })
  }

  const view = () => document.querySelector('.cs-bm-batch')
  const one = () => document.querySelector('.cs-bm-one')
  const shelf = () => document.querySelector('.cs-bm-shelf')
  const list = () => document.querySelector('.cs-bm-all-batches')
  const listed = () => list()?.querySelectorAll('li').length ?? 0
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const press = async node => {
    assert.ok(node, 'nothing to press')
    await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const stars = within => [...within.querySelectorAll('.cs-bm-stars [role="radio"]')]
  const lit = within => stars(within).filter(node => node.classList.contains('on')).length
  const button = (within, text) => [...within.querySelectorAll('button')].find(node => node.textContent === text)

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches stand on the floor', () => shelf()?.querySelectorAll('.cs-bm-stack').length === 3)
  await click('All batches', shelf())
  await until('the batches are listed', () => listed() === 3)

  await click('Select', list())
  check('nothing is compared or deleted until batches are ticked', () => {
    assert.equal(button(list(), 'Compare').disabled, true)
    assert.equal(button(list(), 'Delete').disabled, true)
  })
  const boxes = [...list().querySelectorAll('input[type="checkbox"]')]
  await press(boxes[0])
  check('one batch is not enough to compare', () => {
    assert.equal(button(list(), 'Compare').disabled, true)
  })
  await press(boxes[1])
  check('two are', () => {
    assert.equal(button(list(), 'Compare 2').disabled, false)
  })
  await press(boxes[2])
  check('a batch is ticked by its name and date', () => {
    assert.match(list().querySelector('input').getAttribute('aria-label'), /^Choose Bolt Bounce, /)
  })
  await press(button(list(), 'Compare 3'))
  await until('the batches are side by side', () => Boolean(document.querySelector('.cs-bm-models tbody tr')))
  check('a row per model says how many of its runs finished and what they came to on average, the best marked', () => {
    assert.deepEqual(asked.compare, [[first.id, second.id, third.id]])
    const rows = [...document.querySelectorAll('.cs-bm-models tbody tr')].map(row => [...row.children].map(cell => [cell.textContent, cell.classList.contains('best')]))
    assert.equal(rows[0][0][0].startsWith('Claude Opus 5.5'), true)
    assert.deepEqual(rows[0].slice(1), [['3 of 3', false], ['25 min', true], ['$11.00', false], ['40', true], ['3', false], ['2', true], ['5.0 ★', false]])
    assert.deepEqual(rows[1].slice(1), [['1 of 2', false], ['40 min', false], ['$8.00', true], ['40', false], ['0', true], ['2', false], ['—', false]])
    assert.deepEqual([...document.querySelectorAll('.cs-bm-compared li')].map(item => item.lastChild.textContent), ['GB Studio', 'GB Studio', 'GB Studio'])
    assert.deepEqual([...document.querySelectorAll('.cs-bm-models tbody tr')].map(row => row.querySelector('th .cs-bm-run-col > .cs-bm-note').textContent), ['GB Studio', 'GB Studio'])
  })
  await act(async () => emit({ type: 'plugin.hermretro.benchmark', payload: { batches: [third.id], deleted: true } }))
  await until('back at the list', () => Boolean(list()))
  check('a batch deleted in another window closes the comparison it is in, back to the list with nothing ticked', () => {
    assert.ok(document.querySelector('.cs-bm-compared') === null, 'the comparison is closed')
    assert.equal(list().querySelectorAll('input').length, 0)
  })

  await press(list().querySelector('.cs-bm-open'))
  await until('the batch is open', () => Boolean(view()?.querySelector('.cs-bm-stars')))
  check('each run that ended has five stars, none chosen', () => {
    assert.equal(view().querySelectorAll('.cs-bm-stars').length, 2)
    assert.equal(view().querySelector('[role="radiogroup"]').getAttribute('aria-label'), 'Your rating of Claude Opus 5.5')
    assert.deepEqual(stars(view()).slice(0, 5).map(node => node.getAttribute('aria-label')), ['1 star', '2 stars', '3 stars', '4 stars', '5 stars'])
    assert.equal(lit(view()), 0)
  })
  await press(stars(view())[3])
  await until('four stars are lit', () => lit(view()) === 4)
  check('a star pressed is the rating of that run', () => {
    assert.deepEqual(asked.rate, [['store-1', first.id, '01-x', 4]])
    assert.equal(stars(view())[3].getAttribute('aria-checked'), 'true')
  })
  await press(stars(view())[3])
  await until('no star is lit', () => lit(view()) === 0)
  check('the chosen star pressed again takes the rating away', () => {
    assert.deepEqual(asked.rate[1], ['store-1', first.id, '01-x', null])
  })
  backend.refuse = 'The disk is full.'
  await press(stars(view())[9])
  await until('the refusal is said', () => Boolean(view().querySelector('.cs-bm-stars [role="alert"]')))
  check('a rating the store refused is said under the stars and lights none', () => {
    assert.equal(view().querySelector('.cs-bm-stars [role="alert"]').textContent, 'The disk is full.')
    assert.equal(lit(view()), 0)
  })
  backend.refuse = null

  await press(button(view(), 'Export'))
  await until('the export is shown', () => scenario.revealed === '/home/u/benchmark/batch/x/export.json')
  check('the export is asked for this batch and shown where it is', () => {
    assert.deepEqual(asked.export, [first.id])
  })

  await press(view().querySelector('.cs-cart'))
  await until('the run is open with its steps', () => Boolean(one()?.querySelector('.cs-bm-steps li')))
  check('what the run did is a line per step: when, what, how often and its mistakes', () => {
    assert.deepEqual(asked.timeline, ['01-x'])
    assert.deepEqual(
      [...one().querySelectorAll('.cs-bm-steps li')].map(row => [...row.children].map(part => part.textContent)),
      [['0:04', 'Wrote a file', '×3', '1 mistake'], ['1:02:05', 'Built the game'], ['', 'Ran a command', '×2', '2 mistakes']]
    )
    assert.equal(one().querySelector('.cs-bm-steps .cs-bm-note').textContent, '3 more')
    const mistakes = [...one().querySelectorAll('.cs-bm-side .cs-bm-list')].find(table => table.querySelector('caption').textContent === 'Mistakes')
    assert.deepEqual([...mistakes.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent)), [['terminal', '2'], ['write_file', '1']])
    assert.ok(one().querySelector('.cs-bm-under > .cs-bm-steps'), 'a run with no chat to read shows what happened in its place')
    assert.ok(!one().querySelector('.cs-bm-chat'))
  })
  await press(button(one(), 'Open the chat'))
  check('the run\'s chat opens in Hermes', () => {
    assert.deepEqual(scenario.calls.filter(call => call[0] === 'openSession').map(call => call[1]), ['chat-1'])
  })
  backend.refuse = 'The game is larger than 50 MB.'
  await press(button(one(), 'Keep'))
  await until('the refusal is said', () => Boolean(one().querySelector('.cs-bm-who [role="alert"]')))
  check('a game the library refused is not said to be kept', () => {
    assert.equal(one().querySelector('.cs-bm-who [role="alert"]').textContent, 'The game is larger than 50 MB.')
    assert.equal(button(one(), 'Keep').disabled, false)
  })
  backend.refuse = null
  await press(button(one(), 'Keep'))
  await until('the game is kept', () => Boolean(button(one(), 'In your games')))
  check('a kept game is said to be among the games and cannot be kept twice', () => {
    assert.deepEqual(asked.keep, [[first.id, '01-x'], [first.id, '01-x']])
    assert.equal(button(one(), 'In your games').disabled, true)
  })
  await click('‹ Bolt Bounce', one())
  await until('back at the batch', () => Boolean(view()))

  await press(button(view(), 'Run again'))
  await until('the new batch is open', () => /Running/.test(view()?.querySelector('.cs-bm-top .cs-bm-state')?.textContent ?? ''))
  check('the same prompt, models, effort and turn limit start a new batch, which is opened', () => {
    assert.equal(asked.start.length, 1)
    const { request, store, ...rest } = asked.start[0]
    assert.equal(request.length, 16)
    assert.deepEqual({ store, ...rest }, { store: 'store-1', prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, models: pairs, effort: 'max', turns: 60 })
    assert.ok(!button(view(), 'Run again') && !button(view(), 'Export'), 'a running batch is neither run again nor exported')
    assert.equal(view().querySelectorAll('.cs-bm-stars').length, 0)
  })
  await click('‹ All batches', view())
  await until('back at the list', () => listed() === 4)
  await click('Select', list())
  check('a batch that runs cannot be compared', () => {
    assert.deepEqual([...list().querySelectorAll('input')].map(box => box.disabled), [true, false, false, false])
  })
  await press(list().querySelectorAll('.cs-bm-open')[1])
  await until('the ended batch is open', () => Boolean(button(view() ?? document, 'Run again')))
  check('nothing is run again while a batch runs', () => {
    assert.equal(button(view(), 'Run again').disabled, true)
    assert.equal(button(view(), 'Export').disabled, false)
  })

  const dialog = () => document.querySelector('[role="dialog"]')
  await press(button(view(), 'Delete'))
  await until('the delete is asked', () => Boolean(dialog()))
  check('nothing is deleted until the dialog says so', () => {
    assert.match(dialog().textContent, /Delete Bolt Bounce\?/)
    assert.deepEqual(asked.delete, [])
  })
  backend.refuse = 'Hermes is still busy with a chat of this batch. Nothing was deleted.'
  await press(button(dialog(), 'Delete'))
  await until('the refusal is said', () => Boolean(view()?.querySelector('[role="alert"]')))
  check('a refused delete stays on the batch and says why', () => {
    assert.deepEqual(asked.delete, [[first.id]])
    assert.equal(view().querySelector('[role="alert"]').textContent, backend.refuse)
  })
  backend.refuse = null
  await press(button(view(), 'Delete'))
  await until('the delete is asked again', () => Boolean(dialog()))
  await press(button(dialog(), 'Delete'))
  await until('back at the list without it', () => listed() === 3)
  check('a deleted batch is gone from the list', () => {
    assert.deepEqual(asked.delete[1], [first.id])
    assert.ok(!backend.batches.some(item => item.id === first.id))
  })
  await click('Select', list())
  const ended = [...list().querySelectorAll('input')].slice(1)
  await press(ended[0])
  await press(ended[1])
  await press(button(list(), 'Delete 2'))
  await until('the delete of both is asked', () => Boolean(dialog()))
  check('the dialog says how many', () => {
    assert.match(dialog().textContent, /Delete 2 batches\?/)
  })
  await press(button(dialog(), 'Delete'))
  await until('only the running batch is left', () => listed() === 1)
  check('the batches ticked are deleted in one ask', () => {
    assert.deepEqual(asked.delete[2], [second.id, third.id])
    assert.equal(button(list(), 'Delete').disabled, true)
  })

  const last = backend.batches[0]
  backend.batches = []
  await act(async () => emit({ type: 'plugin.hermretro.benchmark', payload: { batches: [last.id], deleted: true } }))
  await until('the setup is back', () => Boolean(document.querySelector('.cs-bm-box')))
  check('with its last batch gone the list gives way to the setup, its floor empty', () => {
    assert.ok(!list() && !shelf())
  })
  backend.batches = [second]
  await act(async () => emit({ type: 'plugin.hermretro.benchmark', payload: {} }))
  await until('the new batch stands on the floor', () => shelf()?.querySelectorAll('.cs-bm-stack').length === 1)
  check('and a batch run after that stands on the floor, the list not opened again', () => assert.ok(!list()))
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkTimeline', 'benchmarkCompare'] })
