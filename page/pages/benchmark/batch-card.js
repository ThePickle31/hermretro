import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { modelName } from '#pages/build/index.js'
import { CartridgeButton } from '#pages/games/index.js'
import { batchDate, batchTitle } from './numbers.js'
import { useCover } from './run-cart.js'

function useSeen() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(typeof IntersectionObserver !== 'function')

  useEffect(() => {
    if (seen) {
      return undefined
    }

    const observer = new IntersectionObserver(entries => entries.some(entry => entry.isIntersecting) && setSeen(true))

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [seen])

  return [ref, seen]
}

function StripCart({ target, store, batch, run, seen }) {
  const ended = run.state !== 'running' && run.state !== 'waiting'
  const cover = useCover({ target, store, batch, folder: run.folder, enabled: seen && ended })
  const { name } = modelName(run.model)

  return jsx(CartridgeButton, { className: cover ? '' : 'ghost', disabled: true, image: cover ? { thumb: cover, cover: true } : null, label: name, title: name })
}

export function BatchCard({ target, store, batch, ticked, onTick, onOpen }) {
  const [ref, seen] = useSeen()
  const title = batchTitle(batch)
  const date = batchDate(batch)
  const finished = batch.runs.filter(run => run.state === 'finished').length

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
          jsx('span', { className: 'cs-bm-state', 'data-state': batch.state, children: batch.state === 'running' ? 'Running' : `${finished} of ${batch.runs.length} finished` })
        ]
      }),
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.map(run => jsx(StripCart, { batch: batch.id, run, seen, store, target }, run.folder))
      })
    ]
  })
}
