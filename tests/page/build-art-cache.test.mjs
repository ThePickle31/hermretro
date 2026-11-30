import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { act } = await import('react')
const { jsx } = await import('react/jsx-runtime')
const { createRoot } = await import('react-dom/client')
const { AssetGame, forgetAsset, subscribeAsset, useAsset } = await import('#pages/build/assets/cache.js')
const { RPC_ASSET } = await import('#app/rpc.js')
const { scenario } = await import('./sdk-stub.mjs')

scenario.appProfile = 'hermretro'

const image = (path, dataUrl = 'data:image/png;base64,YQ==') => ({ ok: true, path, dataUrl })
const get = (path, root) => {
  const { promise, resolve } = Promise.withResolvers()
  const stop = subscribeAsset(path, null, root, resolve)
  return promise.finally(stop)
}

function renderAssets() {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  const container = document.querySelector('main')
  const app = createRoot(container)
  const Probe = ({ path }) => {
    const { state, asset } = useAsset(path)
    return jsx('span', { children: asset?.path ?? state })
  }
  const render = groups => act(() => {
    app.render(groups.map(([root, ids]) => jsx(AssetGame.Provider, {
      value: root, children: ids.map(id => jsx(Probe, { path: id }, id))
    }, root)))
  })
  return {
    render, contents: () => [...container.children].map(el => el.textContent),
    close: async () => { await act(() => app.unmount()); dom.window.close() }
  }
}

test('a game switch drops abandoned queued paths and keeps requests with a mounted consumer', async () => {
  const calls = [], pending = []
  scenario.byMethod[RPC_ASSET] = ({ path, root }) => {
    const { promise, resolve } = Promise.withResolvers()
    calls.push([root, path])
    pending.push(() => resolve(image(root + '/' + path)))
    return promise
  }
  const view = renderAssets()

  try {
    const kept = ['shared', ['shared.png']]
    await view.render([['old', ['a.png', 'b.png', 'c.png', 'd.png', 'unmounted.png']], kept])
    assert.deepEqual(calls, ['a.png', 'b.png', 'c.png', 'd.png'].map(path => ['old', path]))
    await view.render([kept, ['new', ['a.png']]])
    await act(() => { pending[0](); pending[1]() })
    assert.deepEqual(calls.slice(4), [['shared', 'shared.png'], ['new', 'a.png']])
    await act(() => pending.slice(2).forEach(finish => finish()))
    assert.deepEqual(view.contents(), ['shared/shared.png', 'new/a.png'])
    await view.render([['old', ['a.png']]])
    assert.deepEqual(view.contents(), ['old/a.png'])
    assert.equal(calls.filter(([root, path]) => root === 'old' && path === 'a.png').length, 1)
  } finally {
    await view.close()
  }
})

test('a late reply without a view is evicted before artwork a view used', async () => {
  const calls = []
  const late = Promise.withResolvers()
  const large = 'data:image/png;base64,' + 'A'.repeat(6 * 1024 * 1024)
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    calls.push(path)
    return path === 'late.png' ? late.promise : image(path, large)
  }

  const stop = subscribeAsset('late.png', null, 'previous-game', () => {})
  await setImmediate()
  stop()
  try {
    await get('first.png', 'current-game')
    late.resolve(image('late.png', large))
    await setImmediate()
    await get('second.png', 'current-game')
    await get('first.png', 'current-game')
    assert.deepEqual(calls, ['late.png', 'first.png', 'second.png'])
  } finally {
    forgetAsset('late.png', 'first.png', 'second.png')
  }
})

test('large images evict by bytes while mounted images stay loaded and reuse one request', async () => {
  const calls = []
  const large = 'data:image/png;base64,' + 'A'.repeat(7 * 1024 * 1024)
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    calls.push(path)
    return image('/resolved/' + path, large)
  }
  const view = renderAssets()

  try {
    await view.render([['large', ['held.png']]])
    await get('one.png', 'large')
    await get('two.png', 'large')
    assert.deepEqual(view.contents(), ['/resolved/held.png'])
    await view.render([['large', ['held.png']], ['other', []]])
    await get('held.png', 'large')
    assert.deepEqual(calls, ['held.png', 'one.png', 'two.png'], 'eviction preserves mounted consumers and deduplication')
    await view.render([])
    await get('two.png', 'large')
    assert.equal(calls.length, 3, 'the most recently loaded large image is still cached')
    await get('held.png', 'large')
    assert.equal(calls.length, 4, 'once unmounted, an evicted image is fetched again')
  } finally {
    await view.close()
  }
})

test('small results are limited by count and cache hits keep recently accessed files', async () => {
  const reads = []
  scenario.byMethod[RPC_ASSET] = ({ path }) => { reads.push(path); return image(path) }

  await Promise.all(Array.from({ length: 200 }, (_, i) => get(`small-${i}`, 'small')))
  await get('small-0', 'small')
  await get('small-200', 'small')
  await get('small-0', 'small')
  assert.equal(reads.filter(path => path === 'small-0').length, 1)
  await get('small-1', 'small')
  assert.equal(reads.filter(path => path === 'small-1').length, 2)
})

test('restoring a file refreshes its mounted views and ignores the superseded reply', async () => {
  const reply = []
  scenario.byMethod[RPC_ASSET] = () => {
    const { promise, resolve } = Promise.withResolvers()
    reply.push(resolve)
    return promise
  }
  const view = renderAssets()

  try {
    await view.render([['restore', ['sprite.png']]])
    await act(() => forgetAsset('sprite.png'))
    assert.equal(reply.length, 2)
    await act(() => reply[1](image('/resolved/current')))
    assert.deepEqual(view.contents(), ['/resolved/current'])
    await act(() => reply[0](image('/resolved/obsolete')))
    assert.deepEqual(view.contents(), ['/resolved/current'])
    await act(() => forgetAsset('/resolved/current'))
    assert.equal(reply.length, 3, 'the resolved name invalidates the requested name too')
    await act(() => reply[2](image('/resolved/restored')))
    assert.deepEqual(view.contents(), ['/resolved/restored'])
  } finally {
    await view.close()
    await setImmediate()
  }
})
