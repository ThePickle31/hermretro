// The batches run before, newest first, under the setup: each opens its results, and those ticked are compared.
import { Button, jsx, jsxs, useState } from '#sdk'
import { batchDate, batchTitle } from './numbers.js'

// As many as the backend reads side by side (backend/benchmark/report.py).
const MOST = 8

/** `batches` are a `benchmark_runs` answer's; `onOpen(id)` opens one; `onCompare(ids)` opens the ones ticked. */
export function History({ batches, onOpen, onCompare }) {
  const [ticked, setTicked] = useState([])
  const chosen = ticked.filter(id => batches.some(batch => batch.id === id && batch.state !== 'running'))
  const tick = id => setTicked(chosen.includes(id) ? chosen.filter(other => other !== id) : [...chosen, id])

  return batches.length
    ? jsxs('section', {
        className: 'cs-bm-history',
        children: [
          jsxs('div', {
            className: 'cs-bm-head',
            children: [
              jsx('h3', { className: 'cs-bm-label', children: 'Earlier' }),
              jsx('span', { className: 'cs-bm-grow' }),
              jsx(Button, { disabled: chosen.length < 2, onClick: () => onCompare(chosen), size: 'sm', variant: 'outline', children: chosen.length > 1 ? `Compare ${chosen.length}` : 'Compare' })
            ]
          }),
          jsx('ol', {
            children: batches.map(batch =>
              jsxs('li', {
                children: [
                  jsx('input', {
                    'aria-label': `Compare ${batchTitle(batch)}, ${batchDate(batch)}`,
                    checked: chosen.includes(batch.id),
                    disabled: batch.state === 'running' || (!chosen.includes(batch.id) && chosen.length >= MOST),
                    onChange: () => tick(batch.id),
                    type: 'checkbox'
                  }),
                  jsxs('button', {
                    onClick: () => onOpen(batch.id),
                    type: 'button',
                    children: [
                      jsx('b', { children: batchTitle(batch) }),
                      jsx('span', { children: batchDate(batch) }),
                      jsx('span', { className: 'cs-bm-grow' }),
                      jsx('span', {
                        className: 'cs-bm-state',
                        'data-state': batch.state,
                        children: batch.state === 'running' ? 'Running' : `${batch.runs.filter(run => run.state === 'finished').length} of ${batch.runs.length} finished`
                      })
                    ]
                  })
                ]
              }, batch.id)
            )
          })
        ]
      })
    : null
}
