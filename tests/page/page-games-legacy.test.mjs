// Run alone: node tests/page/page-games-legacy.test.mjs [path to a node_modules folder]
// The page against a gateway still running the release before installs (an update keeps it until Hermes restarts):
// its library rows carry neither `source` nor `install`, and every one is a game of the user's own, so each keeps its
// chat on Games and its place on Build. A row that says it has no source (`source: false`, or an install of the game
// alone from a gateway older than `source`) still has none. (A tab's id-and-title game before its status:
// page-emulator-chatless.)
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

// A row as that release's games RPC answers it (backend/library/games.py describe() and rpcs.py games at its tag).
const legacy = (id, title, fields = {}) => ({
  id, title, projectRoot: `/home/u/ChromaticGames/${title}`, kind: 'gbstudio', state: 'unbuilt', rom: null, webExport: false, web: null,
  thumb: null, cover: false, card: null, displayTitle: title, chat: null, session: null, error: null, ...fields
})
const OWN = legacy('aaa111aaa111', 'Comet', { session: { storedId: 'st-comet', thisProfile: true, profileName: null, exists: true } })
const ALONE = legacy('bbb222bbb222', 'Alone', { install: { mode: 'game' } })
const SAID = legacy('ccc333ccc333', 'Said', { source: false })

await runScenario(async ({ answered, buildScenario, check, mount, page, scenario, settle, tab }) => {
  buildScenario({ selected: OWN.id })
  scenario.status = answered({ ...scenario.status.data, hardware_enabled: false })
  scenario.games = answered({ ok: true, games: [OWN, ALONE, SAID], pending: [], gamesDir: '/home/u/ChromaticGames',
    device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
  const view = await mount(page)
  await settle()

  check('Build opens the remembered game of the user\'s own from a row of that release', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet')
  })

  await tab('Games')
  await settle()
  const primary = title => [...view.node.querySelectorAll('.cs-gcard')].find(card => card.querySelector('h3')?.textContent === title)
    ?.querySelector('.cs-split .main')?.textContent ?? ''
  check('on Games its card keeps Build in chat', () => { assert.match(primary('Comet'), /Build in chat/) })
  check('a row with no source says so and keeps no chat', () => {
    assert.doesNotMatch(primary('Alone'), /Build in chat/)
    assert.doesNotMatch(primary('Said'), /Build in chat/)
  })
})
