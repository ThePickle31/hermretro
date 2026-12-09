import { Codicon, jsx, jsxs, useRef } from '#sdk'
import { useVisibleGameImage } from '#app/game-image.js'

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
