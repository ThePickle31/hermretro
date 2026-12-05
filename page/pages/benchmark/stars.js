// The owner's rating of a run: one to five stars, kept with the run (`benchmark_rate`). The star already chosen,
// pressed again, takes the rating away.
import { jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_RATE } from '#app/rpc.js'
import { useStoreChange } from './use-store-change.js'

const STARS = [1, 2, 3, 4, 5]

/** `run` is a run of the batch `batch` (its id); `refresh` reads the batch again once the rating is kept. */
export function Stars({ target, store, batch, run, label, refresh, reread }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const rate = async stars => {
    await change.ask(RPC_BENCHMARK_RATE, { batch, run: run.folder, stars: stars === run.rating ? null : stars })
    refresh()
  }

  return jsxs('div', {
    className: 'cs-bm-stars',
    children: [
      jsx('div', {
        'aria-label': `Your rating of ${label}`,
        role: 'radiogroup',
        children: STARS.map(stars =>
          jsx('button', {
            'aria-checked': run.rating === stars,
            'aria-label': stars === 1 ? '1 star' : `${stars} stars`,
            className: stars <= (run.rating ?? 0) ? 'on' : '',
            disabled: change.busy,
            onClick: () => void rate(stars),
            role: 'radio',
            type: 'button',
            children: '★'
          }, stars)
        )
      }),
      change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null
    ]
  })
}
