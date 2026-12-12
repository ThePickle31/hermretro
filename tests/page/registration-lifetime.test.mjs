import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { host, emit, scenario } = await import('./sdk-stub.mjs')
const { startBackend } = await import('#app/backend.js')
const { currentRouting } = await import('#app/routing.js')
const { openBuildChat } = await import('#pages/build/chat/actions.js')
const { watchBuildChats } = await import('#pages/build/chat/events.js')
const { buildRuntime, BUILD_CHATS, retainChatRoute } = await import('#pages/build/chat/store.js')
const { watchBuilds } = await import('#pages/emulator/beside-chat/present.js')
const { PRESENTED } = await import('#pages/emulator/beside-chat/state.js')

function register(watch, options = {}) {
  const disposals = []
  watch({ ...options, onDispose: callback => disposals.push(callback) })
  return () => disposals.forEach(dispose => dispose())
}

test('a stale backend disposal leaves the new registration’s route intact', () => {
  const disposeOld = register(startBackend)
  const routing = currentRouting()
  const dispose = register(startBackend)
  disposeOld()
  assert.ok(currentRouting() === routing)
  dispose()
  assert.ok(currentRouting() !== routing)
})

test('replacing listeners preserves queued tokens and a late disposal leaves the new listeners attached', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const delta = text => emit({ type: 'message.delta', session_id: 'live', payload: { text } })
  buildRuntime.set('live', 'chat')
  const disposeOld = register(watchBuildChats)
  delta('a')
  const dispose = register(watchBuildChats)
  disposeOld()
  delta('b')
  t.mock.timers.tick(50)
  assert.equal(BUILD_CHATS.get().chat.items[0].text, 'ab')
  delta('c')
  dispose()
  delta('d')
  t.mock.timers.tick(50)
  assert.equal(BUILD_CHATS.get().chat.items[0].text, 'ab')
  assert.equal(scenario.events['message.delta'].size, 0)
})

test('concurrent opens share a retention per connection and late handles are released after disposal', async t => {
  const releases = []
  const pending = []
  const retain = route => {
    const { promise, resolve } = Promise.withResolvers()
    pending.push(() => resolve(() => releases.push(route.connectionId)))
    return promise
  }
  host.retainProfile = retain
  const routing = currentRouting()
  t.after(() => {
    delete host.retainProfile
    routing.selection = null
  })
  const select = connectionId => {
    routing.selection = { profile: 'hermretro', route: { connectionId, targetProfile: 'hermretro' } }
  }
  const dispose = register(watchBuildChats)
  select('one')
  const opens = [retainChatRoute(), retainChatRoute()]
  select('two')
  opens.push(retainChatRoute())
  await Promise.resolve()
  assert.equal(pending.length, 2)
  pending[0]()
  await opens[0]
  const disposeNext = register(watchBuildChats)
  dispose()
  await Promise.resolve()
  assert.deepEqual(releases, [])
  disposeNext()
  pending[1]()
  await Promise.all(opens)
  assert.deepEqual(releases, ['one', 'two'])
})

test('a late presentation cannot reopen a workspace or mark a game as presented after disposal', async () => {
  const request = Promise.withResolvers()
  const started = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.presentations'] = () => {
    started.resolve()
    return request.promise
  }
  const dispose = register(watchBuilds, { setTimeout: callback => callback() })
  emit({ type: 'message.complete' })
  await started.promise
  dispose()
  request.resolve({ ok: true, now: 10, presentations: [{ gameId: 'game', t: 10 }] })
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(PRESENTED.get().game, undefined)
  assert.equal(scenario.workspaces.length, 0)
})

function busyTurn(t, resume) {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  scenario.appProfile = 'hermretro'
  const requests = []
  scenario.byMethod['session.resume'] = params => {
    requests.push(params)
    return resume(params)
  }
  const modelChanges = []
  scenario.byMethod['config.set'] = params => modelChanges.push(params)
  const dispose = register(watchBuildChats)
  buildRuntime.set('polling', 'turn')
  BUILD_CHATS.set({ turn: { stored: 'turn', runtime: 'polling', busy: false, items: [], segments: {} } })
  emit({ type: 'message.start', session_id: 'polling', payload: {} })
  t.after(() => {
    dispose()
    scenario.appProfile = undefined
    delete scenario.byMethod['session.resume']
    delete scenario.byMethod['config.set']
    buildRuntime.delete('polling')
    BUILD_CHATS.set({})
  })
  return { dispose, requests, modelChanges }
}

const settle = () => new Promise(resolve => setImmediate(resolve))

test('disposing before the prompt check cancels the timer on a busy turn', async t => {
  const { dispose, requests } = busyTurn(t, () => ({ running: true }))
  const chat = BUILD_CHATS.get().turn
  assert.ok(chat.busy)
  dispose()
  t.mock.timers.tick(10_000)
  await settle()
  assert.deepEqual(requests, [])
  assert.equal(BUILD_CHATS.get().turn.runtime, null)
  assert.ok(!buildRuntime.has('polling'))
})

test('a turn that finished during disposal reloads its final reply without polling', async t => {
  const { dispose, requests } = busyTurn(t, () => ({
    session_id: 'reattached', running: false, messages: [{ role: 'assistant', content: 'Done.' }]
  }))
  dispose()
  t.after(register(watchBuildChats))
  await openBuildChat('turn')
  t.mock.timers.tick(10_000)
  await settle()
  assert.deepEqual(requests, [{ session_id: 'turn', display_projection: true }])
  assert.equal(BUILD_CHATS.get().turn.busy, false)
  assert.equal(BUILD_CHATS.get().turn.items[0]?.text, 'Done.')
})

for (const outcome of ['ended', 'waiting', 'failed']) {
  test('a late prompt check cannot affect a new registration (' + outcome + ')', async t => {
    const old = Promise.withResolvers()
    const fresh = Promise.withResolvers()
    const replies = [old, fresh]
    const { dispose, requests, modelChanges } = busyTurn(t, params =>
      params.display_projection ? { session_id: 'reattached', running: true } : replies.shift().promise
    )
    const chat = { ...BUILD_CHATS.get().turn, heldPick: { model: 'new', provider: 'provider' } }
    BUILD_CHATS.set({ turn: chat })
    t.mock.timers.tick(1_200)
    assert.deepEqual(requests, [{ session_id: 'turn', omit_messages: true }])
    dispose()
    t.after(register(watchBuildChats))
    await openBuildChat('turn')
    await settle()
    t.mock.timers.tick(1_200)
    const attached = BUILD_CHATS.get().turn
    assert.equal(attached.runtime, 'reattached')
    assert.equal(buildRuntime.get('reattached'), 'turn')
    assert.deepEqual(requests.slice(1), [
      { session_id: 'turn', display_projection: true },
      { session_id: 'turn', omit_messages: true }
    ])

    if (outcome === 'failed') old.reject(new Error('offline'))
    else if (outcome === 'ended') old.resolve({ running: false })
    else old.resolve({ running: true, open_requests: [{ method: 'clarify', id: 'old' }] })
    await settle()
    assert.ok(BUILD_CHATS.get().turn === attached)
    assert.deepEqual(modelChanges, [])

    if (outcome === 'waiting') {
      fresh.resolve({ running: false })
      await settle()
      assert.equal(BUILD_CHATS.get().turn.busy, false)
      assert.equal(modelChanges.length, 1)
      assert.equal(modelChanges[0].session_id, 'reattached')
      t.mock.timers.tick(10_000)
      assert.equal(requests.length, 3)
    } else {
      fresh.resolve({ running: true, open_requests: [{ method: 'clarify', id: 'fresh' }] })
      await settle()
      assert.equal(BUILD_CHATS.get().turn.items[0]?.requestId, 'fresh')
      assert.ok(BUILD_CHATS.get().turn.busy)
      assert.deepEqual(modelChanges, [])
    }
  })
}

test('a new registration retains the selected studio route again only when the conversation opens', async t => {
  const { dispose, requests } = busyTurn(t, () => ({}))
  scenario.appProfile = 'default'
  const routing = currentRouting()
  const route = { connectionId: 'studio', targetProfile: 'hermretro' }
  const calls = []
  host.retainProfile = target => {
    calls.push(['retain', target])
    return () => calls.push(['release', target])
  }
  scenario.requestProfileHook = (target, method, params) => {
    calls.push([method, target, params])
    return { session_id: 'fresh', running: !params.omit_messages }
  }
  t.after(() => {
    delete host.retainProfile
    delete scenario.requestProfileHook
    routing.selection = null
  })
  routing.selection = { profile: 'hermretro', route }
  await retainChatRoute()
  dispose()
  const disposeNext = register(watchBuildChats)
  t.after(disposeNext)
  routing.selection = { profile: 'hermretro', route: { ...route, connectionId: 'other' } }
  t.mock.timers.tick(10_000)
  await settle()
  assert.deepEqual(calls, [['retain', route], ['release', route]])

  routing.selection = { profile: 'hermretro', route }
  await openBuildChat('turn')
  t.mock.timers.tick(1_200)
  await settle()
  assert.deepEqual(calls.slice(2), [
    ['retain', route],
    ['session.resume', route, { session_id: 'turn', display_projection: true }],
    ['session.resume', route, { session_id: 'turn', omit_messages: true }]
  ])
  assert.deepEqual(requests, [])
  assert.equal(BUILD_CHATS.get().turn.busy, false)
  disposeNext()
  await settle()
  assert.deepEqual(calls.slice(5), [['release', route]])
})

test('live replacement keeps pending timers, in-flight replies and the next prompt check', async t => {
  const reply = Promise.withResolvers()
  const { dispose, requests } = busyTurn(t, () => reply.promise)
  const disposeSecond = register(watchBuildChats)
  dispose()
  t.mock.timers.tick(1_200)
  assert.equal(requests.length, 1)
  const disposeThird = register(watchBuildChats)
  t.after(disposeThird)
  disposeSecond()
  reply.resolve({ running: true, open_requests: [{ method: 'clarify', id: 'q' }] })
  await settle()
  assert.equal(BUILD_CHATS.get().turn.items[0]?.requestId, 'q')
  t.mock.timers.tick(4_000)
  await settle()
  assert.equal(requests.length, 2)
  disposeThird()
  t.mock.timers.tick(4_000)
  await settle()
  assert.equal(requests.length, 2)
})
