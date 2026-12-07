import { Codicon, jsx, jsxs, useState } from '#sdk'
import { PlayButton } from './play-view.js'
import { best, boardOrder, isRanked, METRICS, share } from './numbers.js'
import { RunCart, RunName, RunState } from './run-cart.js'
import { Stars } from './stars.js'

const keep = event => event.stopPropagation()

function Measure({ metric, run, runs, top, off }) {
  const classes = ['cs-bm-measure', top ? 'best' : '', off ? 'off' : ''].filter(Boolean).join(' ')

  return jsxs('span', {
    className: classes,
    children: [jsx('b', { children: metric.show(metric.of(run)) }), jsx('i', { children: jsx('u', { style: { width: `${Math.round(share(metric, run, runs) * 100)}%` } }) })]
  })
}

function Head({ sort, running, onSort }) {
  return jsxs('div', {
    className: 'cs-bm-row head',
    children: [
      jsx('span', {}),
      jsx('span', {}),
      jsx('span', { children: 'Model' }),
      ...METRICS.map(metric =>
        running
          ? jsx('span', { children: metric.label }, metric.key)
          : jsxs('button', {
              className: metric.key === sort.key ? 'on' : '',
              onClick: () => onSort(metric.key),
              type: 'button',
              children: [metric.label, metric.key === sort.key ? jsx(Codicon, { name: sort.down ? 'arrow-down' : 'arrow-up', size: 11 }) : null]
            }, metric.key)
      ),
      jsx('span', { children: running ? '' : 'Your rating' }),
      jsx('span', {})
    ]
  })
}

function After({ target, store, batch, run, label, running, refresh, reread, onPlay }) {
  const error = run.result?.error

  if (error && !run.game?.made) {
    return jsx('span', { className: 'cs-bm-error', children: error })
  }

  return [
    jsx('span', {
      onClick: keep,
      children: !running && run.result ? jsx(Stars, { batch: batch.id, label, refresh, reread, run, store, target }) : null
    }, 'stars'),
    jsx('span', { onClick: keep, children: run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }) : null }, 'play')
  ]
}

export function Board({ target, store, batch, runs, labels, catalog, marks, running, onRun, onPlay, refresh, reread }) {
  const [sort, setSort] = useState({ key: 'time', down: false })
  const metric = METRICS.find(item => item.key === sort.key)
  const rows = running ? runs : boardOrder(runs, metric, sort.down)
  const tops = new Map(METRICS.map(item => [item.key, running ? null : best(item, runs)]))
  const onSort = key => setSort(was => ({ key, down: was.key === key && !was.down }))

  return jsxs('div', {
    className: 'cs-bm-board',
    children: [
      jsx(Head, { onSort, running, sort }),
      ...rows.map((run, index) =>
        jsxs('div', {
          className: 'cs-bm-row',
          'data-state': run.state,
          onClick: () => onRun(run.folder),
          children: [
            jsx('span', { className: 'cs-bm-rank', children: !running && isRanked(run) ? index + 1 : '' }),
            jsx(RunCart, { batch: batch.id, label: labels.get(run.folder), run, store, target }),
            jsxs('div', { className: 'cs-bm-who', children: [jsx(RunName, { catalog, label: labels.get(run.folder), marks, run }), jsx(RunState, { run })] }),
            ...METRICS.map(item => jsx(Measure, { metric: item, off: !running && !isRanked(run), run, runs, top: tops.get(item.key) === run }, item.key)),
            jsx(After, { batch, label: labels.get(run.folder), onPlay, refresh, reread, run, running, store, target })
          ]
        }, run.folder)
      )
    ]
  })
}
