// What the Studio shows of a game a delete removed (games.removed, told by the Games page's job listener for the
// plugin's whole life): the library and each game's build status are read again whichever page is on screen, so
// Build, the Emulator and the Games page drop the game, its ROM or its chat actions at once. (The Chromatic writes'
// status is the Games page's to forget, for the plugin's whole life: pages/games/device/use-device-ops.js.)
import { useEffect, useQueryClient } from '#sdk'
import { on } from './events.js'
import { ID } from './ids.js'
import { buildStatusUnsupported } from './player/build-status.js'
import { routing } from './routing.js'

/** Read the library again on every games.removed, while the Studio is mounted. */
export function useRemovedGames({ emulator, inline, refetchBuild, refetchShelf, isCurrentGateway, gamesProfile, routedConnection }) {
  const queryClient = useQueryClient()

  useEffect(() => {
    const current = () => isCurrentGateway() && routing.profile === gamesProfile
      && (routing.route?.connectionId ?? null) === routedConnection

    const refetchEmulator = async () => {
      const result = await refetchBuild?.()
      const data = result?.data
      const legacy = buildStatusUnsupported(result?.error) || (data?.code === 'NO_GAME' && !data.summary)

      if (legacy && current()) {
        void refetchShelf?.()
      }
    }

    return on('games.removed', removed => {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })

      // A status timeout disables the usual automatic reads. Verify an event against the
      // retained game's backend before changing a frame or the remembered pick.
      if (!removed?.id || !current()) {
        return
      }

      if (removed.id === inline) {
        void refetchShelf?.()
      } else if (removed.id === emulator) {
        void refetchEmulator()
      }
    })
  }, [queryClient, emulator, inline, refetchBuild, refetchShelf, isCurrentGateway, gamesProfile, routedConnection])
}
