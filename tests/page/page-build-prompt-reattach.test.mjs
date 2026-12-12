import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, ctx, holdTimers, typeInto, mount, plugin, scenario, settle }) => {
  const clock = holdTimers()
  const frog = frogPost({ session: { storedId: 'st-frog' } })
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [frog], device: { hardwareEnabled: false, skipped: true } })

  const start = async () => {
    const stops = []
    let page
    plugin.register({
      ...ctx,
      registerMany: entries => { page = entries.find(entry => entry.area === 'routes') },
      onDispose: stop => stops.push(stop)
    })
    const view = await mount(page)
    await settle()
    return {
      node: view.node,
      card: () => view.node.querySelector('[data-prompt="open"]'),
      close: async () => {
        await view.close()
        stops.forEach(stop => stop())
      }
    }
  }

  const submissions = []
  let runtime = 'rt-before'
  scenario.byMethod['session.resume'] = () => ({ session_id: runtime, running: false, messages: [] })
  scenario.byMethod['prompt.submit'] = params => {
    submissions.push(params)
    if (submissions.length === 1) throw new Error('Submission rejected')
    return { status: 'streaming' }
  }
  const first = await start()
  await typeInto(first.node.querySelector('textarea[aria-label="Message Hermes"]'), 'retry this text')
  await act(async () => first.node.querySelector('button[aria-label="Send"]').click())
  await settle()
  check('first submission rejected', () => assert.match(first.node.textContent, /Submission rejected/))
  await first.close()
  runtime = 'rt-after'
  const second = await start()
  check('reopened session has the same failed message', () => {
    assert.match(second.node.textContent, /retry this text/)
    assert.match(second.node.textContent, /Submission rejected/)
    assert.equal(submissions.length, 1)
  })
  await click('Try again', second.node.querySelector('.cs-b-card.bad'))
  await settle()
  check('Try again uses the fresh session', () => {
    assert.deepEqual(submissions.map(s => [s.session_id, s.text]), [['rt-before','retry this text'],['rt-after','retry this text']])
  })
  await second.close()

  for (const method of ['clarify', 'approval']) {
    const request = id => ({
      id, method, params: method === 'clarify' ? { question: id, choices: ['Blue'] } : { description: id, request_id: id }
    })
    const resume = id => params => ({
      session_id: 'rt-' + id, running: true, ...(params.omit_messages ? { open_requests: [request(id)] } : { messages: [] })
    })
    scenario.byMethod['session.resume'] = resume('previous')
    const before = await start()
    await clock.fire()
    check(method + ' is open when Build closes', () => assert.match(before.card()?.textContent ?? '', /previous/))
    await before.close()

    const pending = Promise.withResolvers()
    scenario.byMethod['session.resume'] = () => pending.promise
    const after = await start()
    check(method + ' controls stay hidden while reattaching', () => assert.ok(!after.card()))
    await act(async () => { pending.reject(new Error('offline')) })
    check(method + ' controls stay hidden when reattachment fails', () => {
      assert.match(after.node.textContent, /Could not open this conversation/)
      assert.ok(!after.card())
    })

    scenario.byMethod['session.resume'] = resume('current')
    await click('Try again', after.node)
    await settle()
    check(method + ' waits for a fresh request check', () => assert.ok(!after.card()))
    await clock.fire()
    check(method + ' returns with the current request', () => assert.match(after.card()?.textContent ?? '', /current/))
    const replies = []
    const rpc = method === 'clarify' ? 'clarify.lock' : 'approval.respond'
    scenario.byMethod[rpc] = params => { replies.push(params); return { status: 'ok' } }
    if (method === 'clarify') await click('Blue', after.card())
    await click(method === 'clarify' ? 'Send answer' : 'Deny', after.card())
    check(method + ' answers only the current request', () => {
      assert.deepEqual(replies, [method === 'clarify'
        ? { request_id: 'current', question_id: 'q0', answer: 'Blue' }
        : { request_id: 'current', session_id: 'rt-current', choice: 'deny' }])
      assert.ok(!after.card())
    })
    await after.close()
  }
})
