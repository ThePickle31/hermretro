import { doctorQueryOptions, DOCTOR_QUERY, STATUS_QUERY } from './backend.js'
import { ID } from './ids.js'
import { recoverPlayerOpens } from './player/query.js'
import { currentRouting, forgetRoute } from './routing.js'

const backendQuery = query => [STATUS_QUERY[1], DOCTOR_QUERY[1]].includes(query.queryKey[1])

export async function refreshStudio(queryClient, status, isCurrentGateway) {
  if (!isCurrentGateway()) return
  const discovery = forgetRoute({ rescan: true })
  const current = () => currentRouting() === discovery
  await queryClient.invalidateQueries({ queryKey: [ID], predicate: backendQuery, refetchType: 'none' })
  if (!current()) return
  const refreshed = await status.refetch?.()
  if (!current()) return
  if (refreshed?.isSuccess && refreshed.data?.ok && refreshed.data.doctorTarget) {
    void queryClient.prefetchQuery(doctorQueryOptions(refreshed.data))
    recoverPlayerOpens(queryClient, refreshed.data.doctorTarget, current)
  }
  void queryClient.invalidateQueries({ queryKey: [ID], predicate: query => !backendQuery(query) && query.queryKey[1] !== 'player' })
}
