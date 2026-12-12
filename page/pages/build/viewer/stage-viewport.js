import { Codicon, jsx, jsxs, useEffect, useRef } from '#sdk'
import { AGENT } from '#app/ids.js'
import { zoomIn, zoomOut } from './stage.js'

function ZoomControl({ scale, setZoom }) {
  return jsxs('div', {
    className: 'cs-v-float br cs-v-seg',
    children: [
      jsx('button', { 'aria-label': 'Zoom out', className: 'cs-v-b', onClick: () => setZoom(zoomOut(scale)), type: 'button', children: '−' }),
      jsx('button', { className: 'cs-v-b wide', onClick: () => setZoom('fit'), title: 'Fit', type: 'button', children: `${Math.round(scale * 10) / 10}×` }),
      jsx('button', { 'aria-label': 'Zoom in', className: 'cs-v-b', onClick: () => setZoom(zoomIn(scale)), type: 'button', children: '+' })
    ]
  })
}

export function StageViewport({ children, dark, frameTag, onStep, scale, setZoom, stageRef, working, zoomable }) {
  const pan = useRef(null)

  useEffect(() => {
    const element = stageRef.current

    if (!element || !zoomable) {
      return undefined
    }

    const onWheel = event => {
      event.preventDefault()
      setZoom(event.deltaY < 0 ? zoomIn(scale) : zoomOut(scale))
    }

    element.addEventListener('wheel', onWheel, { passive: false })

    return () => element.removeEventListener('wheel', onWheel)
  }, [zoomable, scale])

  return jsxs('div', {
    className: `cs-v-stage${dark ? ' dark' : ''}`,
    children: [
      jsx('div', {
        className: 'cs-v-scroll',
        onPointerDown: event => {
          const element = stageRef.current

          if (event.button !== 0 || !element || (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight)) {
            return
          }

          pan.current = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop }
          element.setPointerCapture?.(event.pointerId)
        },
        onPointerMove: event => {
          const element = stageRef.current

          if (pan.current && element) {
            element.scrollLeft = pan.current.left - (event.clientX - pan.current.x)
            element.scrollTop = pan.current.top - (event.clientY - pan.current.y)
          }
        },
        onPointerUp: () => {
          pan.current = null
        },
        ref: stageRef,
        children: jsx('div', { className: 'cs-v-stage-in', children })
      }),
      onStep
        ? [
            jsx('button', { 'aria-label': 'Previous piece', className: 'cs-v-arrow left', onClick: () => onStep(-1), type: 'button', children: jsx(Codicon, { name: 'chevron-left', size: 18 }) }, 'left'),
            jsx('button', { 'aria-label': 'Next piece', className: 'cs-v-arrow right', onClick: () => onStep(1), type: 'button', children: jsx(Codicon, { name: 'chevron-right', size: 18 }) }, 'right')
          ]
        : null,
      frameTag ? jsx('span', { className: 'cs-v-float tl cs-v-tag', children: frameTag }) : null,
      zoomable ? jsx(ZoomControl, { scale, setZoom }) : null,
      working
        ? jsxs('div', { className: 'cs-v-working', children: [jsx('span', { className: 'cs-b-spin' }), jsx('span', { children: `${AGENT} is working on it` })] })
        : null
    ]
  })
}
