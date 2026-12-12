import { jsx, jsxs, useLayoutEffect, useRef } from '#sdk'
import { AssetHold, useAsset } from '#pages/build/assets/cache.js'
import { useImage } from '#pages/build/assets/images.js'
import { drawSpriteFrame, paintSheet } from '#pages/build/assets/sprite.js'
import { PieceThumb, useInList } from './piece-list.js'

export const SCREEN = { width: 160, height: 144 }

export function OnBackground({ background, sprite, image, colors, animation, tiles, scale }) {
  const ref = useRef(null)
  const { asset: loaded } = useAsset(background.path, background.version)
  const backdrop = useImage(loaded?.dataUrl, loaded)
  const { canvasWidth: width, canvasHeight: height } = sprite

  useLayoutEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext?.('2d')

    if (!context) {
      return
    }

    canvas.width = SCREEN.width * scale
    canvas.height = SCREEN.height * scale
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, canvas.width, canvas.height)

    if (backdrop) {
      context.drawImage(backdrop, 0, 0, SCREEN.width, SCREEN.height, 0, 0, SCREEN.width * scale, SCREEN.height * scale)
    }

    if (image && tiles) {
      const left = Math.floor((SCREEN.width - width) / 2)
      const top = Math.floor((SCREEN.height - height) / 2)

      drawSpriteFrame(context, paintSheet(image, colors), tiles, { flip: animation?.flip, height, left: left * scale, scale, top: top * scale, width })
    }
  }, [backdrop, image, tiles, animation, scale, colors?.join(','), width, height])

  return jsx('div', { className: 'cs-v-screen', children: jsx('canvas', { className: 'cs-v-px', ref }) })
}

function BackgroundChoice({ background, on, onPick }) {
  const [ref, near] = useInList()

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-bg${on ? ' on' : ''}`,
    onClick: () => onPick(background),
    ref,
    type: 'button',
    children: [jsx(AssetHold.Provider, { value: !near && !on, children: jsx(PieceThumb, { piece: background }) }), jsx('span', { children: background.name })]
  })
}

export function BackgroundStrip({ backgrounds, picked, onPick }) {
  return jsxs('div', {
    className: 'cs-v-bgs',
    children: [
      jsx('span', { className: 'cs-v-crumb', children: 'Background' }),
      ...backgrounds.map(background => jsx(BackgroundChoice, { background, on: background === picked, onPick }, background.key))
    ]
  })
}
