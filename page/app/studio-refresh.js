import { doctorQueryOptions, DOCTOR_QUERY, statusMatchesSelection, STATUS_QUERY } from './backend.js'
import { ID } from './ids.js'
import { recoverPlayerOpens } from './player/query.js'
import { currentRouting, forgetRoute, routeStillPresent, routingVisit } from './routing.js'

const backendQuery = query => [STATUS_QUERY[1], DOCTOR_QUERY[1]].includes(query.queryKey[1])

export async function refreshStudio(queryClient, status, isCurrentGateway) {
  if (!isCurrentGateway()) return
  const owner = routingVisit()
  const discovery = forgetRoute({ rescan: true })
  const current = () => currentRouting() === discovery
  await queryClient.invalidateQueries({ queryKey: [ID], predicate: backendQuery, refetchType: 'none' })
  if (!current()) return
  const refreshed = await status.refetch?.()
  if (!current()) return
  if (refreshed?.isSuccess && refreshed.data?.ok && refreshed.data.doctorTarget) {
    const { doctorTarget, routeRevision } = refreshed.data
    const routeCurrent = () => current() && routeStillPresent(owner, doctorTarget.route, routeRevision)
      && statusMatchesSelection(owner, doctorTarget)
    void queryClient.prefetchQuery(doctorQueryOptions(refreshed.data))
    recoverPlayerOpens(queryClient, doctorTarget, routeCurrent)
  }
  void queryClient.invalidateQueries({ queryKey: [ID], predicate: query => !backendQuery(query) && query.queryKey[1] !== 'player' })
}
