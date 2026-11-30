// A game's title screen (or cover) as a small Game Boy screen.
import { jsx } from '#sdk'

/** A game's title screen, or a plain stand-in until the player has saved one. */
export function Screen({ game, image, className = 'cs-screen' }) {
  return image?.thumb
    ? jsx('img', { alt: `${game.title} ${image.cover ? 'cover art' : 'title screen'}`, className, src: image.thumb })
    : jsx('span', { 'aria-hidden': true, className: `${className} ph`, children: game?.title ?? '' })
}
