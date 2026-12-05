// The batches run before, newest first, under the setup: each opens its results.
import { jsx, jsxs } from '#sdk'
import { batchDate, batchTitle } from './numbers.js'

/** `batches` are a `benchmark_runs` answer's; `onOpen(id)` opens one. */
export function History({ batches, onOpen }) {
  return batches.length
    ? jsxs('section', {
        className: 'cs-bm-history',
        children: [
          jsx('h3', { className: 'cs-bm-label', children: 'Earlier' }),
          jsx('ol', {
            children: batches.map(batch =>
              jsx('li', {
                children: jsxs('button', {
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
              }, batch.id)
            )
          })
        ]
      })
    : null
}
