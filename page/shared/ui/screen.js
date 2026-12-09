import { jsx } from '#sdk'

export function Screen({ game, image, className = 'cs-screen' }) {
  return image?.thumb
    ? jsx('img', { alt: `${game.title} ${image.cover ? 'cover art' : 'title screen'}`, className, src: image.thumb })
    : jsx('span', { 'aria-hidden': true, className: `${className} ph`, children: game?.title ?? '' })
}
