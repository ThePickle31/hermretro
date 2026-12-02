// Run alone: node tests/page/page-games-install-reload.test.mjs [path to a node_modules folder]
// A reload of the Games page while a downloaded game's install runs: the page knows the job only by the request id it
// kept in ctx.storage, finds it with game_jobs, and shows a card for it in Downloaded before the game has a folder.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ answered, buildScenario, check, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  scenario.storage.gameJobs = { 'install-1': { method: 'plugin.hermretro.game_install', params: { title: 'Space Game' } } }
  scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
  const shelf = await mount(page)
  await settle()
  check('the page asks game_jobs when it opens', () => {
    const jobs = scenario.queries.filter(query => query.key === 'gameJobs')
    assert.equal(jobs.at(-1)?.refetchOnMount, 'always', 'it reads the jobs again on every visit')
  })
  scenario.gameJobs = answered({ ok: true, jobs: [{ id: 'install-1', kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'running', step: 'fetching' }] })
  await shelf.rerender()
  check('the running install shows in Downloaded, in an empty library too, with its title', () => {
    const section = shelf.node.querySelector('section[aria-label="Downloaded"]')
    const card = section.querySelector('.cs-gcard')
    assert.match(card.querySelector('h3').textContent, /Space Game/)
    assert.match(card.querySelector('.cs-gline').textContent, /Installing…/)
    assert.ok(section.querySelector('input[aria-label="Game link"]'), 'the link field shows with no games')
  })
  scenario.gameJobs = answered({ ok: true, jobs: [], askedAt: Date.now() })
  await shelf.rerender()
  check('once the gateway knows it no more (it restarted), the job is dropped and its card goes', () => {
    assert.equal(scenario.storage.gameJobs['install-1'], undefined)
    assert.equal(shelf.node.querySelector('section[aria-label="Downloaded"] h3')?.textContent, 'Downloaded', 'the empty library keeps its Downloaded heading')
    assert.ok(shelf.node.querySelector('section[aria-label="Downloaded"] .cs-gcard') === null, 'the Downloaded shelf has no game card')
  })
})
