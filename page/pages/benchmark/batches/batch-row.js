import { jsx, jsxs } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { BatchState } from './batch-state.js'
import { batchDate, batchTitle } from '#pages/benchmark/numbers.js'
import { StripCart } from './strip-cart.js'

export function BatchRow({ target, store, batch, ticked, onTick, onOpen }) {
  const [ref, onScreen] = useOnScreen()
  const title = batchTitle(batch)
  const date = batchDate(batch)

  return jsxs('li', {
    className: onTick ? 'cs-bm-listed picking' : 'cs-bm-listed',
    ref,
    children: [
      onTick
        ? jsx('input', { 'aria-label': `Choose ${title}, ${date}`, checked: ticked, disabled: batch.state === 'running', onChange: onTick, type: 'checkbox' })
        : null,
      jsxs('button', { className: 'cs-bm-open', onClick: onOpen, type: 'button', children: [jsx('b', { children: title }), jsx('span', { children: date })] }),
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.map(run => jsx(StripCart, { batch: batch.id, onScreen, run, store, target }, run.folder))
      }),
      jsx(BatchState, { batch })
    ]
  })
}
