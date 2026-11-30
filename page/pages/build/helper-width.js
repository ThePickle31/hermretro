// The helper panel's width: dragged from its left edge (or set with the arrow keys there), kept in the page's
// storage for every helper and game, and back to the default on a double-click. The panel stays at least MIN wide
// and leaves the chat at least CHAT.
import { jsx, useCallback, useRef, useState } from '#sdk'

const KEY = 'buildHelperWidth'
export const MIN = 320
export const CHAT = 420
const STEP = 16

const saved = value => (Number.isInteger(value) && value >= MIN && value <= 4000 ? value : null)

/** The width `wanted` may take in a page `room` wide. */
export const fitWidth = (wanted, room) => Math.round(Math.max(MIN, Math.min(wanted, room - CHAT)))

/** [width (null: the default), set(width or null, keep)]: `keep: false` while a drag moves, kept when it ends. */
export function useHelperWidth(ctx) {
  const [width, setWidth] = useState(() => {
    try {
      return saved(ctx?.storage?.get?.(KEY, null))
    } catch {
      return null
    }
  })

  const set = useCallback((next, keep = true) => {
    const value = saved(next)

    setWidth(value)

    if (!keep) {
      return
    }

    try {
      ctx?.storage?.set?.(KEY, value)
    } catch {
      // this visit only
    }
  }, [])

  return [width, set]
}

/** The Build page's style for a panel of `width` (none for the default). */
export const widthStyle = width => (width ? { '--cs-hp-w': `${width}px` } : undefined)

/** The grab handle on the panel's left edge. `onWidth(width or null for the default, keep)`. */
export function PanelEdge({ onWidth }) {
  const drag = useRef(null)
  const [dragging, setDragging] = useState(false)
  // A drag that moved keeps where it stopped.
  const end = () => {
    if (drag.current?.last) {
      onWidth(drag.current.last, true)
    }

    drag.current = null
    setDragging(false)
  }
  const measure = node => {
    const page = node.closest('.cs-b')

    return { room: page?.clientWidth ?? window.innerWidth, width: node.parentElement.getBoundingClientRect().width }
  }

  return jsx('div', {
    'aria-label': 'Resize',
    'aria-orientation': 'vertical',
    className: 'cs-b-hp-edge',
    'data-dragging': dragging ? 'true' : undefined,
    role: 'separator',
    tabIndex: 0,
    onDoubleClick: () => onWidth(null),
    onKeyDown: event => {
      const by = event.key === 'ArrowLeft' ? STEP : event.key === 'ArrowRight' ? -STEP : 0

      if (by) {
        event.preventDefault()
        const { room, width } = measure(event.currentTarget)

        onWidth(fitWidth(width + by, room))
      }
    },
    onPointerDown: event => {
      if (event.button !== 0) {
        return
      }

      event.preventDefault()
      event.currentTarget.setPointerCapture?.(event.pointerId)
      drag.current = { x: event.clientX, ...measure(event.currentTarget), last: null }
      setDragging(true)
    },
    onPointerMove: event => {
      const start = drag.current

      if (start) {
        start.last = fitWidth(start.width + start.x - event.clientX, start.room)
        onWidth(start.last, false)
      }
    },
    onPointerUp: end,
    onPointerCancel: end
  })
}
