import { jsx, jsxs } from '#sdk'
import { modelName } from '#pages/build/index.js'
import { CartridgeButton } from '#pages/games/index.js'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { batchDate, batchTitle, STATES } from './numbers.js'
import { useCover } from './run-cart.js'

function StripCart({ target, store, batch, run, onScreen }) {
  const ended = !['waiting', 'running', 'not_run'].includes(run.state)
  const cover = useCover({ target, store, batch, folder: run.folder, enabled: onScreen && ended })
  const { name } = modelName(run.model)

  return jsx(CartridgeButton, { className: cover ? '' : 'ghost', disabled: true, image: cover ? { thumb: cover, cover: true } : null, label: name, title: name })
}

export function BatchCard({ target, store, batch, ticked, onTick, onOpen }) {
  const [ref, onScreen] = useOnScreen()
  const title = batchTitle(batch)
  const date = batchDate(batch)
  const finished = batch.runs.filter(run => run.state === 'finished').length
  const state = batch.state === 'finished' && finished < batch.runs.length ? 'incomplete' : batch.state
  const told = batch.state === 'running' ? 'Running' : batch.state === 'stopped' ? STATES.stopped : `${finished} of ${batch.runs.length} finished`

  return jsxs('li', {
    className: 'cs-bm-card',
    ref,
    children: [
      jsx('input', {
        'aria-label': `Choose ${title}, ${date}`,
        checked: ticked,
        disabled: batch.state === 'running',
        onChange: onTick,
        type: 'checkbox'
      }),
      jsxs('button', {
        className: 'cs-bm-open',
        onClick: onOpen,
        type: 'button',
        children: [
          jsx('b', { children: title }),
          jsx('span', { children: date }),
          jsx('span', { className: 'cs-bm-state', 'data-state': state, children: told })
        ]
      }),
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.map(run => jsx(StripCart, { batch: batch.id, onScreen, run, store, target }, run.folder))
      })
    ]
  })
}
