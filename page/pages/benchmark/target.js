// Every later request of a read goes to the same gateway or is not sent, so a draft read from one Hermes never travels
// to another when the Desktop app changes its connection or profile.
import { host } from '#sdk'
import { routingVisit, StudioProfileMissing, studioTarget } from '#app/routing.js'

export function benchmarkTarget() {
  const owner = routingVisit()
  const studio = studioTarget()
  const route = studio?.route ?? null
  const connection = route?.connectionId ?? owner.connectionId

  return {
    // Whether the Desktop app is on the studio profile itself: only then are its settings this backend's.
    here: Boolean(studio) && !route,
    connection,
    key: JSON.stringify([connection, Boolean(studio)]),
    call: async (method, params = {}) => {
      if (!studio) {
        throw new StudioProfileMissing()
      }

      if (routingVisit() !== owner) {
        throw new Error('The connection changed.')
      }

      return route ? host.requestProfile(route, method, params) : host.request(method, params)
    }
  }
}
