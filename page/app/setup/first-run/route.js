// First-run reads never use ordinary status discovery: that RPC can sync a legacy profile.
import { host } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { STUDIO_PROFILE } from '#app/ids.js'
import { routeProfile, routeStillPresent, routingVisit, routeRevisions } from '#app/routing.js'
import { RPC_FIRST_RUN } from '#app/rpc.js'

export function requireAnswer(data) {
  if (data?.ok === true) return data
  throw Object.assign(new Error(data?.error || 'HermRetro could not confirm setup.'), {
    code: data?.code, browser: data?.browser, source: data?.source
  })
}

export async function requestAt(binding, method, params = {}, timeout = 60_000) {
  const { owner, route, revision } = binding
  const current = () => owner === routingVisit() && routeStillPresent(owner, route, revision)
  if (!current()) throw new Error('The studio connection changed.')
  const data = route ? await host.requestProfile(route, method, params, timeout) : await host.request(method, params, timeout)
  if (!current()) throw new Error('The studio connection changed.')
  return requireAnswer(data)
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
    if (data.studio_route || !ambient) return { ...binding, data }
  }
  if (ambient) return { ...local, data: ambient }
  throw new Error('Reconnect to a gateway with the current HermRetro plugin.')
}
