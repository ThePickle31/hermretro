import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { registerAliases } from './aliases.mjs'

registerAliases()

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
const { catalogRead } = await import('#pages/build/composer/model-catalog.js')

const KEY = ['hermretro', 'models', 'profile']
const codex = (models, more = {}) => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: models.length, models, ...more })
const claude = { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 1, models: ['claude-opus-5-5'] }
const FULL = ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol']
const SHORT = ['gpt-6.1-sol']
const full = { providers: [codex(FULL)] }
const short = { providers: [codex(SHORT)] }
let gateways = 0

function catalog(context, answers) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const gateway = { id: `gateway-${(gateways += 1)}` }
  const options = queryKey => ({ ...catalogRead(client, queryKey, () => gateway.id, async () => {
    const answer = answers.shift()

    if (answer instanceof Error) {
      throw answer
    }

    return typeof answer === 'function' ? answer() : answer
  }), staleTime: 0 })
  const read = async (queryKey = KEY) => options(queryKey).select(await client.fetchQuery(options(queryKey)))
  const later = () => context.mock.timers.tick(5_000)

  context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 })

  return {
    client,
    gateway,
    read,
    later,
    settled: async () => {
      await read()
      later()
      await read()
    },
    again: (queryKey = KEY) => options(queryKey).refetchInterval(client.getQueryCache().find({ queryKey })),
    observe: () => new QueryObserver(client, options(KEY)).subscribe(() => {}),
    shown: () => options(KEY).select(client.getQueryData(KEY)),
    failed: () => client.fetchQuery(options(KEY)).then(() => false, () => true)
  }
}

test('an answer asks for a second one in five seconds, and the second for none', async context => {
  const { read, later, again } = catalog(context, [short, full])

  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), false)
})

test('a provider keeps the models its last answer listed until the second answer', async context => {
  const caps = { 'gpt-6.2-sol': { fast: true }, 'gpt-6.1-sol': { fast: false } }
  const first = { providers: [codex(FULL, { capabilities: caps })] }
  const next = { model: 'gpt-6.1-sol', providers: [codex([...SHORT, 'gpt-7-new'], { capabilities: { 'gpt-7-new': { fast: true } } }), claude] }
  const { read, later, settled, again } = catalog(context, [first, first, next, next])

  await settled()
  const held = await read()

  assert.equal(held.model, 'gpt-6.1-sol')
  assert.deepEqual(held.providers[0].models, [...FULL, 'gpt-7-new'])
  assert.equal(held.providers[0].total_models, 4)
  assert.equal(held.providers[0].partial, false)
  assert.deepEqual(held.providers[0].capabilities, { ...caps, 'gpt-7-new': { fast: true } })
  assert.deepEqual(held.providers[1], claude)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual(await read(), next)
  assert.equal(again(), false)
})

test('a read asked before the five seconds are over is not the second answer', async context => {
  const { read, later, settled, again } = catalog(context, [full, full, short, short, short])

  await settled()
  await read()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), false)
})

test('the five seconds start when the first answer arrives', async context => {
  const { read, later, settled, again } = catalog(context, [full, full, () => { later(); return short }, short, short])

  await settled()
  await read()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, SHORT)
})

test('a second answer that leaves out models the first listed is asked once more', async context => {
  for (const [third, models] of [[full, FULL], [short, SHORT]]) {
    const { read, later, again } = catalog(context, [full, short, third])

    await read()
    later()
    assert.deepEqual((await read()).providers[0].models, FULL)
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual((await read()).providers[0].models, models)
    assert.equal(again(), false)
    context.mock.timers.reset()
  }
})

test('a provider that lists only some of its models keeps them too, and is still read as partial', async context => {
  const { read, settled } = catalog(context, [full, full, { providers: [codex(['gpt-6.2-sol', 'gpt-6.1-sol'], { total_models: 3 })] }])

  await settled()
  const held = (await read()).providers[0]

  assert.deepEqual(held.models, FULL)
  assert.equal(held.total_models, 3)
  assert.equal(held.partial, true)
})

test('a first read under another key keeps the models the gateway last settled on', async context => {
  const other = ['hermretro', 'models', 'rt-1']
  const { read, later, settled, again } = catalog(context, [full, full, short, short])

  await settled()
  assert.deepEqual((await read(other)).providers[0].models, FULL)
  assert.equal(again(other), 5_000)
  later()
  assert.deepEqual((await read(other)).providers[0].models, SHORT)
})

test('a read that another one overtook settles nothing', async context => {
  const other = ['hermretro', 'models', 'rt-1']
  const slow = Promise.withResolvers()
  const { client, read, later } = catalog(context, [short, () => slow.promise, full, short])

  await read()
  later()
  const overtaken = read().catch(() => null)
  await client.refetchQueries({ queryKey: KEY })
  slow.resolve(short)
  await overtaken
  await new Promise(done => setImmediate(done))
  assert.deepEqual((await read(other)).providers[0].models, FULL)
})

test('nor while the read that overtook it is still out', async context => {
  const other = ['hermretro', 'models', 'rt-1']
  const slow = Promise.withResolvers()
  const overtaking = Promise.withResolvers()
  const { client, read, later, settled } = catalog(context, [full, full, short, () => slow.promise, () => overtaking.promise, short])

  await settled()
  await read()
  later()
  const overtaken = read()
  const refetched = client.refetchQueries({ queryKey: KEY })
  slow.resolve(short)
  await new Promise(done => setImmediate(done))
  assert.deepEqual((await read(other)).providers[0].models, FULL)
  overtaking.resolve(full)
  await Promise.all([overtaken, refetched])
})

test('a read still out when its picker goes away is kept when it answers', async context => {
  const slow = Promise.withResolvers()
  const { client, observe, shown, later } = catalog(context, [short, () => slow.promise])
  const leave = observe()

  await new Promise(done => setImmediate(done))
  later()
  const asked = client.refetchQueries({ queryKey: KEY })
  leave()
  slow.resolve(full)
  await asked
  assert.deepEqual(shown().providers[0].models, FULL)
})

test('an answer from another gateway keeps nothing and starts over', async context => {
  const { gateway, read, later, settled, again } = catalog(context, [full, full, short, short])

  await settled()
  gateway.id += '-other'
  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), 5_000)
  later()
  await read()
  assert.equal(again(), false)
})

test('a provider the answer no longer lists keeps nothing', async context => {
  const { read, settled } = catalog(context, [{ providers: [codex(FULL), claude] }, { providers: [codex(FULL), claude] }, { providers: [claude] }])

  await settled()
  assert.deepEqual((await read()).providers, [claude])
})

test('an answer without providers is passed on as it came', async context => {
  const { read, settled } = catalog(context, [full, full, { ok: false }])

  await settled()
  assert.deepEqual(await read(), { ok: false })
})

test('a read that failed is not asked again', async context => {
  const { read, again, failed } = catalog(context, [full, new Error('gateway closed')])

  await read()
  assert.equal(await failed(), true)
  assert.equal(again(), false)
})
