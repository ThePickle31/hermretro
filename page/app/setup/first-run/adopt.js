// A studio gateway registered before the restore still serves the old folder after adoption: reload its plugin.
import { RPC_FIRST_RUN } from '#app/rpc.js'
import { studioReloadTarget } from '#app/update/flow.js'
import { reloadPlugin } from './legacy-gateway.js'
import { requestAt } from './route.js'

export async function adopt(binding, data) {
  await requestAt(binding, RPC_FIRST_RUN, { action: 'adopt', session: data.session, snapshot: data.snapshot, adoptable: data.adoptable })
  const studio = await studioReloadTarget()
  if (!studio) return
  const served = await requestAt({ ...binding, route: studio.route }, RPC_FIRST_RUN).catch(() => null)
  if (served && !served.studio_route) await reloadPlugin(binding, studio)
}
