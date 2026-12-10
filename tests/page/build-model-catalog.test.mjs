import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { registerAliases } from './aliases.mjs'

registerAliases()

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
const { catalogRead } = await import('#pages/build/composer/model-catalog.js')

const KEY = ['hermretro', 'models', 'profile']
const codex = (models, more = {}) => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: models.length, models, ...more })
const claude = { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 1, models: ['claude-opus-5-5'] }
const FULL = ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol']
const SHORT = ['gpt-6.1-sol']
const full = { providers: [codex(FULL)] }

function catalog(context, answers) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const gateway = { id: 'A' }
  const options = { ...catalogRead(client, KEY, () => gateway.id, async () => {
    const answer = answers.shift()

    if (answer instanceof Error) {
      throw answer
    }

    return typeof answer === 'function' ? answer() : answer
  }), staleTime: 0 }
  const read = async () => options.select(await client.fetchQuery(options))

  context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 })

  return {
    gateway,
    read,
    later: () => context.mock.timers.tick(5_000),
    confirmed: async () => {
      await read()
      context.mock.timers.tick(5_000)
      await read()
    },
    again: () => options.refetchInterval(client.getQueryCache().find({ queryKey: KEY })),
    failed: () => client.fetchQuery(options).then(() => false, () => true)
  }
}

test('an answer asks for a second one in five seconds, and the second for none', async context => {
  const { read, later, again } = catalog(context, [{ providers: [codex(SHORT)] }, full])

  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), false)
})

test('a provider keeps the models its last answer listed until the second answer', async context => {
  const caps = { 'gpt-6.2-sol': { fast: true }, 'gpt-6.1-sol': { fast: false } }
  const first = { providers: [codex(FULL, { capabilities: caps })] }
  const { read, later, confirmed, again } = catalog(context, [
    first,
    first,
    { model: 'gpt-6.1-sol', providers: [codex([...SHORT, 'gpt-7-new'], { capabilities: { 'gpt-7-new': { fast: true } } }), claude] },
    { providers: [codex(SHORT), claude] }
  ])

  await confirmed()
  const held = await read()

  assert.equal(held.model, 'gpt-6.1-sol')
  assert.deepEqual(held.providers[0].models, [...FULL, 'gpt-7-new'])
  assert.equal(held.providers[0].total_models, 4)
  assert.deepEqual(held.providers[0].capabilities, { ...caps, 'gpt-7-new': { fast: true } })
  assert.deepEqual(held.providers[1], claude)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0], codex(SHORT))
  assert.equal(again(), false)
})

test('a read asked before the five seconds are over is not the second answer', async context => {
  const short = { providers: [codex(SHORT)] }
  const { read, later, confirmed, again } = catalog(context, [full, full, short, short, short])

  await confirmed()
  await read()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), false)
})

test('the five seconds start when the first answer arrives', async context => {
  const short = { providers: [codex(SHORT)] }
  const { read, later, confirmed, again } = catalog(context, [full, full, () => { later(); return short }, short, short])

  await confirmed()
  await read()
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), 5_000)
  later()
  assert.deepEqual((await read()).providers[0].models, SHORT)
})

test('a provider that lists only some of its models is passed on as it came', async context => {
  const some = models => ({ providers: [codex(models, { total_models: 3 })] })
  const { read, confirmed } = catalog(context, [full, full, some(['gpt-6.2-sol', 'gpt-6.1-sol'])])

  await confirmed()
  assert.deepEqual((await read()).providers[0], some(['gpt-6.2-sol', 'gpt-6.1-sol']).providers[0])
})

test('an answer from another gateway keeps nothing and starts over', async context => {
  const short = { providers: [codex(SHORT)] }
  const { gateway, read, later, confirmed, again } = catalog(context, [full, full, short, short])

  await confirmed()
  gateway.id = 'B'
  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), 5_000)
  later()
  await read()
  assert.equal(again(), false)
})

test('a provider the answer no longer lists keeps nothing', async context => {
  const { read, confirmed } = catalog(context, [{ providers: [codex(FULL), claude] }, { providers: [codex(FULL), claude] }, { providers: [claude] }])

  await confirmed()
  assert.deepEqual((await read()).providers, [claude])
})

test('an answer without providers is passed on as it came', async context => {
  const { read, confirmed } = catalog(context, [full, full, { ok: false }])

  await confirmed()
  assert.deepEqual(await read(), { ok: false })
})

test('a read that failed is not asked again', async context => {
  const { read, again, failed } = catalog(context, [full, new Error('gateway closed')])

  await read()
  assert.equal(await failed(), true)
  assert.equal(again(), false)
})
