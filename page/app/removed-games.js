// What the Studio shows of a game a delete removed (games.removed, told by the Games page's job listener for the
// plugin's whole life): the library and each game's build status are read again whichever page is on screen, so
// Build, the Emulator and the Games page drop the game, its ROM or its chat actions at once. (The Chromatic writes'
// status is the Games page's to forget, for the plugin's whole life: pages/games/device/use-device-ops.js.)
import { useEffect, useQueryClient } from '#sdk'
import { on } from './events.js'
import { ID } from './ids.js'

/** Read the library again on removal. */
export function useRemovedGames() {
  const queryClient = useQueryClient()

  useEffect(
    () =>
      on('games.removed', () => {
        const queryKey = [ID, 'games']
        void queryClient.cancelQueries({ queryKey }).then(() => queryClient.invalidateQueries({ queryKey }))
        void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })
      }),
    [queryClient]
  )
}
