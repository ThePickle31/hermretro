import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { AssetHold, useAsset } from '#pages/build/assets/cache.js'
import { SheetFrame } from '#pages/build/assets/images.js'
import { baseName } from '#app/paths.js'
import { stateAnimation } from './pieces.js'
import { SpriteFrameCanvas } from './sprite-canvas.js'

export function useInList() {
  const ref = useRef(null)
  const [near, setNear] = useState(typeof IntersectionObserver !== 'function')

  useEffect(() => {
    const node = ref.current

    if (!node || typeof IntersectionObserver !== 'function') {
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { root: node.parentElement, rootMargin: '120px' })

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return [ref, near]
}

function PieceName({ piece }) {
  const { asset: loaded } = useAsset(piece.path, piece.version)

  return jsx('span', { className: 'cs-v-row-name', children: piece.name ?? loaded?.name ?? baseName(piece.path) })
}

export function PieceThumb({ piece }) {
  const { state, asset: loaded } = useAsset(piece.path, piece.version)

  return jsx('span', { 'aria-hidden': true, className: `cs-v-th${piece.kind === 'background' ? ' wide' : ''}`, children: state === 'ok' ? jsx(SheetFrame, { loaded }) : null })
}

function PieceRow({ piece, on, noted, sprite, onPick }) {
  const [ref, near] = useInList()

  useEffect(() => {
    if (on) {
      ref.current?.scrollIntoView?.({ block: 'nearest' })
    }
  }, [on])

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-row${on ? ' on' : ''}`,
    onClick: () => onPick(piece),
    ref,
    type: 'button',
    children: [
      piece.kind === 'sprite' ? jsx(Codicon, { name: sprite ? 'chevron-down' : 'chevron-right', size: 12 }) : null,
      jsx(AssetHold.Provider, { value: !near && !on, children: [jsx(PieceThumb, { piece }, 'thumb'), jsx(PieceName, { piece }, 'name')] }),
      noted ? jsx('em', { 'aria-label': 'Noted' }) : sprite?.states.length > 1 ? jsx('i', { children: sprite.states.length }) : null
    ]
  })
}

function StateRow({ sprite, state, position }) {
  const animation = stateAnimation(state, sprite.direction)
  const { canvasWidth, canvasHeight } = sprite.info
  const on = position === sprite.stateIndex

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-row sub${on ? ' on' : ''}`,
    onClick: () => sprite.onState(position),
    type: 'button',
    children: [
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-v-th small',
        children: sprite.image && animation
          ? jsx(SpriteFrameCanvas, { colors: sprite.colors, flip: animation.flip, image: sprite.image, scale: Math.max(1, Math.floor(24 / Math.max(canvasWidth, canvasHeight))), sprite: sprite.info, tiles: animation.frames[0] })
          : null
      }),
      jsx('span', { className: 'cs-v-row-name', children: state.name || sprite.info.name })
    ]
  })
}

export function PieceList({ sections, selected, notes, sprite, onPick }) {
  return jsx('nav', {
    'aria-label': 'Pieces',
    className: 'cs-v-list',
    children: sections.map(([name, pieces]) => [
      jsx('small', { children: name }, `h:${name}`),
      ...pieces.flatMap(piece => {
        const on = piece === selected
        const expanded = on && sprite?.states.length > 1

        return [
          jsx(PieceRow, { noted: Boolean(notes?.[piece.path]), on: on && !expanded, onPick, piece, sprite: on ? sprite : null }, piece.key),
          ...(expanded ? sprite.states.map((state, position) => jsx(StateRow, { position, sprite, state }, `${piece.key}:${position}`)) : [])
        ]
      })
    ])
  })
}
