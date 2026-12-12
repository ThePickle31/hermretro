import { host, useQuery, useQueryClient, useValue } from '#sdk'
import { chatRequest } from '#pages/build/chat/store.js'
import { fetchWhileCurrent } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { ambientConnection, routeRevisions, studioTarget } from '#app/routing.js'
import { catalogRead } from './model-catalog.js'

const answering = () => studioTarget()?.route?.connectionId ?? ambientConnection()

/** `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true, more = {}) {
  const gateway = useValue(host.state.gateway)
  useValue(routeRevisions)
  const target = studioTarget()
  const source = answering()
  const read = catalogRead(useQueryClient(), [ID, 'models', source, runtime ?? 'profile'], () => source, () => chatRequest('model.options', runtime ? { session_id: runtime } : {}, 30_000))

  return useQuery({
    ...read,
    queryFn: query => fetchWhileCurrent(query, () => answering() === source, read.queryFn),
    enabled: needed && gateway === 'open' && Boolean(target),
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1,
    ...more
  })
}
