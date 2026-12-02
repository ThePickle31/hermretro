// The factory reset on hermretro's settings page (Settings → Plugins → hermretro): choose what to keep, confirm by
// typing "reset", then the steps in order (the backend's parts, the studio profile through Hermes, the update) and how it ended; Reload & restart gateway afterwards. Nothing is deleted while a game is being built, and
// the studio profile stays when hermretro is installed in it.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { runScenario } from './harness.mjs'

const modules = findModules(['@tanstack/query-core'])
assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
const { QueryClient } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))

await runScenario(async ({
  act, answered, complete, doctor, dom, host, scenario, settingsPages, page: studioEntry, mount, settle, click, check, typeInto
}) => {
  const document = dom.window.document
  const STUDIO = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }
  const log = []
  let active = []
  let installedIn = { profile: 'default', linked: false }
  const plan = {
    ok: true,
    parts: {
      games: { bytes: 130e6, count: 14 }, history: { bytes: 31e6 }, chats: { count: 2 }, profile: { ours: true }, settings: {},
      toolchain: { bytes: 2.4e9, custom: false }, logs: { bytes: 15e6 }
    }
  }
  // Every profile on this connection has a route (Hermes lists the app's own too); the reset uses only routes.
  const HOME = { connectionId: 'local', profile: 'default', targetProfile: 'default' }
  scenario.routes = [STUDIO, HOME]
  let version = '1.2.3'
  let updated = false
  let named = { exists: true, ours: true, installed: true }
  scenario.byMethod['plugin.hermretro.status'] = () => ({ ok: true, plugin: { version, installed_in: installedIn }, profile: { studio: named } })
  scenario.byMethod['plugins.manage'] = params => { log.push(`update:${params.action}`); return updated ? { ok: true } : { ok: true, unchanged: true } }
  scenario.byMethod['plugin.hermretro.studio_profile'] = () => ({ ok: true })
  scenario.byMethod['plugin.hermretro.reset_plan'] = () => plan
  scenario.requestProfileHook = (route, method, params) => {
    // The profile hermretro is installed in answers as the app's own does.
    if ((route.profile === 'default' || route.profile === 'work') && method === 'plugin.hermretro.reset') {
      log.push(`${params.part}@${route.profile}`); return { ok: true, removed_bytes: 0 }
    }
    if (route.profile === 'default' || route.profile === 'work') {
      const answer = scenario.byMethod[method]
      if (!answer) throw Object.assign(new Error('unknown method'), { code: -32601 })
      return typeof answer === 'function' ? answer(params) : answer
    }
    // The hermretro profile answers as itself, when hermretro is set up there.
    if (method === 'plugin.hermretro.status') {
      if (!named.installed) throw Object.assign(new Error('unknown method'), { code: -32601 })
      return { ...scenario.byMethod['plugin.hermretro.status'](), profile: { is_studio: true } }
    }
    if (method === 'plugin.hermretro.reset_plan') return plan
    if (method === 'plugin.hermretro.reset') { log.push(params.part); return { ok: true, removed_bytes: 1e6 } }
    if (method === 'session.active_list') return { sessions: active }
    if (method === 'plugins.manage') { log.push(`studio:${params.action}`); return { ok: true, gateway_reloaded: true } }
    throw new Error(`unexpected ${method}`)
  }
  const dialog = () => document.querySelector('[role=dialog]')
  const said = () => dialog()?.textContent.replace(/\s+/g, ' ') ?? ''
  const choice = label => [...document.querySelectorAll('[data-segmented]')].find(node => node.getAttribute('aria-label') === label)
  const chosen = label => choice(label).querySelector('[aria-pressed=true]').textContent
  const pick = async (label, value) => {
    const button = [...choice(label).querySelectorAll('button')].find(node => node.textContent === value)
    await act(async () => { button.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  }
  const open = async () => {
    await click('Factory reset…'); await settle(40)
  }
  const confirm = async () => {
    await click('Continue', dialog())
    await typeInto(dialog().querySelector('input'), 'reset')
    await click('Reset', dialog()); await settle(60)
  }

  check('hermretro adds one settings page', () => { assert.equal(settingsPages.length, 1) })
  const page = await mount(settingsPages[0])
  await open()
  check('the dialog lists every part with what it holds; only Games is kept at first', () => {
    assert.match(said(), /Games14 games · 130 MB/)
    assert.match(said(), /Studio chats2 chats · Deleted with the studio profile/)
    assert.match(said(), /Plugin settingsDeleted with the studio profile/)
    assert.match(said(), /Toolchain & engine2\.4 GB/)
    assert.deepEqual(['Games', 'Build history', 'Toolchain & engine'].map(chosen), ['Keep', 'Delete', 'Delete'])
    assert.deepEqual([...dialog().querySelectorAll('[role=group]')].map(node => node.getAttribute('aria-label')).slice(0, 2), ['Games', 'Build history'], 'each Keep/Delete pair is named for its part')
  })
  await pick('Studio profile', 'Keep'); await pick('Studio chats', 'Keep'); await pick('Games', 'Delete'); await pick('Logs & captures', 'Keep')
  check('deleting Games takes build history with it', () => {
    assert.match(said(), /Build history31\.0 MB · Deleted with Games/)
    assert.match(said(), /Logs & captures15\.0 MB · Game captures go with Games/)
    assert.ok(choice('Build history').querySelector('button').disabled)
  })
  await pick('Logs & captures', 'Delete')
  check('Logs & captures stays free to choose while Games is deleted', () => { assert.equal(chosen('Logs & captures'), 'Delete') })
  await pick('Logs & captures', 'Keep'); await click('Continue', dialog())
  check('the confirm step carries the note where the kept size would be', () => { assert.match(said(), /Keep.*Logs & capturesGame captures go with Games/) })
  await typeInto(dialog().querySelector('input'), 'reset')
  await click('Back', dialog())
  await click('Continue', dialog())
  check('going back to the choices asks for the word again', () => {
    assert.equal(dialog().querySelector('input').value, '')
    assert.ok([...dialog().querySelectorAll('button')].find(node => node.textContent === 'Reset').disabled)
  })
  await click('Back', dialog())
  await pick('Games', 'Keep'); await pick('Logs & captures', 'Delete'); await pick('Studio chats', 'Delete')
  await pick('Build history', 'Keep')
  check('keeping build history while the chats go is allowed, and says what it loses', () => {
    assert.equal(chosen('Build history'), 'Keep')
    assert.match(said(), /Build history31\.0 MB · Numbered builds go with the chats/)
  })
  await pick('Build history', 'Delete')
  await click('Continue', dialog())
  check('the confirm step says what goes and what stays, and waits for the word', () => {
    assert.match(said(), /Delete.*Build history.*Studio chats.*Toolchain & engine/)
    assert.match(said(), /Keep.*Games.*Studio profile/)
    assert.ok([...dialog().querySelectorAll('button')].find(node => node.textContent === 'Reset').disabled)
  })
  await typeInto(dialog().querySelector('input'), 'reset')
  await click('Reset', dialog()); await settle(60)
  check('the backend parts go first, in order, then the update', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'chats', 'settings', 'toolchain', 'update:update'])
    assert.deepEqual(scenario.reset.at(-1), ['hermretro', 'doctor'], 'a toolchain reset discards every cached health report')
    assert.ok(!scenario.calls.some(call => call[0] === 'deleteProfile'))
  })
  check('the done screen says what was deleted, kept and the version', () => {
    assert.match(said(), /hermretro is reset/)
    assert.match(said(), /Deleted5\.0 MB/)
    assert.match(said(), /KeptGames, Studio profile/)
    assert.match(said(), /Version1\.2\.3, up to date/)
  })
  scenario.restartAnswer = false
  await click('Reload & restart gateway', dialog()); await settle()
  check('a restart the user says no to keeps the done screen and its summary', () => {
    assert.ok(scenario.calls.some(call => call[0] === 'restartGateway'))
    assert.match(said(), /hermretro is reset/)
    assert.equal(typeof scenario.storage.resetDone, 'object'); assert.ok(scenario.storage.resetDone)
  })
  scenario.restartAnswer = true
  await click('Reload & restart gateway', dialog()); await settle()
  check('a restart that goes ahead forgets the summary', () => { assert.equal(scenario.storage.resetDone ?? null, null) })
  await click('Close', dialog())

  log.length = 0
  await open()
  check('deleting the studio profile takes its chats and build history', () => {
    assert.equal(chosen('Studio profile'), 'Delete')
    assert.match(said(), /Build history31\.0 MB · Deleted with the studio profile/)
  })
  await confirm()
  check('the profile is deleted whole through Hermes after the backend parts, then no game points at its chats', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'settings', 'toolchain', 'links@default', 'update:update'])
    assert.deepEqual(scenario.calls.filter(call => call[0] === 'deleteProfile'), [['deleteProfile', 'hermretro', 'local']])
  })
  await click('Close', dialog())

  log.length = 0; updated = true
  await open(); await pick('Studio profile', 'Keep'); await confirm()
  check('a newer version is installed and loaded into the hermretro profile last', () => {
    assert.deepEqual(log.slice(-3), ['update:update', 'studio:toggle', 'studio:toggle'])
    assert.equal(scenario.storage.resetDone.update.kind, 'updated')
  })
  await page.close()
  version = '1.2.4'
  const reloaded = await mount(settingsPages[0]); await settle(40)
  check('the settings page the app loads next opens on how the reset ended, on the new version', () => {
    assert.match(said(), /hermretro is reset/)
    assert.match(said(), /Version1\.2\.3 → 1\.2\.4/)
  })
  await click('Close', dialog())
  check('closing it forgets the summary', () => { assert.equal(scenario.storage.resetDone ?? null, null) })
  updated = false; version = '1.2.3'

  log.length = 0; scenario.storage.updatePending = { at: 1, error: 'the hermretro profile did not reload' }
  await open(); await pick('Studio profile', 'Keep'); await confirm()
  check('an update that installed but did not finish loading is finished, not read as up to date', () => {
    assert.equal(scenario.storage.resetDone.update.kind, 'updated')
    assert.equal(scenario.storage.updatePending, null)
    assert.ok(log.includes('studio:toggle'))
  })
  await click('Close', dialog())

  plan.parts.profile = { ours: true, holds: true }
  await open()
  check('a studio profile that holds the games stays', () => {
    assert.match(said(), /Studio profileModel, sign-in, SOUL · Holds your games/)
    assert.equal(chosen('Studio profile'), 'Keep')
  })
  await click('Cancel', dialog())
  plan.parts.profile = { ours: true }

  log.length = 0
  const restarts = scenario.calls.filter(call => call[0] === 'restartGateway').length
  await open(); await pick('Studio profile', 'Keep')
  const step = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (method === 'plugin.hermretro.reset' && params.part === 'stop') scenario.appProfile = 'work'
    return step(route, method, params)
  }
  await confirm()
  check('the app switching profile partway moves nothing: every call keeps its own route, the update too', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs', 'chats', 'settings', 'toolchain', 'update:update'])
    assert.ok(scenario.calls.some(call => call[0] === 'requestProfile' && call[1] === 'default' && call[2] === 'plugins.manage'))
    assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === 'plugins.manage'), 'never through the app\'s own connection')
    assert.match(said(), /hermretro is reset/)
  })
  scenario.requestProfileHook = step
  await click('Reload & restart gateway', dialog()); await settle()
  check('the restart is refused once the app is on another profile than the reset ran on', () => {
    assert.equal(scenario.calls.filter(call => call[0] === 'restartGateway').length, restarts)
  })
  scenario.appProfile = undefined
  await click('Close', dialog())

  log.length = 0; active = [{ status: 'working', title: 'Frog Post' }]
  await open(); await confirm()
  check('nothing is deleted while a game is being built', () => {
    assert.deepEqual(log, [])
    assert.match(said(), /The reset stopped/)
    assert.match(said(), /Stopped atStopping the studio: A game is being built in "Frog Post"/)
    assert.match(said(), /KeptGames, Build history, Studio chats, Studio profile, Plugin settings, Toolchain & engine, Logs & captures/)
  })
  await click('Close', dialog())

  log.length = 0; active = []
  const answer = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (method === 'plugin.hermretro.reset' && params.part === 'stop') active = [{ status: 'working', title: 'Owl' }]
    return answer(route, method, params)
  }
  await open(); await confirm()
  check('a build started after the first check stops the reset at the next step', () => {
    assert.deepEqual(log, ['stop'])
    assert.match(said(), /Stopped atBuild history: A game is being built in "Owl"/)
  })
  scenario.requestProfileHook = answer
  await click('Close', dialog())

  active = []; installedIn = { profile: 'hermretro', linked: false }
  await open()
  check('the studio profile stays when hermretro is installed in it', () => {
    assert.match(said(), /Studio profileModel, sign-in, SOUL · hermretro is installed here/)
    assert.equal(chosen('Studio profile'), 'Keep')
    assert.ok(choice('Studio profile').querySelector('button').disabled)
  })
  await click('Cancel', dialog())

  // hermretro's agent half off in the profile it is installed in: the studio profile cannot be deleted from here.
  installedIn = { profile: 'default', linked: false }
  const before15 = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    // Older hermretro there: it answers status but has no reset calls.
    if (route.profile === 'default' && method === 'plugin.hermretro.reset_plan') throw Object.assign(new Error('unknown method'), { code: -32601 })
    return before15(route, method, params)
  }
  await open()
  check('the studio profile stays while hermretro is off, or older, where it is installed', () => {
    assert.match(said(), /Studio profileModel, sign-in, SOUL · Turn hermretro on in default/)
    assert.equal(chosen('Studio profile'), 'Keep')
  })
  await click('Cancel', dialog())
  scenario.requestProfileHook = (route, method, params) => {
    if (route.profile === 'default' && method === 'plugin.hermretro.reset' && params.part === 'links') throw new Error('unknown method')
    return before15(route, method, params)
  }
  await open(); await confirm()
  check('a profile deleted before its clean-up failed is said to be gone', () => {
    assert.match(said(), /Stopped atStudio profile: unknown method/)
    assert.doesNotMatch(said(), /Kept[^V]*Studio profile/)
  })
  await click('Close', dialog())
  scenario.requestProfileHook = before15

  // hermretro off (or older) in the studio profile: the error names it.
  const before11 = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (route.profile === 'hermretro' && method === 'plugin.hermretro.reset_plan') throw Object.assign(new Error('unknown method'), { code: -32601 })
    return before11(route, method, params)
  }
  await open()
  check('a studio profile with hermretro off is named', () => { assert.match(said(), /Turn hermretro on in the hermretro profile/) })
  await click('Close', dialog())
  scenario.requestProfileHook = before11

  installedIn = { profile: 'default', linked: false }; named = { exists: true, ours: false, installed: false }
  const plans = () => scenario.calls.filter(call => call[0] === 'requestProfile' && call[1] === 'hermretro' && call[2] === 'plugin.hermretro.reset_plan').length
  const asked = plans()
  scenario.byMethod['plugin.hermretro.reset_plan'] = plan
  await open()
  check('a profile of the user\'s own named hermretro is never asked or touched', () => {
    assert.equal(plans(), asked)
    assert.match(said(), /Studio chats2 chats · Not made by hermretro/)
    assert.equal(chosen('Studio profile'), 'Keep')
  })
  await click('Cancel', dialog())
  named = { exists: true, ours: true, installed: true }

  log.length = 0; scenario.storage.updatePending = { at: 1, error: null, connectionId: 'vps', profile: 'default' }
  await open(); await pick('Studio profile', 'Keep'); await confirm()
  check('an update left unfinished on another Hermes is neither finished nor forgotten here', () => {
    assert.ok(!log.includes('update:update'))
    assert.match(said(), /Stopped atUpdating hermretro: Another hermretro update is unfinished/)
    assert.equal(scenario.storage.updatePending.connectionId, 'vps')
  })
  await click('Close', dialog())
  scenario.storage.updatePending = null

  const beforeDelete = scenario.requestProfileHook
  const gamesRpc = 'plugin.hermretro.games'
  const playerRpc = 'plugin.hermretro.player'
  scenario.requestProfileHook = (route, method, params) => [gamesRpc, playerRpc].includes(method)
    ? { ok: true, games: [], target: route }
    : beforeDelete(route, method, params)
  scenario.byMethod[gamesRpc] = scenario.byMethod[playerRpc] = { ok: true, games: [], target: 'ambient' }
  const showStatus = async (page, status = scenario.fns.status()) => {
    const data = await status
    scenario.status = answered(data)
    await page.rerender()
    return data
  }
  await act(async () => { scenario.connectionId = 'local' })
  const studioPage = await mount(studioEntry)
  assert.equal((await showStatus(studioPage)).via_profile, 'hermretro')
  const games = scenario.fns.games
  assert.equal((await games()).target, STUDIO)
  await studioPage.close()
  await act(async () => { scenario.appProfile = 'hermretro' })
  const before = scenario.calls.filter(call => call[0] === 'restartGateway').length
  await open(); await confirm()
  check('after deleting the studio profile the app was on, the app is on its default profile', () => {
    assert.equal(scenario.appProfile, 'default')
    assert.match(said(), /hermretro is reset/)
  })
  scenario.routes = [HOME]
  const ambientPage = await mount(studioEntry)
  await showStatus(ambientPage)
  const returnedGames = await scenario.fns.games()
  await ambientPage.close()
  const formerGames = await games()
  check('returning to the default profile clears its remembered route to the deleted studio', () => {
    assert.equal(returnedGames.target, 'ambient')
    assert.equal(formerGames, null)
  })
  scenario.restartAnswer = false
  await click('Reload & restart gateway', dialog()); await settle()
  check('and Reload & restart gateway still restarts it there', () => {
    assert.equal(scenario.calls.filter(call => call[0] === 'restartGateway').length, before + 1)
  })
  await click('Close', dialog())

  const remoteStudio = { ...STUDIO, connectionId: 'vps' }
  scenario.routes = [HOME, remoteStudio]
  const fallbackPage = await mount(studioEntry)
  assert.equal((await showStatus(fallbackPage)).doctorTarget.route, remoteStudio)
  const fallbackGames = scenario.fns.games
  await fallbackPage.close()
  scenario.routes = [STUDIO, HOME, remoteStudio]
  await open(); await confirm()
  const gamesOnFallback = await fallbackGames()
  check('resetting the active gateway keeps a studio route selected on another gateway', () => {
    assert.match(said(), /hermretro is reset/)
    assert.equal(gamesOnFallback.target, remoteStudio)
  })
  await click('Close', dialog())

  await open()
  await act(async () => { scenario.connectionId = 'vps' })
  const remotePage = await mount(studioEntry)
  assert.equal((await showStatus(remotePage)).doctorTarget.route, remoteStudio)
  const remoteGames = scenario.fns.games
  await remotePage.close()
  await confirm()
  const gamesAfterReset = await remoteGames()
  check('finishing a reset opened on another connection leaves the current studio route in place', () => {
    assert.match(said(), /hermretro is reset/)
    assert.equal(gamesAfterReset.target, remoteStudio)
  })
  await click('Close', dialog())
  const gameRoute = scenario.requestProfileHook
  await act(async () => { scenario.connectionId = 'local' })
  const statusRpc = 'plugin.hermretro.status'
  const readAmbient = scenario.byMethod[statusRpc]
  for (const probeConnection of ['local', 'probe-vps']) {
    const ordinary = { ...HOME, connectionId: probeConnection, profile: 'work', targetProfile: 'work' }
    const studioProbe = Promise.withResolvers()
    const probeStarted = Promise.withResolvers()
    let studioInstalled = false
    scenario.requestProfileHook = (route, method, params) => {
      if (route === ordinary && method === statusRpc) {
        return { ...readAmbient(), profile: { name: 'work', studio: { installed: studioInstalled } } }
      }
      if (route === STUDIO && method === statusRpc && params.sync !== false) {
        probeStarted.resolve()
        return studioProbe.promise
      }
      return gameRoute(route, method, params)
    }
    const switched = probeConnection !== scenario.connectionId
    if (switched) {
      await open()
      await act(async () => { scenario.connectionId = probeConnection })
    }
    scenario.byMethod[statusRpc] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
    scenario.routes = [ordinary]
    const adoptingPage = await mount(studioEntry)
    const fetchStatus = scenario.fns.status
    const fallbackPlayer = scenario.fns.player
    assert.equal((await showStatus(adoptingPage, fetchStatus())).doctorTarget.route, ordinary)
    const fallbackShelf = scenario.fns.games
    await adoptingPage.close()
    studioInstalled = true
    scenario.routes = [STUDIO, HOME, ordinary]
    const pendingAdoption = fetchStatus()
    await probeStarted.promise
    scenario.byMethod[statusRpc] = readAmbient
    if (!switched) await open()
    await confirm()
    studioProbe.resolve({ ...readAmbient(), profile: { is_studio: true } })
    const lateStatus = await pendingAdoption
    const shelfAfterDelete = await fallbackShelf()
    const outgoingPlayer = await fallbackPlayer()
    const previousStatus = scenario.status
    scenario.status = answered(lateStatus)
    const returnedPage = await mount(studioEntry)
    const playerAfterDelete = await scenario.fns.player()
    await returnedPage.close()
    scenario.status = previousStatus
    check(`deleting a studio retires the pending probe from ${probeConnection} and keeps its verified fallback`, () => {
      assert.match(said(), /hermretro is reset/)
      assert.equal(lateStatus.doctorTarget.route, ordinary)
      assert.equal(shelfAfterDelete.target, ordinary)
      assert.equal(playerAfterDelete.target, ordinary)
      assert.equal(outgoingPlayer, null)
    })
    await click('Close', dialog())
  }
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
  scenario.queryClient = client
  scenario.status = key => {
    const data = client.getQueryData(key)
    return data && answered(data)
  }
  scenario.doctor = answered(doctor([]))
  scenario.storage.page = 'emulator'
  scenario.storage.setup = { onboarded: true, hardwareSkipped: true }
  for (const lookup of ['fallback', 'adoption', 'deleted fallback', 'deleted adoption', 'retired adoption', 'stale roster']) {
    await act(async () => { scenario.connectionId = 'local' })
    scenario.routes = [STUDIO, HOME]
    await open()
    const retiredClaim = lookup === 'retired adoption'
    const staleRoster = lookup === 'stale roster'
    const deletedProbe = lookup.startsWith('deleted') || retiredClaim || staleRoster
    const adoption = lookup.endsWith('adoption')
    const hasSurvivor = (adoption && deletedProbe) || staleRoster
    const connectionId = 'VPS ' + lookup
    const probed = deletedProbe ? STUDIO : { ...STUDIO, connectionId }
    const survivor = { ...STUDIO, connectionId: 'surviving ' + lookup }
    const recreated = { ...STUDIO }
    const offline = { ...STUDIO, connectionId }
    const pending = Promise.withResolvers()
    const started = Promise.withResolvers()
    let probeCalls = 0
    let offlineCalls = 0
    scenario.requestProfileHook = (route, method, params) => {
      if (staleRoster && route.connectionId === offline.connectionId && method === statusRpc) {
        offlineCalls++
        throw new Error('The other gateway timed out')
      }
      if (method === statusRpc && params.sync !== false &&
        (route === probed || route === recreated || route === survivor)) {
        if (++probeCalls === 1) {
          started.resolve()
          return pending.promise
        }
        return complete
      }
      return gameRoute(route, method, params)
    }
    await act(async () => { scenario.connectionId = connectionId })
    scenario.routes = adoption && deletedProbe ? [probed, survivor] : staleRoster ? [offline, probed] : [probed]
    const unavailable = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
    scenario.byMethod[statusRpc] = adoption
      ? { ...complete, profile: { name: 'default', studio: { installed: true } } }
      : unavailable
    const firstPlayPage = await mount(studioEntry)
    const statusOptions = { ...scenario.queries.findLast(query => query.key === 'status'), queryFn: scenario.fns.status }
    const playerQuery = () => scenario.queries.findLast(query => query.key === 'player')
    const firstStatus = client.fetchQuery(statusOptions).then(data => ({ data }), error => ({ error }))
    await started.promise
    assert.equal(playerQuery().enabled, false)
    scenario.byMethod[statusRpc] = readAmbient
    if (staleRoster) scenario.routes = [{ ...offline }, survivor]
    if (lookup === 'deleted fallback') scenario.routes = []
    const deleteProfile = host.deleteProfile
    const deleteStarted = Promise.withResolvers()
    const confirmDeletion = Promise.withResolvers()
    if (retiredClaim) {
      host.deleteProfile = route => {
        void deleteProfile(route)
        deleteStarted.resolve()
        return confirmDeletion.promise
      }
    }
    await confirm()
    if (retiredClaim) {
      await deleteStarted.promise
      // A verified reply has been read when the reset completes, but the status caller has not yet claimed it.
      await act(async () => pending.resolve({ ...complete, profile: { get is_studio() { confirmDeletion.resolve(); return true } } }))
    }
    const fetchStatus = client.getQueryState(statusOptions.queryKey).fetchStatus
    if (!deletedProbe) pending.resolve(complete)
    const firstResult = await firstStatus
    if (retiredClaim) {
      host.deleteProfile = deleteProfile
      await settle()
    }
    assert.match(said(), /hermretro is reset/)
    if (hasSurvivor) {
      const label = staleRoster ? 'fallback rereads the roster without retrying the same offline profile' :
        'adoption resumes after the first studio is ' + (retiredClaim ? 'deleted before claim' : 'deleted during its read')
      check(label, () => {
        assert.equal(firstResult.data?.doctorTarget.route, survivor)
        assert.equal(probeCalls, adoption ? 2 : 3)
        if (staleRoster) assert.equal(offlineCalls, 1)
      })
    } else if (deletedProbe) {
      assert.match(firstResult.error?.message ?? '', /unknown method/)
      scenario.routes = [recreated]
      scenario.byMethod[statusRpc] = unavailable
      const status = await client.fetchQuery(statusOptions)
      check('a recreated studio can be discovered immediately after its old fallback probe is discarded', () => {
        assert.equal(status.doctorTarget.route, recreated)
        assert.equal(probeCalls, 3)
      })
      scenario.byMethod[statusRpc] = readAmbient
    } else {
      await firstPlayPage.rerender()
      const play = await scenario.fns.player()
      check(`resetting local preserves the VPS ${lookup} that enables the first Play`, () => {
        assert.equal(fetchStatus, 'fetching')
        assert.equal(firstResult.data?.doctorTarget.route, probed)
        assert.equal(playerQuery().enabled, true)
        assert.equal(play.target, probed)
        assert.equal(probeCalls, lookup === 'adoption' ? 1 : 2)
      })
    }
    if (deletedProbe) await act(async () => pending.resolve(complete))
    await firstPlayPage.close()
    await click('Close', dialog())
  }
  client.clear()
  scenario.queryClient = undefined
  scenario.status = undefined
  await act(async () => { scenario.connectionId = 'local' })
  scenario.requestProfileHook = beforeDelete
  scenario.routes = [STUDIO, HOME]
  scenario.appProfile = undefined

  installedIn = { profile: 'default', linked: false }; plan.parts.profile = { ours: false }
  await open()
  check('a hermretro profile hermretro did not make keeps its chats and itself', () => {
    assert.match(said(), /Studio chats2 chats · Not made by hermretro/)
    assert.equal(chosen('Studio chats'), 'Keep'); assert.equal(chosen('Studio profile'), 'Keep')
  })
  await click('Cancel', dialog())
  plan.parts.profile = { ours: true }

  log.length = 0
  const whole = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (method === 'plugin.hermretro.reset' && params.part === 'logs') {
      log.push('logs'); return { ok: false, code: 'PARTLY_REMOVED', error: '1 of its files or folders could not be deleted', removed_bytes: 2e6 }
    }
    return whole(route, method, params)
  }
  await open(); await pick('Studio profile', 'Keep'); await confirm()
  check('a part deleted only in part counts what went and is not listed as kept', () => {
    assert.deepEqual(log, ['stop', 'history', 'logs'])
    assert.match(said(), /Stopped atLogs & captures: 1 of its files/)
    assert.match(said(), /Deleted3\.0 MB/)
    assert.match(said(), /KeptGames, Studio chats, Studio profile, Plugin settings, Toolchain & engine/)
  })
  scenario.requestProfileHook = whole
  await click('Close', dialog())

  // hermretro installed in a profile of its own, no studio yet, the app on its default profile where hermretro is off.
  const WORK = { connectionId: 'local', profile: 'work', targetProfile: 'work' }
  installedIn = { profile: 'work', linked: false }; named = { exists: false }
  scenario.routes = [WORK, HOME]
  const off = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (route.profile === 'default' && method === 'plugin.hermretro.status') throw Object.assign(new Error('unknown method'), { code: -32601 })
    return off(route, method, params)
  }
  await open()
  check('hermretro installed in a profile the app is not on is found there', () => {
    assert.match(said(), /Studio profileModel, sign-in, SOUL · No studio profile/)
    assert.ok(scenario.calls.some(call => call[0] === 'requestProfile' && call[1] === 'work' && call[2] === 'plugin.hermretro.reset_plan'))
  })
  await click('Cancel', dialog())
  scenario.requestProfileHook = off; named = { exists: true, ours: true, installed: true }

  installedIn = { profile: 'default', linked: false }; scenario.routes = [{ ...STUDIO, connectionId: 'vps' }, HOME]
  scenario.byMethod['plugin.hermretro.reset_plan'] = plan
  await open()
  check('a hermretro profile only on another Hermes connection stops the reset before anything is chosen', () => {
    assert.match(said(), /The hermretro profile cannot be reached right now/)
    assert.ok(!dialog().querySelector('[data-segmented]'))
  })
  await reloaded.close()
})
