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

function catalog(answers) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const options = { ...catalogRead(client, KEY, async () => {
    const answer = answers.shift()

    if (answer instanceof Error) {
      throw answer
    }

    return answer
  }), staleTime: 0 }
  const query = () => client.getQueryCache().find({ queryKey: KEY })

  return {
    read: async () => options.select(await client.fetchQuery(options)),
    again: () => options.refetchInterval(query()),
    failed: () => client.fetchQuery(options).then(() => false, () => true)
  }
}

test('each answer is asked again once, five seconds later', async () => {
  const { read, again } = catalog([{ providers: [codex(SHORT)] }, { providers: [codex(FULL)] }])

  assert.deepEqual((await read()).providers[0].models, SHORT)
  assert.equal(again(), 5_000)
  assert.deepEqual((await read()).providers[0].models, FULL)
  assert.equal(again(), false)
})

test('a provider keeps the models its last answer listed until the second answer', async () => {
  const caps = { 'gpt-6.2-sol': { fast: true }, 'gpt-6.1-sol': { fast: false } }
  const { read, again } = catalog([
    { providers: [codex(FULL, { capabilities: caps })] },
    { providers: [codex(FULL, { capabilities: caps })] },
    { model: 'gpt-6.1-sol', providers: [codex([...SHORT, 'gpt-7-new'], { capabilities: { 'gpt-7-new': { fast: true } } }), claude] },
    { providers: [codex(SHORT), claude] }
  ])

  await read()
  await read()
  const held = await read()

  assert.equal(held.model, 'gpt-6.1-sol')
  assert.deepEqual(held.providers[0].models, [...FULL, 'gpt-7-new'])
  assert.equal(held.providers[0].total_models, 4)
  assert.deepEqual(held.providers[0].capabilities, { ...caps, 'gpt-7-new': { fast: true } })
  assert.deepEqual(held.providers[1], claude)
  assert.equal(again(), 5_000)
  assert.deepEqual((await read()).providers[0], codex(SHORT))
  assert.equal(again(), false)
})

test('a provider the answer no longer lists keeps nothing', async () => {
  const { read } = catalog([{ providers: [codex(FULL), claude] }, { providers: [codex(FULL), claude] }, { providers: [claude] }])

  await read()
  await read()
  assert.deepEqual((await read()).providers, [claude])
})

test('an answer without providers is passed on as it came', async () => {
  const { read } = catalog([{ providers: [codex(FULL)] }, { providers: [codex(FULL)] }, { ok: false }])

  await read()
  await read()
  assert.deepEqual(await read(), { ok: false })
})

test('a read that failed is not asked again', async () => {
  const { read, again, failed } = catalog([{ providers: [codex(FULL)] }, new Error('gateway closed')])

  await read()
  assert.equal(await failed(), true)
  assert.equal(again(), false)
})
