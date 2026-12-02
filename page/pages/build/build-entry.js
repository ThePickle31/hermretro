// Build's own Page: the Build page, or what it needs first when there is no hermretro profile. Its own file (not
// index.js) so a tab can import it.
import { jsx, useMemo } from '#sdk'
import { chatless } from '#app/chat-insert.js'
import { studioTarget } from '#app/routing.js'
import { BuildPage } from './build-page.js'
import { StudioNeeded } from './studio-needed.js'

function blockRetainedControls(event) {
  event.preventDefault()
  event.stopPropagation()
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
    loaded: Boolean(shell.games.data) && !shell.games.isError && !shell.retainingBuild,
    libraryError: shell.libraryError,
    localPending: shell.buildPending,
    changePending: shell.changeBuildPending,
    onLibraryChanged: shell.gamesChanged,
    onSelect: shell.selectBuild,
    pendingGames: shell.games.data?.pending ?? [],
    playerVisit: shell.buildPlayer,
    selection: shell.buildSelection,
    unavailable: shell.games.data?.unavailable,
    updating: shell.pluginUpdate?.phase === 'updating'
  }, 'build')

  // The inline iframe stays interactive. Controls in the surrounding document wait for Studio.
  const block = shell.retainingBuild ? blockRetainedControls : undefined
  return jsx('fieldset', {
    disabled: shell.retainingBuild,
    onClickCapture: block,
    onKeyDownCapture: block,
    onSubmitCapture: block,
    style: { display: 'contents' },
    children: build
  })
}
