import { jsx, useLayoutEffect, useState } from '#sdk'
import { FrameCanvas } from '#pages/build/assets/images.js'
import { watchSize } from '#shared/ui/watch-size.js'

export const ZOOM_STEPS = [1, 2, 3, 4, 6, 8, 12, 16]

export const zoomIn = scale => ZOOM_STEPS.find(step => step > scale) ?? 16

export const zoomOut = scale => [...ZOOM_STEPS].reverse().find(step => step < scale) ?? 1

export function useBoxSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const element = ref.current

    if (!element) {
      return undefined
    }

    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight })

    measure()

    return watchSize(measure, element)
  }, [])

  return size
}

export function fitScale(box, width, height, pad = 48) {
  if (!box.width || !box.height || !width || !height) {
    return 1
  }

  const fit = Math.min((box.width - pad) / width, (box.height - pad) / height)

  return fit >= 1 ? Math.min(16, Math.floor(fit)) : Math.max(0.1, fit)
}

export function ImageStage({ image, scale }) {
  const width = image.naturalWidth
  const height = image.naturalHeight

  return jsx('div', {
    className: 'cs-v-canvas',
    style: { height: `${height * scale}px`, width: `${width * scale}px` },
    children: jsx(FrameCanvas, { frame: { x: 0, y: 0, w: width, h: height }, image, scale })
  })
}
