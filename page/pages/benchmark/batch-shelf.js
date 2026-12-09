import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { BatchState, batchState } from './batch-state.js'
import { batchDate, batchTitle } from './numbers.js'
import { StripCart } from './strip-cart.js'

const STACK_MOST_CARTS = 5
const STACK_SLOT = 212
const SHELF_GAP = 40
const SHELF_MOST_STACKS = 6

export const stacksThatFit = width => Math.max(0, Math.min(SHELF_MOST_STACKS, Math.floor((width + SHELF_GAP) / STACK_SLOT) - 1))

function BatchStack({ target, store, batch, onOpen }) {
  const [ref, onScreen] = useOnScreen()
  const title = batchTitle(batch)

  return jsxs('div', {
    className: 'cs-bm-stack',
    ref,
    children: [
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.slice(0, STACK_MOST_CARTS).map(run => jsx(StripCart, { batch: batch.id, onScreen, run, store, target }, run.folder))
      }),
      jsxs('button', {
        'aria-label': `${title}, ${batchDate(batch)}, ${batchState(batch).told}`,
        className: 'cs-bm-open',
        onClick: onOpen,
        title,
        type: 'button',
        children: [jsx('b', { children: title }), jsx(BatchState, { batch })]
      })
    ]
  })
}

export function BatchShelf({ target, store, batches, onOpen, onAll }) {
  const box = useRef(null)
  const [width, setWidth] = useState(5 * STACK_SLOT)

  useEffect(() => {
    const area = box.current?.parentElement

    if (!area || typeof ResizeObserver !== 'function') {
      return undefined
    }

    const measure = () => setWidth(area.clientWidth)
    const watch = new ResizeObserver(measure)

    watch.observe(area)
    measure()

    return () => watch.disconnect()
  }, [])

  return jsxs('nav', {
    'aria-label': 'Earlier',
    className: 'cs-bm-shelf',
    'data-at-flat': '',
    ref: box,
    children: [
      ...batches.slice(0, stacksThatFit(width)).map(batch => jsx(BatchStack, { batch, onOpen: () => onOpen(batch.id), store, target }, batch.id)),
      jsxs('button', {
        'aria-label': `All batches (${batches.length})`,
        className: 'cs-bm-all-open',
        onClick: onAll,
        type: 'button',
        children: [jsx('span', { 'aria-hidden': true, className: 'cs-bm-all-tile', children: batches.length }), jsx('b', { children: 'All batches' })]
      }, 'all')
    ]
  })
}
