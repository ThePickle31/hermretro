// The batches run before, newest first, under the setup: each opens its results; those ticked are compared or deleted.
import { Button, jsx, jsxs, useState } from '#sdk'
import { useDeleteBatches } from './delete-batches.js'
import { batchDate, batchTitle } from './numbers.js'

// As many as the backend reads side by side (backend/benchmark/report.py).
const MOST = 8

/** `batches` are a `benchmark_runs` answer's; `onOpen(id)` opens one; `onCompare(ids)` opens the ones ticked;
 *  `onDeleted(ids)` is told once ticked batches were deleted. */
export function History({ target, store, reread, batches, onOpen, onCompare, onDeleted }) {
  const [ticked, setTicked] = useState([])
  const chosen = ticked.filter(id => batches.some(batch => batch.id === id && batch.state !== 'running'))
  const tick = id => setTicked(chosen.includes(id) ? chosen.filter(other => other !== id) : [...chosen, id])
  const deletion = useDeleteBatches({ target, store, reread, onDeleted: deleted => {
    setTicked(now => now.filter(id => !deleted.includes(id)))
    onDeleted(deleted)
  } })
  const askDelete = () => {
    const only = chosen.length === 1 ? batches.find(batch => batch.id === chosen[0]) : null

    deletion.ask(chosen, only ? batchTitle(only) : `${chosen.length} batches`)
  }

  return batches.length
    ? jsxs('section', {
        className: 'cs-bm-history',
        children: [
          jsxs('div', {
            className: 'cs-bm-head',
            children: [
              jsx('h3', { className: 'cs-bm-label', children: 'Earlier' }),
              jsx('span', { className: 'cs-bm-grow' }),
              jsx(Button, { disabled: deletion.busy || !chosen.length, onClick: askDelete, size: 'sm', variant: 'outline', children: chosen.length ? `Delete ${chosen.length}` : 'Delete' }),
              jsx(Button, { disabled: chosen.length < 2 || chosen.length > MOST, onClick: () => onCompare(chosen), size: 'sm', variant: 'outline', children: chosen.length > 1 ? `Compare ${chosen.length}` : 'Compare' })
            ]
          }),
          deletion.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: deletion.problem }) : null,
          jsx('ol', {
            children: batches.map(batch =>
              jsxs('li', {
                children: [
                  jsx('input', {
                    'aria-label': `Choose ${batchTitle(batch)}, ${batchDate(batch)}`,
                    checked: chosen.includes(batch.id),
                    disabled: batch.state === 'running',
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
          }),
          deletion.dialog
        ]
      })
    : null
}
