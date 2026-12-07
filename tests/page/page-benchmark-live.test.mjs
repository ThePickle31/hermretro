// The Benchmark page while a run works: its cartridge's cost so far, and in the run its numbers so far beside its
// chat, read from Hermes's stored transcript (never attached) and drawn as the Build chat draws its work, then read
// again from where it left off.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, buildScenario, check, click, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
  const document = dom.window.document
  const rpc = name => `plugin.hermretro.${name}`
  const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
  const live = {
    tokens: { input: 610, output: 158_779, reasoning: 0, cache_read: 20_916_859, cache_write: 0 },
    calls: 127, cost: { usd: 11.31, status: 'estimated' },
    tools: { chromatic_rom_build: 3, write_file: 4 }, tool_errors: 1, builds: 3, tool_calls: 7
  }
  let batch = {
    id: '2026-12-05_19-23-47', state: 'running', stop: false, started: 1796528627, prompt: { name: 'Nous test', text: 'Make a cat platformer.' },
    runs: [{ place: 1, folder: '01-x', ...opus, state: 'running', started: Date.now() / 1000 - 90, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'local-run-1', live }]
  }
  const at = 1796528700
  // Hermes's pages by cursor: `after-N` reads page N, and an empty page (caught up) keeps the cursor where it is.
  const described = JSON.stringify({ name: 'chromatic_rom_build', lines: Array.from({ length: 40 }, (_, index) => `line ${index + 1}`) })
  const pages = [
    [
      { row_kind: 'message', role: 'user', text: 'Make a cat platformer.', timestamp: at },
      { row_kind: 'message', role: 'assistant', text: 'Laying out the rooftop tiles first.', reasoning: 'The roof needs tiles before the cat.', timestamp: at + 1, tool_calls: [{ id: 'c1', function: { name: 'write_file', arguments: '{"path":"src/main.c"}' } }] },
      { row_kind: 'message', role: 'tool', tool_call_id: 'c1', tool_name: 'write_file', text: '{"ok":true}', timestamp: at + 2 },
      { row_kind: 'message', role: 'assistant', text: '', timestamp: at + 5, tool_calls: [
        { id: 'c2', function: { name: 'tool_describe', arguments: '{"name":"chromatic_rom_build"}' } },
        { id: 'c3', function: { name: 'terminal', arguments: '{"command":"ls art"}' } }
      ] },
      { row_kind: 'message', role: 'tool', tool_call_id: 'c2', tool_name: 'tool_describe', text: described, timestamp: at + 6 },
      { row_kind: 'message', role: 'tool', name: 'tool_call', tool_call_id: 'c4', args: { calls: [{ name: 'chromatic_game_info', arguments: { title: 'Rooftop Cat' } }] }, timestamp: at + 8 }
    ]
  ]
  const asked = []
  // The pages from `late` on are written as the run ends: read only once the page has been told it ended.
  const hermes = { late: Infinity, ended: false, deleted: false, failing: 0 }

  buildScenario()
  scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
  scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
    { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
  scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a cat platformer.', models: [opus], effort: 'high' } })
  scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
  scenario.byMethod[rpc('benchmark_run')] = () => {
    hermes.ended = hermes.ended || batch.state === 'finished'
    return { ok: true, batch }
  }
  scenario.byMethod['session.transcript'] = params => {
    asked.push({ session: params.session_id, cursor: params.cursor ?? null })
    if (hermes.deleted) throw new Error('not_found')
    if (hermes.failing > 0) {
      hermes.failing -= 1
      throw new Error('The gateway did not answer in time.')
    }
    const page = params.cursor ? Number(params.cursor.slice('after-'.length)) : 0
    const rows = page >= hermes.late && !hermes.ended ? [] : pages[page] ?? []
    return { session_id: params.session_id, rows, next_cursor: `after-${rows.length ? page + 1 : page}`, reset: !params.cursor }
  }
  scenario.byMethod[rpc('benchmark_timeline')] = () => ({ ok: true, more: 0, errors: { chromatic_rom_build: 1 }, steps: [{ at: 4, tool: 'write_file', calls: 1, errors: 0, seconds: 1 }] })
  const view = () => document.querySelector('.cs-bm-batch')
  const one = () => document.querySelector('.cs-bm-one')
  const chat = () => one()?.querySelector('.cs-bm-chat')
  const named = () => [...chat().querySelectorAll('.cs-b-tool-id')].map(node => node.textContent)
  const reading = () => [...chat().querySelectorAll('.cs-bm-chat-head [role="radio"]')].map(node => [node.textContent, node.getAttribute('aria-checked')])
  const lists = () => [...one().querySelectorAll('.cs-bm-side .cs-bm-list')].map(table => [table.querySelector('caption').textContent, [...table.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent))])
  const until = async (what, met) => {
    for (let turn = 0; turn < 100 && !met(); turn++) await settle()
    assert.ok(met(), what)
  }

  const clock = holdTimers()
  await mount(page)
  await settle()
  await tab('Benchmark')
  await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
  check('a running run\'s row says its time and its cost so far', () => {
    const [time, cost] = [...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head) .cs-bm-measure b')].map(node => node.textContent)
    assert.equal(time, '2 min')
    assert.equal(cost, '$11.31')
  })

  const cart = view().querySelector('.cs-cart')
  await act(async () => { cart.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-tool')))
  check('the run shows its numbers so far, its tokens and its tools', () => {
    const facts = Object.fromEntries([...one().querySelectorAll('.cs-bm-hero .cs-bm-stats > div')].map(node => [node.querySelector('small').textContent, node.querySelector('b').textContent]))
    assert.equal(facts['Cost, estimated'], '$11.31')
    assert.deepEqual([facts['Model calls'], facts['Tool calls'], facts.Mistakes, facts.Builds], ['127', '7', '1', '3'])
    assert.match(facts.Time, /min|s/)
    assert.deepEqual([...one().querySelectorAll('.cs-bm-stats > .bad small')].map(node => node.textContent), ['Mistakes'], 'mistakes made are marked')
    assert.deepEqual(lists().map(([label]) => label), ['Tokens', 'Tools'])
    assert.deepEqual(lists()[0][1][1], ['Output', '159k'])
    assert.deepEqual(lists()[1][1], [['write_file', '4'], ['rom_build', '3']])
  })
  check('the chat is the run\'s, read without a cursor first, with its prompt, replies and steps, and nothing to type in', () => {
    assert.deepEqual(asked.slice(0, 2), [{ session: 'local-run-1', cursor: null }, { session: 'local-run-1', cursor: 'after-1' }])
    assert.equal(chat().querySelector('.cs-b-user').textContent, 'Make a cat platformer.')
    assert.match(chat().textContent, /Laying out the rooftop tiles first\./)
    assert.ok(!one().querySelector('textarea, input[type="text"], [contenteditable="true"]'), 'no box to write in')
    assert.ok(![...one().querySelectorAll('button')].some(node => node.textContent === 'Open the chat'), 'not opened in the full chat while it runs')
  })

  check('the chat opens Simple: the Build chat\'s own trace, without the steps it hides and without the thoughts', () => {
    assert.deepEqual(reading(), [['Simple', 'true'], ['Technical', 'false']])
    assert.deepEqual(named(), ['write_file', 'terminal', 'game_info'])
    assert.equal(chat().querySelector('.cs-b-tool[data-state="running"] .cs-b-tool-id').textContent, 'terminal')
    assert.ok(!/The roof needs tiles/.test(chat().textContent))
    assert.ok(!chat().querySelector('.cs-bm-io'))
  })

  await click('Technical', chat())
  const exchanges = () => [...chat().querySelectorAll('.cs-bm-io')]
  const pair = (exchange, label) => [...exchange.querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === label)
  check('Technical shows every step and the model\'s thoughts and words', () => {
    assert.deepEqual(reading(), [['Simple', 'false'], ['Technical', 'true']])
    assert.deepEqual(named(), ['write_file', 'tool_describe', 'terminal', 'game_info'])
    assert.equal(chat().querySelector('.cs-b-thought').textContent, 'The roof needs tiles before the cat.')
    assert.match(chat().textContent, /Laying out the rooftop tiles first\./)
  })
  check('each step says what it sent and what came back, how long it took and how much', () => {
    const [wrote, describe, command, card] = exchanges()
    assert.deepEqual([...wrote.querySelector('.cs-bm-io-meta').children].map(node => node.textContent), ['write_file', 'took 1.0 s', 'returned 11 characters'])
    assert.equal(pair(wrote, 'Sent').querySelector('pre').textContent, '{\n  "path": "src/main.c"\n}')
    assert.equal(pair(wrote, 'Returned').querySelector('pre').textContent, '{\n  "ok": true\n}')
    assert.equal(pair(describe, 'Sent').querySelector('pre').textContent, '{\n  "name": "chromatic_rom_build"\n}')
    assert.equal(pair(command, 'Sent').querySelector('pre').textContent, '$ ls art')
    assert.match(command.querySelector('.cs-bm-io-meta').textContent, /^terminalrunning/)
    assert.ok(!pair(command, 'Returned'), 'nothing has come back yet')
    assert.equal(pair(card, 'Sent').querySelector('pre').textContent, '{\n  "title": "Rooftop Cat"\n}', 'a tool row Hermes stores alone sends what its own row says')
    assert.ok(!pair(card, 'Returned'), 'a row with no result says nothing came back')
  })
  const returned = () => pair(exchanges()[1], 'Returned')
  check('a long result shows only its first lines until Show all', () => {
    const shown = returned().querySelector('pre').textContent
    assert.equal(shown.split('\n').length, 6)
    assert.ok(shown.endsWith('…'))
    assert.ok(!/line 40/.test(shown))
  })
  await click('Show all', returned())
  check('Show all shows the whole result', () => {
    assert.equal(returned().querySelector('pre').textContent, JSON.stringify(JSON.parse(described), null, 2))
    assert.ok(![...returned().querySelectorAll('button')].length)
  })
  await click('Simple', chat())

  pages.push([{ row_kind: 'message', role: 'assistant', text: 'It builds. Playing the first level.', timestamp: at + 9 }])
  await clock.fire()
  await until('the chat read on from its cursor', () => /Playing the first level/.test(chat()?.textContent ?? ''))
  check('a later read goes on from where the last one ended and adds to what is shown', () => {
    assert.deepEqual(asked[2], { session: 'local-run-1', cursor: 'after-1' })
    assert.match(chat().textContent, /Laying out the rooftop tiles first\..*It builds\. Playing the first level\./s)
  })

  // The run ends with more written than ten pages hold: the read goes on from the cursor it had, to the end.
  hermes.late = pages.length
  pages.push(...Array.from({ length: 12 }, (_, index) => [{ row_kind: 'message', role: 'assistant', text: `Late reply ${index + 1}.`, timestamp: at + 20 + index }]))
  batch = {
    ...batch, state: 'finished',
    runs: [{
      ...batch.runs[0], state: 'finished', live: null, chat: 'local-run-1',
      result: { state: 'finished', seconds: 600, calls: 140, cost: { usd: 12.5, status: 'estimated' }, tokens: live.tokens, tools: live.tools, tool_errors: 1, builds: 3, tool_calls: 7 }
    }]
  }
  await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
  await until('the run shows it has ended', () => Boolean(one()) && Boolean(chat()) && !chat().querySelector('.cs-b-spin'))
  await until('the ended run read its chat to the end', () => /Late reply 12\./.test(chat()?.textContent ?? ''))
  check('once the run ends its chat is read on from where it was, every page to the end, and nothing read is lost', () => {
    assert.ok(asked.slice(1).every(read => read.cursor), 'only the first read starts without a cursor')
    assert.equal(chat().textContent.match(/Late reply \d+\./g).length, 12, 'each late reply once')
    assert.match(chat().textContent, /Laying out the rooftop tiles first\..*It builds\..*Late reply 1\..*Late reply 12\./s)
    assert.ok([...one().querySelectorAll('button')].some(node => node.textContent === 'Open the chat'), 'the ended run offers its chat')
  })
  await until('the mistakes by tool are read', () => lists().length === 3)
  check('an ended run with a chat keeps its chat in place of what happened, and adds its mistakes by tool beside it', () => {
    assert.ok(!one().querySelector('.cs-bm-steps'))
    assert.deepEqual(lists()[2], ['Mistakes', [['rom_build', '1']]])
  })

  // Hermes failing for a while as a finished run is opened: its chat is read again from where it got to, until it is
  // read to the end.
  await click('‹ Nous test · ', one())
  await until('back at the batch', () => Boolean(view()?.querySelector('.cs-cart')))
  hermes.failing = 6
  const reopened = asked.length
  await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('the run is open again', () => Boolean(chat()))
  for (let turn = 0; turn < 8 && !/Late reply 12\./.test(chat().textContent); turn++) await clock.fire()
  check('a finished run whose chat Hermes fails to read for a while is read to the end once it answers', () => {
    assert.ok(asked.length - reopened > 6, 'tried again after each failure')
    assert.equal(chat().textContent.match(/Late reply \d+\./g)?.length, 12)
  })

  // Its chat deleted in Hermes: refused for good, it is not asked for again, and what happened shows in its place.
  await click('‹ Nous test · ', one())
  await until('back at the batch', () => Boolean(view()?.querySelector('.cs-cart')))
  hermes.deleted = true
  const deleted = asked.length
  await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await until('what happened shows in the chat\'s place', () => Boolean(one()?.querySelector('.cs-bm-under > .cs-bm-steps li')))
  for (let turn = 0; turn < 4; turn++) await clock.fire()
  check('a finished run whose chat Hermes no longer has asks for it once and shows what happened instead', () => {
    assert.equal(asked.length - deleted, 1)
    assert.ok(!chat())
    assert.deepEqual([...one().querySelectorAll('.cs-bm-steps li')].map(row => [...row.children].map(part => part.textContent)), [['0:04', 'Wrote a file']])
  })
}, { liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkTimeline'] })
