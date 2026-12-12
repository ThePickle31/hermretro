import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { host, emit, scenario } = await import('./sdk-stub.mjs')
const { startBackend } = await import('#app/backend.js')
const { currentRouting } = await import('#app/routing.js')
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
