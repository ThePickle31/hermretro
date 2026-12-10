import { host, useQuery, useQueryClient, useValue } from '#sdk'
import { chatRequest } from '#pages/build/chat/store.js'
import { ID } from '#app/ids.js'
import { ambientConnection, studioTarget } from '#app/routing.js'
import { catalogRead } from './model-catalog.js'

const answering = () => studioTarget()?.route?.connectionId ?? ambientConnection()

/** `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true, more = {}) {
  const gateway = useValue(host.state.gateway)

  return useQuery({
    ...catalogRead(useQueryClient(), [ID, 'models', answering(), runtime ?? 'profile'], answering, () => chatRequest('model.options', runtime ? { session_id: runtime } : {}, 30_000)),
    enabled: needed && gateway === 'open',
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1,
    ...more
  })
}
