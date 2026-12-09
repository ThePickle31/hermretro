// Every batch run before, newest first: each opens its results; after Select, those ticked are compared or deleted.
import { Button, jsx, jsxs, useState } from '#sdk'
import { BatchRow } from './batch-row.js'
import { useDeleteBatches } from './delete-batches.js'
import { batchTitle } from './numbers.js'

// As many as the backend reads side by side (backend/benchmark/report.py).
const MOST = 8

/** `batches` are a `benchmark_runs` answer's; `onOpen(id)` opens one; `onCompare(ids)` opens the ones ticked;
 *  `onDeleted(ids)` is told once ticked batches were deleted. */
export function AllBatches({ target, store, reread, batches, onBack, onOpen, onCompare, onDeleted }) {
  const [ticked, setTicked] = useState(null)
  const chosen = (ticked ?? []).filter(id => batches.some(batch => batch.id === id && batch.state !== 'running'))
  const tick = id => setTicked(chosen.includes(id) ? chosen.filter(other => other !== id) : [...chosen, id])
  const deletion = useDeleteBatches({ target, store, reread, onDeleted: deleted => {
    setTicked(now => now?.filter(id => !deleted.includes(id)) ?? null)
    onDeleted(deleted)
  } })
  const askDelete = () => {
    const only = chosen.length === 1 ? batches.find(batch => batch.id === chosen[0]) : null

    deletion.ask(chosen, only ? batchTitle(only) : `${chosen.length} batches`)
  }
  const actions = ticked
    ? [
        jsx(Button, { disabled: deletion.busy || !chosen.length, onClick: askDelete, size: 'sm', variant: 'outline', children: chosen.length ? `Delete ${chosen.length}` : 'Delete' }, 'delete'),
        jsx(Button, { disabled: chosen.length < 2 || chosen.length > MOST, onClick: () => onCompare(chosen), size: 'sm', variant: 'outline', children: chosen.length > 1 ? `Compare ${chosen.length}` : 'Compare' }, 'compare'),
        jsx(Button, { onClick: () => setTicked(null), size: 'sm', variant: 'ghost', children: 'Done' }, 'done')
      ]
    : [jsx(Button, { onClick: () => setTicked([]), size: 'sm', variant: 'ghost', children: 'Select' }, 'select')]

  return jsxs('div', {
    className: 'cs-bm-all-batches',
    children: [
      jsxs('div', {
        className: 'cs-bm-top',
        children: [jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: '‹ Benchmark' }, 'back'), jsx('span', { className: 'cs-bm-grow' }, 'grow'), ...actions]
      }),
      deletion.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: deletion.problem }) : null,
      jsx('ol', {
        className: 'cs-bm-rows',
        children: batches.map(batch =>
          jsx(BatchRow, { batch, onOpen: () => onOpen(batch.id), onTick: ticked ? () => tick(batch.id) : null, store, target, ticked: chosen.includes(batch.id) }, batch.id)
        )
      }),
      deletion.dialog
    ]
  })
}
