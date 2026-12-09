import { useEffect, useQueryClient } from '#sdk'
import { on } from './events.js'
import { ID } from './ids.js'

export function useRemovedGames({ emulator, inline, refetchBuild, refetchShelf, isCurrentGateway }) {
  const queryClient = useQueryClient()

  useEffect(() => on('games.removed', removed => {
    const shelf = { queryKey: [ID, 'games'] }
    // Invalidation joins a first fetch. Cancel an unfinished catalog synchronously before refreshing both reads.
    const firstCatalog = query => query.queryKey.at(-1) === 'catalog' && query.state.data === undefined
    void queryClient.cancelQueries({ ...shelf, predicate: firstCatalog })
    void queryClient.invalidateQueries(shelf)
    void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })

    // A status timeout disables the usual automatic reads. Verify an event against the
    // retained game's backend before changing a frame or the remembered pick.
    if (!removed?.id || !isCurrentGateway()) {
      return
    }

    if (removed.id === inline) {
      void refetchShelf?.()
    } else if (removed.id === emulator) {
      void refetchBuild?.()
    }
  }), [queryClient, emulator, inline, refetchBuild, refetchShelf, isCurrentGateway])
}
