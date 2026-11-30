// The helper panel's width: dragged from its left edge (or set with the arrow keys there), kept in the page's
// storage for every helper and game, and back to the default on a double-click. The panel stays at least MIN wide
// and leaves the chat at least CHAT.
import { jsx, useCallback, useLayoutEffect, useRef, useState } from '#sdk'

const KEY = 'buildHelperWidth'
export const MIN = 320
export const CHAT = 420
const STEP = 16

const saved = value => (Number.isInteger(value) && value >= MIN ? value : null)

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

/** Where the panel is and may go, for the edge's screen-reader values: its rendered width (a narrower window may
 *  clamp the saved one) and the widest it may be. Read again whenever the panel or the page changes size. */
function useBounds(edge) {
  const [bounds, setBounds] = useState({ now: null, max: null })

  useLayoutEffect(() => {
    const node = edge.current
    const panel = node?.parentElement
    const page = node?.closest('.cs-b')

    if (!panel || !page) {
      return undefined
    }

    const read = () => {
      const now = Math.round(panel.getBoundingClientRect().width)
      const max = Math.max(MIN, page.clientWidth - CHAT)

      setBounds(current => (current.now === now && current.max === max ? current : { now, max }))
    }

    read()

    if (typeof ResizeObserver !== 'function') {
      return undefined
    }

    const observer = new ResizeObserver(read)

    observer.observe(panel)
    observer.observe(page)

    return () => observer.disconnect()
  }, [])

  return bounds
}

/** The grab handle on the panel's left edge. `width` is the saved one (null: the default); `onWidth(width or null
 *  for the default, keep)`. A press or drag that leaves the rendered width as it was keeps the saved one (a window
 *  narrower than when it was saved shows it clamped). */
export function PanelEdge({ width, onWidth }) {
  const edge = useRef(null)
  const drag = useRef(null)
  const [dragging, setDragging] = useState(false)
  const bounds = useBounds(edge)
  const end = () => {
    const start = drag.current

    // A press that never moved changed nothing; one that came back to where it started keeps the saved width.
    if (start?.last && start.last !== start.width) {
      onWidth(start.last, true)
    } else if (start?.last) {
      onWidth(start.saved, false)
    }

    drag.current = null
    setDragging(false)
  }
  const measure = node => {
    const page = node.closest('.cs-b')

    return { room: page?.clientWidth ?? window.innerWidth, width: Math.round(node.parentElement.getBoundingClientRect().width) }
  }

  return jsx('div', {
    'aria-label': 'Resize',
    'aria-orientation': 'vertical',
    'aria-valuemax': bounds.max ?? undefined,
    'aria-valuemin': MIN,
    'aria-valuenow': bounds.now ?? undefined,
    className: 'cs-b-hp-edge',
    'data-dragging': dragging ? 'true' : undefined,
    ref: edge,
    role: 'separator',
    tabIndex: 0,
    onDoubleClick: () => onWidth(null),
    onKeyDown: event => {
      const by = event.key === 'ArrowLeft' ? STEP : event.key === 'ArrowRight' ? -STEP : 0

      // A drag in progress has the width to itself.
      if (by && !drag.current) {
        event.preventDefault()
        const { room, width: now } = measure(event.currentTarget)
        const next = fitWidth(now + by, room)

        if (next !== now) {
          onWidth(next)
        }
      }
    },
    onPointerDown: event => {
      if (event.button !== 0) {
        return
      }

      event.preventDefault()
      event.currentTarget.setPointerCapture?.(event.pointerId)
      drag.current = { x: event.clientX, ...measure(event.currentTarget), saved: width, last: null }
      setDragging(true)
    },
    onPointerMove: event => {
      const start = drag.current

      if (start) {
        start.last = fitWidth(start.width + start.x - event.clientX, start.room)
        onWidth(start.last === start.width ? start.saved : start.last, false)
      }
    },
    onPointerUp: end,
    onPointerCancel: end
  })
}
