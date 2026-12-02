// Helpers (Hermes's delegate_task sub-agents) in the Build chat: the group row, its rows and card, Stop, a helper's own
// chat beside the Build chat, the "Helper finished" row, and the plain step row when Hermes tells nothing more.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogPost, resumeConversation, toolCall } from './frog-post-fixture.mjs'

const GOALS = ['Draw the lantern room and cover', 'Write the three letters', 'Compose the lighthouse tune']
const spawnArgs = { tasks: GOALS.map(goal => ({ goal })) }
const dispatched = { status: 'dispatched', mode: 'background', count: 3, delegation_id: 'dl-1', goals: GOALS, subagent_ids: ['sa-0', 'sa-1', 'sa-2'] }
const spawnTurn = result => [
  { role: 'user', content: 'Make the lighthouse game', timestamp: 1000 },
  { role: 'assistant', content: 'Handing these out.', timestamp: 1001, tool_calls: [toolCall('d1', 'delegate_task', spawnArgs)] },
  { role: 'tool', tool_call_id: 'd1', content: result, timestamp: 1002 },
  { role: 'assistant', content: 'Three helpers are on it.', timestamp: 1003 }
]
const notice = {
  role: 'user',
  timestamp: 1900,
  display_kind: 'async_delegation_complete',
  display_metadata: { display_text: `Subagent Tasks Completed: ${GOALS.join('; ')} (3 tasks)`, delegation_id: 'dl-1', task_count: 3, failed_count: 0 },
  content: [
    '[ASYNC DELEGATION BATCH COMPLETE — dl-1]', '',
    ...GOALS.flatMap((goal, index) => [`--- ✓ TASK ${index + 1}/3: ${goal}  (status=completed, ${100 + index}s) ---`, `Result ${index + 1}`, ''])
  ].join('\n')
}

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, mount, page, scenario, settle }) => {
  const frog = frogPost()
  buildScenario({ selected: frog.id })
  const showConversation = storedId => {
    scenario.games = answered({ games: [{ ...frog, session: { storedId } }], device: { hardwareEnabled: false, skipped: true } })
  }
  const sent = {}
  const record = (method, answer) => { scenario.byMethod[method] = params => { (sent[method] ??= []).push(params); return typeof answer === 'function' ? answer(params) : answer } }
  const helperEvent = (type, index, extra = {}) => ({
    type, session_id: 'rt-of-st-help',
    payload: { subagent_id: `sa-${index}`, goal: GOALS[index], task_index: index, task_count: 3, delegation_id: 'dl-1', depth: 1, model: 'gpt-6.2-astra', ...extra }
  })
  const texts = (node, selector) => [...node.querySelectorAll(selector)].map(entry => entry.textContent)

  // A conversation whose helpers still work: the roster says so when it opens.
  showConversation('st-help')
  scenario.byMethod['session.resume'] = resumeConversation(() => spawnTurn(JSON.stringify(dispatched)))
  record('subagent.list', { subagents: GOALS.map((goal, index) => ({ subagent_id: `sa-${index}`, goal, delegation_id: 'dl-1', model: 'gpt-6.2-astra', status: 'running', started_at: Date.now() / 1000 - 60 })) })
  record('subagent.interrupt', params => ({ found: true, subagent_id: params.subagent_id }))
  record('session.transcript', params => (params.cursor
    ? { session_id: params.session_id, rows: [], next_cursor: params.cursor, reset: false, available: true, running: true }
    : {
        session_id: params.session_id, next_cursor: 'c1', reset: true, available: true, running: true, child_session_id: 'child-1',
        rows: [
          { role: 'user', text: `CONTEXT:\nlighthouse\n\nTASK:\n${GOALS[1]}`, row_kind: 'message' },
          { role: 'assistant', text: 'The Heron’s letter teaches the code.', row_kind: 'message', timestamp: 1100 },
          { role: 'tool', name: 'write_file', tool_call_id: 'c1', args: { path: 'docs/letters/heron.md' }, row_kind: 'message', timestamp: 1101 }
        ]
      }))
  const view = await mount(page)
  await settle(60)
  const group = () => view.node.querySelector('.cs-b-hp-group:not(.cs-b-hp-notice)')

  check('the roster is read for a turn whose helpers may still run', () => {
    assert.deepEqual(sent['subagent.list'], [{ session_id: 'rt-of-st-help' }])
  })
  check('the spawn is one group row, not a step: its helpers, how many work, and a waiting line with Stop', () => {
    assert.equal(group()?.querySelector('.cs-b-hp-title')?.textContent, '3 helpers')
    assert.equal(group().querySelector('.cs-b-hp-sum').textContent, '3 working')
    assert.equal(group().querySelectorAll('.cs-b-hp-stack .cs-b-hp-av').length, 3)
    assert.equal(group().querySelectorAll('.cs-b-hp-row').length, 0, 'folded')
    assert.ok(!view.node.textContent.includes('Handing a task to a helper'))
    assert.match(view.node.querySelector('.cs-b-hp-wait')?.textContent ?? '', /^Waiting on 3 helpersStop$/)
  })

  await act(async () => {
    emit(helperEvent('subagent.tool', 1, { tool_name: 'write_file', tool_preview: 'letters/marigold.md', text: 'letters/marigold.md' }))
    emit(helperEvent('subagent.complete', 0, { status: 'completed', summary: 'Five 160×144 pictures', duration_seconds: 458 }))
  })
  await settle()
  check('events move the counts', () => {
    assert.equal(group().querySelector('.cs-b-hp-sum').textContent, '2 working · 1 finished')
    assert.match(view.node.querySelector('.cs-b-hp-wait').textContent, /Waiting on 2 helpers/)
  })

  await click('3 helpers', group())
  check('opened, one row per helper: title, its line, status word and time', () => {
    assert.deepEqual(texts(group(), '.cs-b-hp-row .cs-b-hp-title'), GOALS)
    assert.deepEqual(texts(group(), '.cs-b-hp-word'), ['Finished', 'Working', 'Working'])
    assert.deepEqual(texts(group(), '.cs-b-hp-line').slice(0, 2), ['Five 160×144 pictures', 'Writing marigold.md'])
    assert.equal(group().querySelectorAll('.cs-b-hp-time')[1].textContent, '7m 38s')
  })

  const row = index => group().querySelectorAll('.cs-b-hp-row')[index]
  await act(async () => { row(1).dispatchEvent(new dom.window.MouseEvent('mouseover', { bubbles: true })) })
  check('hovering a helper shows its card: title, model, time, latest output', () => {
    const card = group().querySelector('.cs-b-hp-card')?.textContent ?? ''
    assert.match(card, /^Write the three lettersModelGPT.*Running\d/)
    assert.match(card, /Writing marigold\.md$/)
  })

  await click('Stop', view.node.querySelector('.cs-b-hp-wait'))
  await settle()
  check('Stop asks Hermes to interrupt each helper still working', () => {
    assert.deepEqual(sent['subagent.interrupt'], [{ session_id: 'rt-of-st-help', subagent_id: 'sa-1' }, { session_id: 'rt-of-st-help', subagent_id: 'sa-2' }])
  })

  // jsdom has no ResizeObserver: this one lets the test say when the panel or the page changed size.
  const resized = []
  globalThis.ResizeObserver = class { constructor(callback) { resized.push(callback) } observe() {} disconnect() {} }
  await click('Write the three letters', group())
  await settle(40)
  const panel = () => view.node.ownerDocument.querySelector('.cs-b-hp-panel')
  check('a helper opens its own chat beside the Build chat, read with session.transcript and its subagent id', () => {
    assert.deepEqual(sent['session.transcript'][0], { session_id: 'rt-of-st-help', subagent_id: 'sa-1', order: 'oldest', limit: 200 })
    assert.equal(sent['session.transcript'][1].cursor, 'c1', 'then the next page from its cursor')
    assert.equal(view.node.ownerDocument.querySelector('.cs-b')?.getAttribute('data-helper'), 'true')
    assert.ok(view.node.ownerDocument.querySelector('.cs-b > .cs-b-chat'), 'the Build chat stays')
    assert.equal(panel()?.querySelector('.cs-b-hp-panel-head .cs-b-hp-line')?.textContent.startsWith('Helper · '), true)
    assert.equal(panel().querySelector('.cs-b-hp-task').textContent, `Task${GOALS[1]}`)
    assert.match(panel().querySelector('.cs-b-hp-panel-body').textContent, /The Heron’s letter teaches the code\..*Wrote heron\.md/)
    assert.ok(!panel().textContent.includes('CONTEXT:'), 'its first message is the task above')
    assert.equal(row(1).getAttribute('aria-pressed'), 'true')
  })
  check("each helper wears its provider's logo (its model, gpt, names OpenAI here), in the chat and the panel", () => {
    const brands = node => [...node.querySelectorAll('.cs-b-hp-av .cs-b-logo')].map(mark => mark.getAttribute('data-brand'))
    assert.deepEqual(brands(group().querySelector('.cs-b-hp-stack')), ['OpenAI', 'OpenAI', 'OpenAI'])
    assert.deepEqual(brands(panel().querySelector('.cs-b-hp-panel-head')), ['OpenAI'])
    assert.ok(group().querySelector('.cs-b-hp-stack .cs-b-hp-av .cs-b-hp-dot'), 'the status dot stays')
  })

  // Its edge: jsdom lays nothing out, so the page is 1400 px wide and the panel 420.
  const build = () => view.node.ownerDocument.querySelector('.cs-b')
  const edge = () => panel().querySelector('.cs-b-hp-edge')
  Object.defineProperty(build(), 'clientWidth', { configurable: true, value: 1400 })
  panel().getBoundingClientRect = () => ({ width: 420 })
  const pointer = (type, clientX) => act(async () => { edge().dispatchEvent(new dom.window.MouseEvent(type, { bubbles: true, button: 0, clientX })) })
  check('its left edge is a handle to resize it', () => {
    assert.equal(edge()?.getAttribute('role'), 'separator')
    assert.equal(edge().getAttribute('aria-orientation'), 'vertical')
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '', 'the default width until dragged')
  })
  await pointer('pointerdown', 1000)
  await pointer('pointermove', 900)
  check('dragging it left widens the panel as the pointer moves, kept only when the drag ends', () => {
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '520px')
    assert.equal(scenario.storage.buildHelperWidth, undefined)
  })
  await pointer('pointermove', 0)
  await pointer('pointerup', 0)
  check('it stops where the chat keeps 420 px, and that width is kept for every helper', () => {
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '980px')
    assert.equal(scenario.storage.buildHelperWidth, 980)
  })
  panel().getBoundingClientRect = () => ({ width: 980 })
  await act(async () => { edge().dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })) })
  check('the arrow keys on it resize it too', () => {
    assert.equal(scenario.storage.buildHelperWidth, 964)
  })
  await act(async () => { edge().dispatchEvent(new dom.window.MouseEvent('dblclick', { bubbles: true })) })
  check('a double-click puts it back to the default', () => {
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '')
    assert.equal(scenario.storage.buildHelperWidth, null)
  })
  panel().getBoundingClientRect = () => ({ width: 420 })
  await pointer('pointerdown', 1000)
  await pointer('pointermove', 1300)
  await pointer('pointerup', 1300)
  check('it is never narrower than 320 px', () => {
    assert.equal(scenario.storage.buildHelperWidth, 320)
  })
  await act(async () => { resized.forEach(callback => callback()) })
  check('the handle tells a screen reader its range and where it is', () => {
    assert.equal(edge().getAttribute('aria-valuemin'), '320')
    assert.equal(edge().getAttribute('aria-valuemax'), '980')
    assert.equal(edge().getAttribute('aria-valuenow'), '420')
  })

  // A very wide page: the room alone limits it (4,580 px leaves the chat its 420).
  Object.defineProperty(build(), 'clientWidth', { configurable: true, value: 5000 })
  await pointer('pointerdown', 4500)
  await pointer('pointermove', 0)
  await pointer('pointerup', 0)
  check('on a very wide page it widens as far as the chat allows, and keeps that width', () => {
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '4580px')
    assert.equal(scenario.storage.buildHelperWidth, 4580)
  })

  // Saved 980, then the window narrowed: CSS shows it at 680, already as wide as it may be.
  Object.defineProperty(build(), 'clientWidth', { configurable: true, value: 1400 })
  panel().getBoundingClientRect = () => ({ width: 420 })
  await pointer('pointerdown', 1000)
  await pointer('pointermove', 440)
  await pointer('pointerup', 440)
  Object.defineProperty(build(), 'clientWidth', { configurable: true, value: 1100 })
  panel().getBoundingClientRect = () => ({ width: 680 })
  await act(async () => { edge().dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowLeft' })) })
  await pointer('pointerdown', 500)
  await pointer('pointermove', 100)
  await pointer('pointerup', 100)
  check('a press or drag that cannot widen a clamped panel keeps the width it was saved at', () => {
    assert.equal(scenario.storage.buildHelperWidth, 980)
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '980px')
  })
  await act(async () => { resized.forEach(callback => callback()) })
  check('a narrower window reads as the clamped width and its smaller range', () => {
    assert.equal(edge().getAttribute('aria-valuemax'), '680')
    assert.equal(edge().getAttribute('aria-valuenow'), '680')
  })

  // A press held still on the edge while an arrow key resizes it: the key's width stands.
  await pointer('pointerdown', 500)
  await act(async () => { edge().dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })) })
  await pointer('pointerup', 500)
  check('an arrow key during a press does nothing, and a press that never moved changes nothing', () => {
    assert.equal(scenario.storage.buildHelperWidth, 980)
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '980px')
  })
  panel().getBoundingClientRect = () => ({ width: 680 })
  await act(async () => { edge().dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })) })
  check('after it, the key narrows the panel and both the page and storage hold it', () => {
    assert.equal(scenario.storage.buildHelperWidth, 664)
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '664px')
  })

  // A page too narrow for both: the chat's 420 px would leave the panel 180, so the panel keeps its least width.
  Object.defineProperty(build(), 'clientWidth', { configurable: true, value: 600 })
  panel().getBoundingClientRect = () => ({ width: 420 })
  await pointer('pointerdown', 500)
  await pointer('pointermove', 420)
  await pointer('pointerup', 420)
  check('on a page too narrow for both, the panel stays 320 px wide', () => {
    assert.equal(scenario.storage.buildHelperWidth, 320)
    assert.equal(build().style.getPropertyValue('--cs-hp-w'), '320px')
  })

  await click('Stop', panel().querySelector('.cs-b-hp-panel-foot'))
  await settle()
  check('Stop in the panel stops that helper', () => {
    assert.deepEqual(sent['subagent.interrupt'].at(-1), { session_id: 'rt-of-st-help', subagent_id: 'sa-1' })
  })
  await click('Back to chat', panel())
  check('Back to chat closes it', () => {
    assert.ok(!panel())
    assert.equal(view.node.ownerDocument.querySelector('.cs-b').getAttribute('data-helper'), null)
  })

  // The gateway's completion starts a turn: a Helper finished row, never the user's bubble.
  await act(async () => {
    emit({ type: 'message.start', session_id: 'rt-of-st-help', payload: { turn_id: 'N1', display_kind: 'async_delegation_complete', display_text: notice.display_metadata.display_text, text: notice.content } })
    emit({ type: 'message.delta', session_id: 'rt-of-st-help', payload: { turn_id: 'N1', text: 'All three are in.' } })
    emit({ type: 'message.complete', session_id: 'rt-of-st-help', payload: { turn_id: 'N1' } })
  })
  await settle(40)
  check('live, the completion is a Helpers finished row and its helpers settle', () => {
    assert.match(view.node.querySelector('.cs-b-hp-notice')?.textContent ?? '', new RegExp(`^Helpers finished: ${GOALS.join('; ')}Finished`))
    assert.ok(![...view.node.querySelectorAll('.cs-b-user')].some(node => node.textContent.includes('ASYNC')))
    assert.deepEqual(texts(group(), '.cs-b-hp-word'), ['Finished', 'Finished', 'Finished'])
    assert.equal(group().getAttribute('data-settled'), 'true')
    assert.ok(!view.node.querySelector('.cs-b-hp-wait'))
  })
  check('the completion row wears the logo of the helper it is about', () => {
    assert.equal(view.node.querySelector('.cs-b-hp-notice .cs-b-hp-av .cs-b-logo')?.getAttribute('data-brand'), 'OpenAI')
  })
  await view.close()

  // From history: the completion and its settled helpers, and a completion Hermes still holds is not "Queued".
  showConversation('st-done')
  scenario.byMethod['session.resume'] = params => ({
    ...resumeConversation(() => [...spawnTurn(JSON.stringify(dispatched)), notice, { role: 'assistant', content: 'All three are in.', timestamp: 1901 }])(params),
    pending: [{ admission_id: 'a1', status: 'queued', text: '[ASYNC DELEGATION COMPLETE — dl-7]\nA background subagent you dispatched earlier has finished.\nStatus: completed' }]
  })
  sent['subagent.list'] = []
  const done = await mount(page)
  await settle(60)
  check('from history: the helpers are settled, the completion is its row, nothing is queued', () => {
    const settled = done.node.querySelector('.cs-b-hp-group[data-settled]')
    assert.equal(settled?.querySelector('.cs-b-hp-sum').textContent, '3 finished')
    assert.match(done.node.querySelector('.cs-b-hp-notice')?.textContent ?? '', /^Helpers finished: .*Finished/)
    assert.ok(![...done.node.querySelectorAll('.cs-b-user')].some(node => node.textContent.includes('ASYNC')))
    assert.ok(!done.node.querySelector('.cs-b-user.queued'))
    assert.deepEqual(sent['subagent.list'], [], 'nothing can still run: no roster read')
  })
  await done.close()

  // An older Hermes: no roster, no helper events, a result without a delegation: today's step row, live and after.
  showConversation('st-old')
  scenario.byMethod['subagent.list'] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
  scenario.byMethod['session.resume'] = resumeConversation(() => spawnTurn('Helpers ran.'))
  const old = await mount(page)
  await settle(60)
  await act(async () => { old.node.querySelector('.cs-b-wk-head').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('when Hermes tells nothing more, a spawn stays its step row', () => {
    assert.ok(!old.node.querySelector('.cs-b-hp-group'))
    assert.ok(old.node.textContent.includes('A helper finished a task'))
  })
  await act(async () => {
    emit({ type: 'message.start', session_id: 'rt-of-st-old', payload: { turn_id: 'O1' } })
    emit({ type: 'tool.start', session_id: 'rt-of-st-old', payload: { turn_id: 'O1', tool_id: 'd2', name: 'delegate_task', args: spawnArgs } })
  })
  await settle()
  check('and live, while no helper event comes', () => {
    assert.ok(!old.node.querySelector('.cs-b-hp-group'))
    assert.match([...old.node.querySelectorAll('.cs-b-wk-head')].at(-1).textContent, /Handing a task to a helper/)
  })
  await old.close()

  // Two spawns in one turn, each helper's own chat: one that fails a read once, one whose read has not answered yet.
  showConversation('st-panel')
  scenario.byMethod['session.resume'] = resumeConversation(() => [
    { role: 'user', content: 'Make the lighthouse game', timestamp: 1000 },
    { role: 'assistant', content: '', timestamp: 1001, tool_calls: [toolCall('d1', 'delegate_task', { goal: GOALS[0] }), toolCall('d2', 'delegate_task', { tasks: GOALS.slice(1).map(goal => ({ goal })) })] },
    { role: 'tool', tool_call_id: 'd1', content: JSON.stringify({ ...dispatched, delegation_id: 'dl-a', goals: [GOALS[0]], subagent_ids: ['sa-0'] }), timestamp: 1002 },
    { role: 'tool', tool_call_id: 'd2', content: JSON.stringify({ ...dispatched, delegation_id: 'dl-b', goals: GOALS.slice(1), subagent_ids: ['sa-1', 'sa-2'] }), timestamp: 1002 }
  ])
  delete scenario.byMethod['subagent.list']
  record('subagent.list', { subagents: GOALS.map((goal, index) => ({ subagent_id: `sa-${index}`, goal, status: 'running', started_at: Date.now() / 1000 - 60 })) })
  const reads = { 'sa-1': 0 }
  const reply = (params, text) => ({ session_id: params.session_id, next_cursor: params.cursor ?? 'c1', reset: !params.cursor, available: true, running: true, rows: params.cursor ? [] : [{ role: 'assistant', text, row_kind: 'message', timestamp: 1100 }] })
  record('session.transcript', params => {
    if (params.subagent_id === 'sa-1' && !reads['sa-1']++) throw new Error('The request timed out')
    if (params.subagent_id === 'sa-2') return new Promise(() => {})
    return reply(params, params.subagent_id === 'sa-0' ? 'The lantern glows.' : 'The Heron’s letter.')
  })
  const clock = holdTimers()
  const both = await mount(page)
  await settle(60)
  const groups = () => [...both.node.querySelectorAll('.cs-b-hp-group:not(.cs-b-hp-notice)')]
  const body = () => both.node.ownerDocument.querySelector('.cs-b-hp-panel-body')?.textContent ?? ''
  check('a turn’s spawns are one group of their helpers', () => {
    assert.equal(groups().length, 1)
    assert.equal(groups()[0].querySelector('.cs-b-hp-title').textContent, '3 helpers')
  })

  await click('3 helpers', groups()[0])
  await click('Write the three letters', groups()[0])
  await settle(40)
  await clock.fire()
  check('a read that failed is tried again while the helper works', () => {
    assert.ok(reads['sa-1'] >= 2)
    assert.match(body(), /The Heron’s letter\./)
  })

  await click('Draw the lantern room and cover', groups()[0])
  await settle(40)
  check('each helper’s chat is its own', () => assert.match(body(), /The lantern glows\./))
  await click('Compose the lighthouse tune', groups()[0])
  await settle(40)
  check('another helper’s chat never shows the last one’s', () => {
    assert.equal(both.node.ownerDocument.querySelector('.cs-b-hp-panel .cs-b-hp-task')?.textContent, `Task${GOALS[2]}`)
    assert.ok(!body().includes('The lantern glows.'))
  })
  await both.close()

  // Opened during a foreground batch of one goal twice, the child shown first (the roster has no task index); its
  // result says Hermes refused task 0 and the child was task 1.
  showConversation('st-twins')
  const twice = { tasks: [{ goal: GOALS[1] }, { goal: GOALS[1] }] }
  scenario.byMethod['session.resume'] = params => ({
    ...resumeConversation(() => [{ role: 'user', content: 'Make the lighthouse game', timestamp: 1000 }, { role: 'assistant', content: '', timestamp: 1001, tool_calls: [toolCall('d1', 'delegate_task', twice)] }])(params),
    running: true
  })
  record('subagent.list', { subagents: [{ subagent_id: 'sa-1', goal: GOALS[1], delegation_id: 'dl-1', status: 'running', started_at: Date.now() / 1000 - 60 }] })
  const twins = await mount(page)
  await settle(60)
  const twinGroup = () => twins.node.querySelector('.cs-b-hp-group:not(.cs-b-hp-notice)')
  const pressed = () => [...twinGroup().querySelectorAll('.cs-b-hp-row')].map(button => button.getAttribute('aria-pressed'))
  await click('2 helpers', twinGroup())
  await click(GOALS[1], twinGroup())
  await settle(40)
  check('the child’s row is the one open', () => {
    assert.match(texts(twinGroup(), '.cs-b-hp-row')[0], /Working1m 0\ds$/, 'the roster’s helper, with its own clock, is the first row')
    assert.deepEqual(pressed(), ['true', 'false'])
  })
  await act(async () => {
    emit({ type: 'tool.complete', session_id: 'rt-of-st-twins', payload: { tool_id: 'd1', name: 'delegate_task', result: JSON.stringify({ delegation_id: 'dl-1', results: [
      { task_index: 0, status: 'error', error: 'No route for this model' },
      { task_index: 1, status: 'completed', summary: 'Three letters', subagent_id: 'sa-1' }
    ] }) } })
  })
  await settle(40)
  check('its result moves it to its own task: only that row is open, and the panel stays on it', () => {
    assert.deepEqual(texts(twinGroup(), '.cs-b-hp-word'), ['Failed', 'Finished'])
    assert.deepEqual(pressed(), ['false', 'true'])
    assert.equal(twins.node.ownerDocument.querySelector('.cs-b-hp-panel .cs-b-hp-word')?.textContent, 'Finished')
    assert.match(body(), /The Heron’s letter\./)
  })
  await twins.close()
})
