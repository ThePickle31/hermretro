// Coming back to the studio from another chat draws it with the last good status while that chat's own is read.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, complete, mount, page, check, settle }) => {
  scenario.storage = { page: 'games' }
  scenario.games = { data: { ok: true, games: [] }, isFetching: false }
  let answer = () => complete
  const asked = []
  scenario.byMethod['plugin.hermretro.status'] = params => { asked.push(params.chat ?? null); return answer() }
  const nav = studio => studio.node.querySelector('nav[aria-label="Studio pages"]')

  let studio = await mount(page)
  await settle()
  check('the studio opens on its first status', () => { assert.ok(nav(studio)); assert.deepEqual(asked, ['rt-1']) })
  await studio.close()

  const connection = scenario.connectionId
  answer = () => new Promise(() => {})
  scenario.connectionId = 'other'
  studio = await mount(page)
  await settle()
  check('another connection never borrows this one\'s good status', () => assert.match(studio.node.textContent, /Checking hermretro/))
  await studio.close()
  scenario.connectionId = connection

  const held = Promise.withResolvers()
  answer = () => held.promise
  scenario.focusedSessionId = 'rt-2'
  studio = await mount(page)
  check('another chat focused: the studio is drawn at once while its status is read', () => {
    assert.ok(nav(studio))
    assert.doesNotMatch(studio.node.textContent, /Checking hermretro|Asking the plugin/)
    assert.equal(asked.at(-1), 'rt-2')
  })
  held.resolve({ ok: false, error: 'the plugin stopped' })
  await settle()
  check('that chat\'s own answer then decides what is shown', () => assert.match(studio.node.textContent, /hermretro reported a problem/))
  await studio.close()

  answer = () => new Promise(() => {})
  scenario.focusedSessionId = 'rt-3'
  studio = await mount(page)
  await settle()
  check('a third chat does not bring back the status that problem replaced', () => {
    assert.equal(asked.at(-1), 'rt-3'); assert.match(studio.node.textContent, /Checking hermretro/)
  })
}, { liveQueries: ['status'] })
