// The Benchmark page's results: an ended batch's prompt and totals, its verdicts, its board ranked and sorted with the
// best of each number, the tool calls by kind of work, a number Hermes did not report shown as a dash, a chat that
// made no game winning nothing, two runs of one model told apart, and one run in full.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const pairs = [
    { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
    { provider: 'openai-codex', model: 'gpt-6.1-sol' },
    { provider: 'claude-sub', model: 'claude-sonnet-5-5' },
    { provider: 'anthropic', model: 'claude-sonnet-5-5' },
    { provider: 'openai-codex', model: 'gpt-6-luna' }
  ]
  const result = more => ({
    state: 'finished', seconds: 1320, error: null, calls: 212, cost: { usd: 12.8, status: 'estimated' },
    tokens: { input: 1204, output: 171020, reasoning: null, cache_read: 31_400_000, cache_write: 702_000 },
    tools: { chromatic_rom_build: 1, terminal: 40 }, tool_errors: 4, builds: 1, tool_calls: 41, ...more
  })
  const ended = {
    id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, effort: 'high',
    runs: [
      { state: 'finished', result: result({}), game: { title: 'Bolt Bounce', made: true, playable: true } },
      // Cheaper and slower, with no price reported for its mistakes' sake: zero mistakes is a number and counts.
      { state: 'finished', result: result({ seconds: 2040, cost: { usd: 9.42, status: 'estimated' }, tool_errors: 0, builds: 4, tools: { chromatic_rom_build: 4, write_file: 9, web_search: 2 }, tool_calls: 15 }), game: { title: 'Bolt Bounce', made: true, playable: true } },
      // Failed sooner and cheaper than both: it is nobody's best.
      { state: 'failed', result: result({ state: 'failed', seconds: 60, cost: { usd: null, status: 'unknown' }, error: 'The provider refused the request.', tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: null, made: false, playable: false } },
      // Finished for nothing, without making a game: it wins nothing either.
      { state: 'finished', result: result({ seconds: 300, cost: { usd: 0, status: 'estimated' }, tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: null, made: false, playable: false } },
      { state: 'incomplete', result: result({ state: 'incomplete', seconds: 600, cost: { usd: 3, status: 'estimated' }, error: 'The chat ended before its game was presented.', tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: 'Bolt Bounce', made: true, playable: true } }
    ].map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, ...run }))
  }
  const backend = { batches: [ended] }
  const covers = []

  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pairs[0].model, pairs[2].model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make Bolt Bounce.', models: [pairs[0]], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
  scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
  scenario.byMethod[rpc('benchmark_cover')] = params => {
    covers.push(params.run)
    return { ok: true, cover: params.run === '01-x' ? 'data:image/png;base64,AAAA' : null }
  }
  const view = () => document.querySelector('.cs-bm-batch')
  const one = () => document.querySelector('.cs-bm-one')
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }
  const openRun = async name => {
    const cart = view().querySelector(`.cs-cart[aria-label="${name}"]`)
    assert.ok(cart, 'cartridge not found: ' + name)
    await act(async () => { cart.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const rows = () => [...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)')]
  const order = () => rows().map(row => row.querySelector('.cs-cart').getAttribute('aria-label'))
  const sorter = label => [...view().querySelectorAll('.cs-bm-row.head button')].find(node => node.textContent === label)
  const sorted = () => [...view().querySelectorAll('[role="columnheader"]')].map(node => node.getAttribute('aria-sort'))
  const cells = label => {
    const column = [...view().querySelectorAll('.cs-bm-row.head > *')].slice(3).findIndex(node => node.textContent === label)

    return rows().map(row => row.querySelectorAll('.cs-bm-measure')[column]).map(node => [node.querySelector('b').textContent, node.classList.contains('best')])
  }
  const kinds = () => [...view().querySelectorAll('.cs-bm-kinds tbody tr')].map(row => [...row.children].map(cell => cell.textContent))
  const press = async node => {
    assert.ok(node, 'nothing to press')
    await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }

  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-history button')))
  check('an ended batch is listed by its prompt with how many finished, and is not opened by itself', () => {
    assert.match(document.querySelector('.cs-bm-history').textContent, /Bolt Bounce.*3 of 5 finished/)
    assert.ok(!view(), 'no batch open')
  })

  await click('Bolt Bounce', document.querySelector('.cs-bm-history'))
  await until('the batch is open', () => Boolean(view()?.querySelector('.cs-bm-wins')))
  check('the prompt is under the title with the batch\'s totals over its runs', () => {
    assert.equal(view().querySelector('.cs-bm-asked p').textContent, 'Make Bolt Bounce.')
    assert.deepEqual(
      [...view().querySelectorAll('.cs-bm-asked dl > div')].map(node => [node.querySelector('dt').textContent, node.querySelector('dd').textContent]),
      [['Finished', '3 of 5'], ['Effort', 'High'], ['Time', '1 h 12 min'], ['Cost', '—']]
    )
  })
  check('the verdicts name only runs that finished with a game', () => {
    assert.deepEqual(
      [...view().querySelectorAll('.cs-bm-wins > div')].map(node => [...node.querySelectorAll(':scope > small, :scope > b, :scope > span')].map(part => part.textContent)),
      [['Fastest', 'Claude Opus 5.5', '22 min'], ['Cheapest to finish', 'GPT-6.1 Sol', '$9.42'], ['Fewest mistakes', 'GPT-6.1 Sol', '0']]
    )
  })
  check('the board ranks the runs that finished with a game by time, then the rest, a number not given last', () => {
    assert.deepEqual(order(), ['Claude Opus 5.5', 'GPT-6.1 Sol', 'GPT-6 Luna', 'claude-sonnet-5-5 · Claude Subscription', 'claude-sonnet-5-5 · anthropic'])
    assert.deepEqual(rows().map(row => row.querySelector('.cs-bm-rank').textContent), ['1', '2', '', '', ''])
    assert.ok(sorter('Time').classList.contains('on'), 'sorted by time')
  })
  check('the board is a table: a header per column, the sorted one said, and each row headed by its model', () => {
    assert.equal(view().querySelector('.cs-bm-board').getAttribute('role'), 'table')
    assert.deepEqual([...view().querySelectorAll('[role="columnheader"]')].map(node => node.textContent), ['', '', 'Model', 'Time', 'Cost', 'Tool calls', 'Mistakes', 'Builds', 'Your rating', ''])
    assert.deepEqual([...view().querySelectorAll('[role="columnheader"]')].slice(-2).map(node => node.getAttribute('aria-label')), ['Your rating', 'Play'])
    assert.deepEqual(sorted(), [null, null, null, 'ascending', 'none', 'none', 'none', 'none', null, null])
    assert.ok(rows().every(row => row.getAttribute('role') === 'row' && row.querySelectorAll(':scope > [role="cell"], :scope > [role="rowheader"]').length === row.children.length), 'every cell has its role')
    assert.deepEqual(rows().map(row => row.querySelector('[role="rowheader"] .cs-bm-model').textContent), order())
  })
  check('each column marks the best finished run, and a number Hermes did not give is a dash', () => {
    assert.deepEqual(cells('Time'), [['22 min', true], ['34 min', false], ['10 min', false], ['1 min', false], ['5 min', false]])
    assert.deepEqual(cells('Cost'), [['$12.80', false], ['$9.42', true], ['$3.00', false], ['—', false], ['$0.00', false]])
    assert.deepEqual(cells('Builds'), [['1', true], ['4', false], ['0', false], ['0', false], ['0', false]])
  })
  check('a run that made no game says what Hermes said in place of its stars and Play, one that made a game keeps them', () => {
    const failed = rows()[3]
    assert.equal(failed.querySelector('.cs-bm-error').textContent, 'The provider refused the request.')
    assert.equal(failed.querySelector('.cs-bm-error').getAttribute('aria-colspan'), '2')
    assert.ok(!failed.querySelector('.cs-bm-stars'), 'no stars')
    assert.deepEqual(rows().map(row => Boolean(row.querySelector('.cs-bm-stars'))), [true, true, true, false, true])
    assert.ok(!rows()[2].querySelector('.cs-bm-error') && [...rows()[2].querySelectorAll('button')].some(node => node.textContent === 'Play'), 'the run with a game keeps Play')
  })
  await press(sorter('Cost'))
  check('a column clicked sorts the board by it, the lowest first', () => {
    assert.deepEqual(order(), ['GPT-6.1 Sol', 'Claude Opus 5.5', 'GPT-6 Luna', 'claude-sonnet-5-5 · anthropic', 'claude-sonnet-5-5 · Claude Subscription'])
    assert.ok(sorter('Cost').classList.contains('on') && !sorter('Time').classList.contains('on'), 'sorted by cost')
  })
  await press(sorter('Cost'))
  const highest = ['Claude Opus 5.5', 'GPT-6.1 Sol', 'GPT-6 Luna', 'claude-sonnet-5-5 · anthropic', 'claude-sonnet-5-5 · Claude Subscription']
  check('clicked again it turns round, and a number not given stays last', () => {
    assert.deepEqual(order(), highest)
    assert.deepEqual(rows().map(row => row.querySelector('.cs-bm-rank').textContent), ['1', '2', '', '', ''])
    assert.ok(sorter('Cost').classList.contains('on') && !sorter('Time').classList.contains('on'), 'still sorted by cost')
    assert.deepEqual(sorted().slice(3, 5), ['none', 'descending'])
  })
  check('the tool calls are a row per kind of work, a column per model, a tool no kind names under Other', () => {
    assert.deepEqual(kinds(), [['Files and terminal', '40', '9', '', '', ''], ['Builds and playtests', '1', '4', '', '', ''], ['Other', '', '2', '', '', '']])
  })
  await click('Files and terminal', view().querySelector('.cs-bm-kinds'))
  check('a kind opens to its tools, the most used first', () => {
    assert.deepEqual(kinds().slice(0, 3), [['Files and terminal', '40', '9', '', '', ''], ['terminal', '40', '', '', '', ''], ['write_file', '', '9', '', '', '']])
    assert.equal(view().querySelector('.cs-bm-kind button').getAttribute('aria-expanded'), 'true')
  })
  check('two runs of one model are told apart by their provider, in the headings and on the cartridges', () => {
    const heads = [...view().querySelectorAll('.cs-bm-kinds thead th')].slice(1).map(node => node.textContent)
    assert.deepEqual(heads, ['Claude Opus 5.5', 'GPT-6.1 Sol', 'claude-sonnet-5-5 · Claude Subscription', 'claude-sonnet-5-5 · anthropic', 'GPT-6 Luna'])
    assert.deepEqual([...order()].sort(), [...heads].sort())
    assert.ok(rows().every(row => row.querySelectorAll('.cs-bm-measure').length === 5), 'a cell per number in every row')
  })
  await until('the covers were asked for and one is shown', () => covers.length === 3 && Boolean(view().querySelector('.cs-cart img')))
  check('a cover is asked only for a run that made a game, and shown on its cartridge', () => {
    assert.deepEqual([...covers].sort(), ['01-x', '02-x', '05-x'])
    assert.equal(rows()[0].querySelector('.cs-cart img').getAttribute('src'), 'data:image/png;base64,AAAA')
    assert.match(rows()[3].querySelector('.cs-cart').textContent, /No game/)
  })

  await press(rows()[1].querySelector('.cs-bm-measure'))
  await until('the run is open from its row', () => Boolean(one()))
  check('the whole row opens its run', () => {
    assert.match(one().querySelector('.cs-bm-model').textContent, /GPT-6.1 Sol/)
  })
  await click('‹ Bolt Bounce', one())
  await until('back at the batch', () => Boolean(view()))
  check('back from a run the batch is sorted and opened as it was left', () => {
    assert.deepEqual(order(), highest)
    assert.deepEqual(sorted().slice(3, 5), ['none', 'descending'])
    assert.equal(view().querySelector('.cs-bm-kind button').getAttribute('aria-expanded'), 'true')
  })

  await openRun('claude-sonnet-5-5 · Claude Subscription')
  await until('the run is open', () => Boolean(one()))
  check('a failed run says what Hermes said', () => {
    assert.equal(one().querySelector('[role="alert"]').textContent, 'The provider refused the request.')
    assert.match(one().querySelector('.cs-bm-hero .cs-bm-state').textContent, /Failed/)
  })
  await click('‹ Bolt Bounce', one())
  await until('back at the batch', () => Boolean(view()))
  await openRun('Claude Opus 5.5')
  await until('the first run is open', () => Boolean(one()))
  check('one run shows its numbers, its tokens and its tools', () => {
    const facts = Object.fromEntries([...one().querySelectorAll('.cs-bm-hero .cs-bm-stats > div')].map(node => [node.querySelector('small').textContent, node.querySelector('b').textContent]))
    assert.deepEqual(facts, { Time: '22 min', 'Cost, estimated': '$12.80', 'Model calls': '212', 'Tool calls': '41', Mistakes: '4', Builds: '1' })
    const tables = [...one().querySelectorAll('.cs-bm-side .cs-bm-list')].map(table => [table.querySelector('caption').textContent, [...table.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent))])
    assert.deepEqual(tables[0], ['Tokens', [['Input', '1,204'], ['Output', '171k'], ['Reasoning', '—'], ['Cache read', '31.4M'], ['Cache write', '702k']]])
    assert.deepEqual(tables[1], ['Tools', [['terminal', '40'], ['rom_build', '1']]])
  })

}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'] })
