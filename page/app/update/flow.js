// Updating hermretro from its own page: Hermes's update (the same one as Hermes Market > Plugins), then what Hermes
// does not do by itself for us: reload the plugin in the hermretro profile (it only links the installed copy, and
// Hermes reloads only the profile that ran the update), refresh that profile's settings, and refresh this page.
// No React here, so the steps can be tested on their own.
import { host } from '#sdk'
import { ID, STUDIO_PROFILE } from '#app/ids.js'
import { routeProfile, routingVisit, studioTarget } from '#app/routing.js'
import { RPC_STUDIO_PROFILE } from '#app/rpc.js'

export const UPDATE_STEPS = ['Downloading and checking the new version', 'Loading it into the hermretro profile', 'Refreshing this page']
// Remembered across the page's own reload (the last step), so the new page can say how it went.
export const UPDATE_MARKER = 'update'
// Hermes installed the new version but the rest (the hermretro profile, the page) did not finish: { at, error }. Kept
// until a run finishes, so Finish update resumes it even though Hermes now answers "unchanged".
export const UPDATE_PENDING = 'updatePending'
const UPDATE_TIMEOUT_MS = 300_000

/** Call `method` on `target` ({ route, profile }): the app's own connection when `route` is null. */
export function requestOn(target, method, params, timeoutMs) {
  return target.route ? host.requestProfile(target.route, method, params, timeoutMs) : host.request(method, params, timeoutMs)
}

/** Where Hermes's update runs: the profile the plugin was installed into (status `plugin.installed_in`), reached
 *  through the app's own connection when the app is on it, else through its profile route. Null when there is
 *  nothing Hermes can update (a linked checkout) or that profile cannot be reached. */
export async function installTarget(installedIn) {
  const profile = installedIn?.linked ? null : (installedIn?.profile ?? null)

  if (!profile) {
    return null
  }

  let active = null

  try {
    active = host.state.profile?.get?.() ?? null
  } catch {
    active = null
  }

  if (profile === active) {
    return { route: null, profile }
  }

  if (typeof host.profileRoutes !== 'function' || typeof host.requestProfile !== 'function') {
    return null
  }

  const routes = (await host.profileRoutes().catch(() => [])) ?? []
  const route = routes.find(candidate => routeProfile(candidate) === profile)

  return route ? { route, profile } : null
}

/** The hermretro profile, to check for builds and reload after the update: the page's own route to it when it has
 *  one (or the app itself when the app is on it), else that profile's route from the app, whether or not the page
 *  adopted it yet. Null only when there is no such profile; `exists` (the status says the profile was made) turns a
 *  profile that cannot be found into an error, and a failed lookup always rejects: neither is read as "no profile",
 *  which would skip the build check and the reload. */
export async function studioReloadTarget(exists = false) {
  const owner = routingVisit()
  const known = studioTarget()

  if (known) {
    return { route: known.route, profile: STUDIO_PROFILE, owner }
  }

  if (typeof host.profileRoutes !== 'function' || typeof host.requestProfile !== 'function') {
    if (exists) {
      throw new Error('this Hermes cannot reach the hermretro profile from here')
    }

    return null
  }

  const routes = (await host.profileRoutes()) ?? []
  const route = routes.find(candidate => routeProfile(candidate) === STUDIO_PROFILE &&
    (candidate.connectionId ?? 'local') === (owner.connectionId ?? 'local'))

  if (route) {
    return { route, profile: STUDIO_PROFILE, owner }
  }

  if (exists) {
    throw new Error('the hermretro profile is not reachable right now')
  }

  return null
}

// A chat whose turn is under way (running, asking the user something, or starting): the agent may be building a game,
// and an update must not swap the plugin's code under it.
const BUSY_STATUSES = new Set(['starting', 'working', 'waiting', 'streaming'])

/** The titles of the hermretro profile's chats with a turn under way (Hermes's `session.active_list` there), [] when
 *  there is no such profile. Rejects when the profile cannot be asked. */
export async function busyChats(studio) {
  if (!studio) {
    return []
  }

  const answer = await requestOn(studio, 'session.active_list', {}, 15_000)
  if (!Array.isArray(answer?.sessions)) throw new Error('The studio could not confirm active chats.')

  return answer.sessions.filter(session => BUSY_STATUSES.has(session?.status)).map(session => String(session.title || session.preview || 'a chat').trim())
}

/** One sentence naming what is being built, for the popover, the Setup row and the reload banner. */
export function busySentence(chats, verb = 'update') {
  const names = chats.slice(0, 2).map(name => `"${name}"`).join(' and ')

  return chats.length === 1
    ? `A game is being built in ${names}. You can ${verb} when it finishes.`
    : `Games are being built in ${chats.length} chats (${names}${chats.length > 2 ? '…' : ''}). You can ${verb} when they finish.`
}

/** hermretro's row in Hermes's `plugins.manage list` answer, or null. */
export function pluginRow(list) {
  const rows = Array.isArray(list?.plugins) ? list.plugins : []

  return rows.find(row => row?.name === ID || row?.key === ID) ?? null
}

/** The page's copy of itself is refreshed only by the app: the same call Hermes Market > Plugins makes after an
 *  update. Not part of the plugin SDK, so it is used only when the app has it; false when it does not. */
export async function refreshDesktopHalf() {
  const reconcile = globalThis.window?.hermesDesktop?.reconcileDesktopPlugins

  if (typeof reconcile !== 'function') {
    return false
  }

  try {
    await reconcile()

    return true
  } catch {
    return false
  }
}

/** Turn the plugin off and on again in the hermretro profile: Hermes then loads the new code there too (it
 *  reloaded only the profile that ran the update). True when that profile now runs it without a restart. */
async function reloadStudio(studio) {
  if (studio.owner && studio.owner !== routingVisit()) return false
  let route = studio.route
  if (!route?.connectionId) {
    const owner = studio.owner
    if (!owner || typeof host.profileRoutes !== 'function') return false
    const profile = routeProfile(route) ?? studio.profile ?? owner.profile
    const routes = await host.profileRoutes()
    route = routes?.find(item => item.connectionId === (owner.connectionId ?? 'local') && routeProfile(item) === profile)
    if (!route || owner !== routingVisit()) return false
  }
  // Both halves use one concrete route even if Desktop switches profiles or the disable reply is lost.
  const toggle = enable => host.requestProfile(route, 'plugins.manage', { action: 'toggle', name: ID, enable }, 60_000)
  await toggle(false).catch(() => null)

  let answer = null

  for (let attempt = 0; attempt < 2 && !answer?.ok; attempt += 1) {
    answer = await toggle(true).catch(() => null)
  }

  if (!answer?.ok) {
    throw new Error('hermretro could not be switched back on in the hermretro profile.')
  }

  return Boolean(answer.gateway_reloaded) && !answer.restart_required
}

/** Load the plugin's files on disk into `studio` (the profile that runs hermretro for the page): first the settings
 *  they ship for the hermretro profile, refreshed from `install` (null for a linked checkout) when that is another
 *  profile, then, once nothing is being built there, the plugin reloaded. Resolves to `{ ok: true, reloaded }`
 *  (`reloaded` false when only a restart loads it) or `{ ok: false, error }`; never throws. */
export async function loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting = () => {}, waitMs = 2_000, checkTries = 5 }) {
  if (install && studio.profile === STUDIO_PROFILE && install.profile !== STUDIO_PROFILE) {
    // Settings the new version ships for the hermretro profile (its SOUL, toolsets). Not done is not finished.
    const installError = await confirmInstallIdle()

    if (installError) {
      return { ok: false, error: installError }
    }

    let finished

    try {
      finished = await requestOn(install, RPC_STUDIO_PROFILE, {}, 240_000)
    } catch (error) {
      finished = { ok: false, error: String(error?.message ?? error) }
    }

    if (!finished?.ok) {
      return { ok: false, error: `the hermretro profile's settings were not updated (${finished?.error ?? 'no answer'})` }
    }
  }

  // A turn started meanwhile finishes on the code it started with, then the profile reloads. Only a successful answer
  // with nothing building allows the reload: a failed check is never read as "idle".
  for (let failures = 0; ; ) {
    let chats

    try {
      chats = await busy()
      failures = 0
    } catch (error) {
      failures += 1

      if (failures >= checkTries) {
        return { ok: false, error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
      }

      chats = null
    }

    if (chats && !chats.length) {
      break
    }

    if (chats) {
      onWaiting(chats)
    }

    await new Promise(resolve => globalThis.setTimeout(resolve, waitMs))
  }

  onWaiting(null)

  const installError = await confirmInstallIdle()

  if (installError) {
    return { ok: false, error: installError }
  }

  try {
    return { ok: true, reloaded: await reloadStudio(studio) }
  } catch (error) {
    return { ok: false, error: String(error?.message ?? error) }
  }
}

/** Run the whole update. `install` and `studio` are targets ({ route, profile }; `studio` null when there is no
 *  hermretro profile yet); `options` carries `force` / `accept_capabilities` after the user agreed to what Hermes
 *  asked; `onStep(i)` follows UPDATE_STEPS. Resolves to one outcome, never throws:
 *  `{ kind: 'updated', restart, pageRefreshed }`, `{ kind: 'current' }`, `{ kind: 'busy', chats }` (a chat in the
 *  hermretro profile is building: nothing was changed), `{ kind: 'review', findings, lines, retry }` (Hermes wants the
 *  user to agree to something first: retry with `retry`, which keeps every earlier yes), `{ kind: 'blocked', error }`
 *  (the security check refused the new version), `{ kind: 'failed', error }` (nothing was changed) or
 *  `{ kind: 'partial', error }` (the new version is installed, but the hermretro profile or the page is not done yet).
 *  `busy()` names the chats building right now (busyChats). It is asked right before anything changes, and again before
 *  the hermretro profile is reloaded: a turn started meanwhile is waited for (`onWaiting(chats)`, every `waitMs`); the
 *  reload needs a successful idle answer, and `checkTries` failed checks in a row end in `partial`.
 *  `confirmInstallIdle()` reads the toolchain installer before each mutation and returns any reason to stop.
 *  `installed()` is called right before Hermes is asked to update (the caller remembers it, since a lost answer may
 *  follow an install) and `refused()` when Hermes definitely changed nothing; `resume` is set when an earlier run got
 *  that far: Hermes then answers "unchanged" and the remaining steps still run. */
export async function runUpdate({
  install,
  studio,
  options = {},
  resume = false,
  busy = async () => [],
  confirmInstallIdle,
  onStep = () => {},
  onWaiting = () => {},
  installed = () => {},
  refused = () => {},
  remember = () => {},
  waitMs = 2_000,
  checkTries = 5
}) {
  let building

  try {
    building = await busy()
  } catch (error) {
    return { kind: 'failed', error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
  }

  if (building.length) {
    return { kind: 'busy', chats: building }
  }

  const installError = await confirmInstallIdle()

  if (installError) {
    return { kind: 'failed', error: installError }
  }

  onStep(0)

  // Remembered before Hermes is asked: an answer lost on the way (a timeout, a dropped connection) may follow an
  // install, so it is treated as unfinished; Hermes's definite refusals below forget it again.
  installed()

  const refuse = outcome => {
    if (!resume) {
      refused()
    }

    return outcome
  }

  let result

  try {
    result = await requestOn(install, 'plugins.manage', { action: 'update', name: ID, ...options }, UPDATE_TIMEOUT_MS)
  } catch (error) {
    const message = String(error?.message ?? error ?? 'The update did not finish.')

    // Hermes's own refusal is a JSON-RPC error with a code (4021 for a failed pull): nothing changed. Without a code
    // the answer was lost on the way (a timeout, a dropped connection), after which the files may be new.
    return typeof error?.code === 'number'
      ? refuse({ kind: 'failed', error: message })
      : { kind: 'partial', error: `Hermes's answer was lost (${message}), so the update may not have finished` }
  }

  if (result?.scan_blocked) {
    const findings = Array.isArray(result.scan_findings) ? result.scan_findings : []

    return refuse(
      result.scan_verdict === 'caution' && !options.force
        ? { kind: 'review', findings, lines: [], retry: { ...options, force: true } }
        : { kind: 'blocked', error: `Hermes's security check stopped this version (${result.scan_verdict ?? 'blocked'}).` }
    )
  }

  if (result?.consent_required) {
    return refuse(
      options.accept_capabilities
        ? { kind: 'failed', error: result.error ?? 'Hermes did not apply the update.' }
        : {
            kind: 'review',
            findings: [],
            lines: Array.isArray(result.delta_lines) ? result.delta_lines : [],
            retry: { ...options, accept_capabilities: true }
          }
    )
  }

  if (!result?.ok) {
    return refuse({ kind: 'failed', error: result?.error ?? 'The update did not finish.' })
  }

  if (result.unchanged && !resume) {
    return refuse({ kind: 'current' })
  }

  let restart = Boolean(result.restart_required)

  onStep(1)

  if (studio && studio.profile !== install.profile) {
    const loaded = await loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting, waitMs, checkTries })

    if (!loaded.ok) {
      return { kind: 'partial', error: loaded.error }
    }

    restart = !loaded.reloaded || restart
  }

  onStep(2)
  remember({ result: 'updated', restart, at: Date.now() })

  return { kind: 'updated', restart, pageRefreshed: await refreshDesktopHalf() }
}

/** Load files already on disk (an update made outside this page: a terminal, Hermes Market > Plugins, git) into
 *  `studio` without updating: the same steps as the end of runUpdate, refused while something is being built.
 *  Resolves to `{ kind: 'reloaded', pageRefreshed }`, `{ kind: 'restart' }` (only a restart of Hermes loads it),
 *  `{ kind: 'busy', chats }` or `{ kind: 'failed', error }`; never throws. `loadedNow()` is called once Hermes runs the
 *  new code, right before the app is asked to refresh the page (so the page it loads can say how it went). */
export async function runReload({ install, studio, busy = async () => [], confirmInstallIdle, loadedNow = () => {}, onWaiting, waitMs, checkTries }) {
  let building

  try {
    building = await busy()
  } catch (error) {
    return { kind: 'failed', error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
  }

  if (building.length) {
    return { kind: 'busy', chats: building }
  }

  const loaded = await loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting, waitMs, checkTries })

  if (!loaded.ok) {
    return { kind: 'failed', error: loaded.error }
  }

  if (!loaded.reloaded) {
    return { kind: 'restart' }
  }

  loadedNow()

  return { kind: 'reloaded', pageRefreshed: await refreshDesktopHalf() }
}
