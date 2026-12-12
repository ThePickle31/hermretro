import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { libraryGames } from './games-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const game = libraryGames(Math.round(Date.now() / 1000))[0]
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })

  const clock = holdTimers(1500)
  const actions = []
  const shareActions = []
  const pendingReview = Promise.withResolvers()
  let signedIn = false
  scenario.byMethod['plugin.hermretro.game_share_setup'] = ({ action }) => {
    if (action === 'status') return { ok: true, git: true, gh: true, accounts: [] }
    actions.push(action)
    if (action === 'cancelLogin' || signedIn) return { ok: true, waiting: false }
    return { ok: true, waiting: true, userCode: 'TEST-CODE' }
  }
  scenario.byMethod['plugin.hermretro.game_share'] = async ({ action, kind, mode }) => {
    shareActions.push(action)
    const manifest = [{ path: 'build/game.gbc', size: 32768 }]
    if (mode === 'source') manifest.push({ path: 'src/main.c', size: 123 })
    if (kind === 'export') return { ok: true, manifest }
    if (mode === 'game') await pendingReview.promise
    if (!signedIn) return { ok: false, manifest, github: { signedIn: false }, blocking: [{ code: 'GH_SIGNED_OUT' }] }
    return { ok: true, manifest, github: { signedIn: true, login: 'ada' }, repo: { name: 'ada/comet' }, licenses: ['MIT'] }
  }

  await mount(page)
  await settle()
  const doc = dom.window.document
  await click('Share', doc.querySelector('.cs-gcard'))
  await settle()
  const panel = doc.querySelector('.cs-share')
  await click('GitHub', panel)
  await settle()
  await click('Sign in with GitHub CLI', panel)
  await settle()
  assert.match(panel.textContent, /TEST-CODE/)
  await click('Game only', panel)
  await settle()
  check('changing contents keeps the code and cancellation available during the new review', () => {
    assert.match(panel.textContent, /TEST-CODE/)
    assert.match(panel.textContent, /Cancel sign-in/)
    assert.doesNotMatch(panel.textContent, /Review files|Review upload/)
  })
  await act(async () => pendingReview.resolve())
  await settle()
  await clock.fire()
  check('the new file list appears and the same sign-in keeps polling', () => {
    assert.match(panel.textContent, /Review files \(1\)/)
    assert.match(panel.textContent, /TEST-CODE/)
    assert.deepEqual(actions, ['login', 'loginStatus'])
  })
  await click('Cancel sign-in', panel)
  await settle()
  await clock.fire()
  check('cancel after changing contents stops sign-in polling', () => {
    assert.deepEqual(actions, ['login', 'loginStatus', 'cancelLogin'])
    assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in/)
  })

  await click('Sign in with GitHub CLI', panel)
  await settle()
  await click('Source', panel)
  await settle()
  signedIn = true
  await clock.fire()
  check('successful sign-in refreshes the selected contents without starting an upload', () => {
    assert.match(panel.textContent, /@ada/)
    assert.match(panel.textContent, /Review files \(2\)/)
    assert.match(panel.textContent, /Review upload/)
    assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in/)
    assert.deepEqual(actions.slice(3), ['login', 'loginStatus'])
    assert.deepEqual([...new Set(shareActions)], ['review'])
  })
})
