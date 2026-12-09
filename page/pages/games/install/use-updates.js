// The backend checks only the games that are due (never one more often than every 15 minutes) and downloads nothing.
import { useEffect, useQuery, useQueryClient } from '#sdk'
import { callStudioOnly } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { RPC_GAME_UPDATES } from '#app/rpc.js'

const HOUR_MS = 3_600_000

export function useUpdateCheck(viaProfile) {
  const queryClient = useQueryClient()
  const check = useQuery({
    queryKey: [ID, 'gameUpdates', viaProfile],
    queryFn: () => callStudioOnly(RPC_GAME_UPDATES, {}),
    refetchOnMount: 'always',
    refetchInterval: HOUR_MS,
    refetchOnWindowFocus: false,
    retry: false
  })

  useEffect(() => {
    if (check.data) {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
    }
  }, [check.data])
}

export function updateLabel(update) {
  const { version, remoteVersion } = update ?? {}

  return version && remoteVersion && version !== remoteVersion ? `Update available: ${version} → ${remoteVersion}` : 'Update available'
}
