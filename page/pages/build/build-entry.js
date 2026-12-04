// Build's own Page: the Build page, or what it needs first when there is no hermretro profile. Its own file (not
// index.js) so a tab can import it.
import { jsx, useMemo } from '#sdk'
import { chatless } from '#app/chat-insert.js'
import { studioTarget } from '#app/routing.js'
import { forwardsGameKey } from '#shared/player/bridge.js'
import { BuildPage } from './build-page.js'
import { StudioNeeded } from './studio-needed.js'

function blockRetainedControls(event) {
  if (event.target.closest?.('.cs-ip [data-player-local]')) return

  event.preventDefault()
  event.stopPropagation()
}

function blockRetainedKeys(event) {
  if (event.key === 'Tab' || event.key === 'Escape' || event.target.closest?.('.cs-ip-stage')) return

  if (event.target.closest?.('.cs-ip') && forwardsGameKey(event)) return

  blockRetainedControls(event)
}

export function Build({ shell }) {
  // A game without its source has no chat, so no place on Build: a selection or a go('build', id) of it, or one
  // remembered, falls back to New game as for a game that is gone.
  const games = useMemo(() => shell.gameList.filter(game => !chatless(game)), [shell.gameList])

  // Build chats run only in the hermretro profile: without it there is nothing to fall back to.
  if (!shell.retainingBuild && !studioTarget()) {
    return jsx(StudioNeeded, { status: shell.status }, 'studio-needed')
  }
  const build = jsx(BuildPage, {
    ctx: shell.ctx,
    games,
    // The Games page's list shows at once, but only Build's own read can say a game is gone.
    loaded: Boolean(shell.games.data) && !shell.games.isPlaceholderData && !shell.games.isError && !shell.retainingBuild,
    libraryError: shell.libraryError,
    localPending: shell.buildPending,
    changePending: shell.changeBuildPending,
    onLibraryChanged: shell.gamesChanged,
    onSelect: shell.selectBuild,
    pendingGames: shell.games.data?.pending ?? [],
    playerVisit: shell.buildPlayer,
    backendReady: !shell.retainingBuild,
    selection: shell.buildSelection,
    unavailable: shell.games.data?.unavailable,
    updating: shell.pluginUpdate?.phase === 'updating'
  }, 'build')

  // The retained game and its local controls stay interactive while Studio is unavailable.
  const block = shell.retainingBuild ? blockRetainedControls : undefined
  return jsx('div', {
    onClickCapture: block,
    onKeyDownCapture: shell.retainingBuild ? blockRetainedKeys : undefined,
    onSubmitCapture: block,
    style: { display: 'contents' },
    children: build
  })
}
