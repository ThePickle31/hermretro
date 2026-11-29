// What the Studio shows of a game a delete removed (games.removed, told by the Games page's job listener for the
// plugin's whole life): the library and each game's build status are read again whichever page is on screen, so
// Build, the Emulator and the Games page drop the game, its ROM or its chat actions at once. The Chromatic writes'
// status goes back to unread, followed or not: a game installed again into the deleted one's folder (its library id
// again) never shows the deleted copy's install.
import { useEffect, useQueryClient } from '#sdk'
import { on } from './events.js'
import { ID } from './ids.js'

/** Read the library again on every games.removed, while the Studio is mounted. */
export function useRemovedGames() {
  const queryClient = useQueryClient()

  useEffect(
    () =>
      on('games.removed', () => {
        void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
        void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })
        void queryClient.resetQueries({ queryKey: [ID, 'deviceInstall'] })
      }),
    [queryClient]
  )
}
