// Which backend this visit of the Benchmark page talks to: the hermretro profile only (its prompts are the
// studio's, and the RPCs answer nowhere else). The page reads one gateway; every later request of that read goes
// to the same one or is not sent, so a draft read from one Hermes never travels to another when the Desktop app
// changes its connection or profile.
import { host } from '#sdk'
import { routingVisit, StudioProfileMissing, studioTarget } from '#app/routing.js'

/** `{ key, call }` for the studio profile serving the page now: `key` names its connection, `call(method, params)`
 *  asks it, and rejects once the app has moved to another or while the profile is not set up. */
export function benchmarkTarget() {
  const owner = routingVisit()
  const studio = studioTarget()
  const route = studio?.route ?? null

  return {
    key: JSON.stringify([route?.connectionId ?? owner.connectionId, Boolean(studio)]),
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
