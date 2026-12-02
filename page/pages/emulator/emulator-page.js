// The Emulator page's own Page: the bar above the shell's player and the notice under it. Its own file (not
// index.js) so a tab can import it.
import { jsx, useContext } from '#sdk'
import { StudioPlayerTarget } from '#app/player/query.js'
import { PlayerNotice } from '#app/player/stage.js'
import { EmulatorBar } from './emulator-bar.js'

export function Emulator({ shell }) {
  const { ctx, hardwareOn, player } = shell
  const { actionsReady } = useContext(StudioPlayerTarget)

  // Always the player: the user's game, or the demo cartridge when there is nothing of theirs to play.
  return [
    jsx(
      EmulatorBar,
      {
        capturesOpen: player.capturesOpen,
        backendReady: shell.backend === 'ok' && actionsReady,
        ctx,
        focused: player.focused,
        game: player.game,
        hardwareOn,
        onAsk: player.ask,
        onFull: player.fullScreen,
        onLater: player.later,
        onReload: player.reload,
        onToggleCaptures: player.toggleCaptures,
        player: player.query,
        rebuilt: player.rebuilt
      },
      'bar'
    ),
    jsx(PlayerNotice, { game: player.game, gameError: player.gameError, onRefresh: player.refresh, player: player.query, refreshing: player.query.isFetching }, 'notice')
  ]
}
