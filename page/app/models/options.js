import { host, useMemo, useQuery, useQueryClient, useValue } from '#sdk'
import { callStudioOnly, fetchWhileCurrent } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { ambientConnection, ambientStudioRevision, routeRevisions, routingVisit, studioTarget } from '#app/routing.js'
import { selectedCatalog, selectedProviders } from './selection.js'
import { catalogRead } from './catalog.js'

const answering = () => studioTarget()?.route?.connectionId ?? ambientConnection()

/** `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true, more = {}) {
  const selection = useValue(selectedProviders)
  const gateway = useValue(host.state.gateway)
  useValue(routeRevisions)
  useValue(ambientStudioRevision)
  const target = studioTarget()
  const source = answering()
  const read = catalogRead(useQueryClient(), [ID, 'models', source, runtime ?? 'profile'], () => source, () => callStudioOnly('model.options', runtime ? { session_id: runtime } : {}, 30_000, { spawnPriority: 'foreground' }))

  const query = useQuery({
    ...read,
    queryFn: query => fetchWhileCurrent(query, () => answering() === source, read.queryFn),
    enabled: needed && gateway === 'open' && Boolean(target),
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1,
    ...more
  })
  const data = useMemo(() => runtime ? query.data : selectedCatalog(query.isError || query.isPending ? null : query.data, selection),
    [runtime, query.data, query.isError, query.isPending, selection])
  return !runtime && selection?.owner === routingVisit() ? { ...query, data } : query
}
