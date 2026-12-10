import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { scenario } = await import('./sdk-stub.mjs')
const { routingVisit } = await import('#app/routing.js')
const { benchmarkTarget } = await import('#pages/benchmark/target.js')

test('a target names the gateway its requests go to, also after the studio route is gone', () => {
  const { discovery } = routingVisit()

  discovery.selection = { route: { connectionId: 'studio-gateway', profile: 'hermretro' }, profile: 'hermretro' }
  const target = benchmarkTarget()
  discovery.selection = null

  assert.equal(target.connection, 'studio-gateway')
  assert.equal(target.key, JSON.stringify(['studio-gateway', true]))
})

test('on the studio profile itself it is the app\'s own gateway', () => {
  scenario.connectionId = 'app-gateway'
  scenario.appProfile = 'hermretro'
  const target = benchmarkTarget()

  assert.equal(target.connection, 'app-gateway')
  assert.equal(target.here, true)
})
