// First-run reads never use ordinary status discovery: that RPC can sync a legacy profile.
import { host } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { STUDIO_PROFILE } from '#app/ids.js'
import { routeProfile, routeStillPresent, routingVisit, routeRevisions } from '#app/routing.js'
import { RPC_FIRST_RUN, RPC_STATUS } from '#app/rpc.js'

export const RESTART_TO_LOAD = 'Restart Hermes to load the updated plugin.'

export function requireAnswer(data) {
  if (data?.ok === true) return data
  throw Object.assign(new Error(data?.error || 'HermRetro could not confirm setup.'), {
    answered: data?.ok === false, code: data?.code, browser: data?.browser, source: data?.source
  })
}

export function bindingCurrent({ owner, route, revision }) {
  return owner === routingVisit() && routeStillPresent(owner, route, revision)
}

export function repairable(data) {
  return data?.state === 'repair_profile' || (data?.profile_state === 'owned' && !data.studio_route &&
    ['installing', 'verify', 'connect', 'repair'].includes(data.state))
}

async function readAt(binding, method, params = {}, timeout = 60_000) {
  const { route } = binding
  const current = () => bindingCurrent(binding)
  if (!current()) throw new Error('The studio connection changed.')
  const data = route ? await host.requestProfile(route, method, params, timeout) : await host.request(method, params, timeout)
  if (!current()) throw new Error('The studio connection changed.')
  return data
}

export async function requestAt(binding, method, params, timeout) {
  return requireAnswer(await readAt(binding, method, params, timeout))
}

export async function restartNeeded(binding) {
  return Boolean((await requestAt(binding, RPC_STATUS, { sync: false })).restart_needed)
}

export async function readFirstRun(owner) {
  const revision = routeRevisions.get()
  const local = { owner, revision, route: null }
  let ambient
  try {
    ambient = await requestAt(local, RPC_FIRST_RUN)
    if (ambient.studio_route || ['welcome', 'conflict'].includes(ambient.state)) return { ...local, data: ambient }
  } catch (error) {
    if (!describeRequestError(error).notLoaded) throw error
  }
  const routes = typeof host.profileRoutes === 'function' ? await host.profileRoutes() : []
  const candidates = (routes ?? []).filter(route => !route?.connectionId || route.connectionId === (owner.connectionId ?? 'local'))
    .sort((a, b) => Number(routeProfile(b) === STUDIO_PROFILE) - Number(routeProfile(a) === STUDIO_PROFILE))
  let stale = false
  for (const route of candidates) {
    if (ambient && routeProfile(route) !== STUDIO_PROFILE) continue
    const binding = { owner, revision, route }
    let data
    try {
      data = await requestAt(binding, RPC_FIRST_RUN)
    } catch (error) {
      if (describeRequestError(error).notLoaded) continue
      throw error
    }
    if (ambient && data.installation !== ambient.installation) continue
    // A studio answering off its own route still serves the folder it registered with, before a restore was adopted.
    if (data.studio_route || !ambient) return { ...binding, data, stale: !data.studio_route && routeProfile(route) === STUDIO_PROFILE }
    stale ||= data.session === ambient.session
  }
  if (ambient) return { ...local, data: ambient, stale }
  // Old gateways predate first_run. Keep an explicit route for activation, including ambient status.
  for (const route of [...candidates.filter(item => routeProfile(item) === STUDIO_PROFILE), null, ...candidates.filter(item => routeProfile(item) !== STUDIO_PROFILE)]) {
    const binding = { owner, revision, route }
    try {
      const status = await requestAt(binding, RPC_STATUS, { sync: false })
      if (status.plugin?.id === 'hermretro') {
        const profile = routeProfile(route) ?? status.profile?.name ?? owner.profile
        const activationRoute = candidates.find(item => item.connectionId === (owner.connectionId ?? 'local') &&
          item.targetProfile === profile && item.profile === (route?.profile ?? owner.profile))
        return { ...binding, activationRoute, data: { state: 'legacy', status } }
      }
    } catch (error) {
      if (!describeRequestError(error).notLoaded) throw error
    }
  }
  throw new Error('Reconnect to a gateway with the current HermRetro plugin.')
}

// The installing profile is a valid setup host. Its model catalog is never a studio catalog.
export async function studioModels(session, refresh = false) {
  const binding = await readFirstRun(routingVisit())
  if (!binding.data.studio_route || binding.data.session !== session) throw new Error('Reconnect to HermRetro to load models.')
  const data = await readAt(binding, 'model.options', refresh ? { refresh: true } : {}, 30_000)
  if (!Array.isArray(data?.providers)) throw new Error('Studio models are unavailable.')
  return data.providers
}
