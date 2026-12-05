// The game as it rests in the conversation: its picture beside the newest build, Play at its corner.
// Play opens the real player in its place.
import { Codicon, jsx, jsxs } from '#sdk'
import { AssetImage } from '#pages/build/assets/images.js'
import { useVisibleGameImage } from '#app/game-image.js'
import { playableSha } from '#app/player/stage.js'
import { Screen } from '#shared/ui/screen.js'

/** Whether the copy the player loads was made by ``build`` (its time is in seconds, the build's in milliseconds):
 *  a compile that only made a ROM leaves the player on an earlier build's copy. */
export function playsBuild(game, build) {
  const madeAt = (game?.web ?? game?.rom)?.builtAt
  return Boolean(build?.startAt && madeAt && madeAt * 1000 >= build.startAt - 2000)
}

// A running frame can keep playing its ROM after the build becomes stale.
export function canPlayInBuild(game, mounted = false) {
  return Boolean((game?.webExport && playableSha(game)) || (mounted && game?.rom))
}

function PlayScreen({ game }) {
  const [ref, image] = useVisibleGameImage(game)

  return jsx('span', {
    className: 'cs-b-pc-img',
    ref,
    children: jsx(Screen, { className: 'cs-b-pc-img', game, image })
  })
}

export function PlayCard({ game, frame = null, state, onPlay }) {
  const ready = state === 'ready'
  const fallback = jsx(PlayScreen, { game })

  return jsxs('div', {
    className: `cs-b-pc ${state}`,
    children: [
      jsx('button', {
        'aria-label': ready ? `Play ${game?.title ?? 'the game'}` : undefined,
        className: 'cs-b-pc-screen',
        disabled: !ready,
        onClick: onPlay,
        tabIndex: -1,
        type: 'button',
        children: frame ? jsx(AssetImage, { asset: frame, className: 'cs-b-pc-img', fallback }) : fallback
      }),
      ready
        ? jsxs('button', { className: 'cs-b-pc-go', onClick: onPlay, type: 'button', children: [jsx(Codicon, { name: 'play', size: 13 }), 'Play'] })
        : jsx('span', { className: 'cs-b-pc-wait', children: 'The playable copy is not ready yet' })
    ]
  })
}
