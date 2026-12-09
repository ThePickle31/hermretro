// The HermRetro cartridge with a game's cover (or title screen) in its label: one button, used by the Games shelf
// and by Build's New Game shelf so the art and the label's fit stay one thing.
import { Codicon, jsx, jsxs, useRef } from '#sdk'
import { useVisibleGameImage } from '#app/game-image.js'

/** A cartridge button. `game` may be null (a game still being set up): the label then shows `title` and `note`.
 *  While its picture is `pending` the note waits, and the picture fades in when it comes.
 *  `play` adds the round play mark shown on hover; `label` is the button's accessible name. */
export function Cartridge({ game, ...props }) {
  const [ref, image, pending] = useVisibleGameImage(game)
  return jsx(CartridgeButton, { ...props, image, imageRef: ref, pending })
}

export function CartridgeButton({ image, imageRef, pending = false, title, note = null, label, disabled = false, play = false, onClick, className = '' }) {
  const thumb = image?.thumb
  const cover = image?.cover
  const waited = useRef(false)
  waited.current ||= pending

  return jsxs('button', {
    'aria-label': label ?? title,
    className: className ? `cs-cart ${className}` : 'cs-cart',
    disabled,
    onClick,
    ref: imageRef,
    type: 'button',
    children: [
      jsx(
        'span',
        {
          className: 'slot',
          children: thumb
            ? jsx('img', { alt: cover ? `${title} cover art` : `${title} title screen`, className: waited.current ? 'late' : undefined, draggable: false, src: thumb })
            : jsxs('span', { className: 'ph', children: [title, note && !pending ? jsx('small', { children: note }, 'note') : null] })
        },
        'slot'
      ),
      thumb && !cover ? jsxs('span', { className: 'nocover', children: [jsx(Codicon, { name: 'sparkle', size: 9 }), 'No cover'] }, 'nocover') : null,
      play ? jsx('span', { className: 'hov', children: jsx('span', { children: jsx(Codicon, { name: 'play', size: 22 }) }) }, 'hov') : null
    ]
  })
}
