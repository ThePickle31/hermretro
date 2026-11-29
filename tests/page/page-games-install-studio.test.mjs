// Run alone: node tests/page/page-games-install-studio.test.mjs [path to a node_modules folder]
// Downloaded games are installed in the hermretro profile only: with the app on another profile and no route to the
// studio, Read asks no profile (callStudioOnly) and says why, while the shelf itself still shows.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ answered, buildScenario, check, click, complete, mount, page, scenario, settle, typeInto }) => {
  buildScenario()
  const elsewhere = { ...complete, profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: false, installed: false, ours: false } } }
  scenario.status = answered(elsewhere)
  scenario.ambient = elsewhere
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: [{ id: 'ddd444ddd444', title: 'Comet Drift', source: true, projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready', rom: null, webExport: false, thumb: null, chat: null, error: null, session: null }], unavailable: [], pending: [] })
  const shelf = await mount(page)
  await settle()
  const section = shelf.node.querySelector('section[aria-label="Downloaded"]')
  scenario.calls.length = 0
  await typeInto(section.querySelector('input[aria-label="Game link"]'), 'someone/space-game')
  await click('Read', section)
  await settle()
  check('Read goes to the studio profile only: without one it asks no profile and says why', () => {
    assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.game_inspect')), 'no profile was asked')
    assert.match(section.querySelector('[role="alert"]').textContent, /The hermretro profile is not set up/)
    assert.ok(/Comet Drift/.test(shelf.node.querySelector('.cs-shelf').textContent), 'the shelf still shows')
  })
})
