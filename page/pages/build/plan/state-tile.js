import { jsx, jsxs } from '#sdk'
import { SpriteFrameCanvas } from '#pages/build/viewer/sprite-canvas.js'
import { stateAnimation, stateDirections } from '#pages/build/viewer/pieces.js'

export function StateTile({ state, sprite, image, colors, tick, onOpen }) {
  const animation = stateAnimation(state, stateDirections(state)[0])
  const frames = animation?.frames ?? []
  const scale = Math.max(1, Math.floor(56 / Math.max(sprite.canvasWidth ?? 16, sprite.canvasHeight ?? 16)))

  return jsxs('button', {
    className: 'cs-b-pm-tile pose',
    onClick: event => onOpen(event.currentTarget),
    type: 'button',
    children: [
      jsx('span', {
        className: 'cs-b-pm-pic',
        children: image && frames.length
          ? jsx(SpriteFrameCanvas, { colors, flip: animation.flip, image, scale, sprite, tiles: frames[tick % frames.length] })
          : null
      }),
      jsx('span', { className: 'cs-b-pm-name', children: state.name || sprite.name })
    ]
  })
}
