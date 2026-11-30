// The connected providers and their models (`model.options`), read once for the model picker and the helpers' logos.
import { host, useQuery, useValue } from '#sdk'
import { chatRequest } from '#pages/build/chat/store.js'
import { ID } from '#app/ids.js'

/** For a conversation or the profile; `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true) {
  const gateway = useValue(host.state.gateway)

  return useQuery({
    queryKey: [ID, 'models', runtime ?? 'profile'],
    queryFn: () => chatRequest('model.options', runtime ? { session_id: runtime } : {}, 30_000),
    enabled: needed && gateway === 'open',
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1
  })
}
