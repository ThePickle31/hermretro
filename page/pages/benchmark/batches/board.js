import { Codicon, jsx, jsxs } from '#sdk'
import { PlayButton } from '#pages/benchmark/play-view.js'
import { best, boardOrder, isRanked, METRICS, share } from '#pages/benchmark/numbers.js'
import { RunCart, RunName, RunState } from '#pages/benchmark/run-cart.js'
import { Stars } from '#pages/benchmark/stars.js'

const keep = event => event.stopPropagation()

const FIRST = { key: 'time', down: false }

function Measure({ metric, run, runs, top, off }) {
  const classes = ['cs-bm-measure', top ? 'best' : '', off ? 'off' : ''].filter(Boolean).join(' ')

  return jsxs('span', {
    className: classes,
    role: 'cell',
    children: [jsx('b', { children: metric.show(metric.of(run)) }), jsx('i', { children: jsx('u', { style: { width: `${Math.round(share(metric, run, runs) * 100)}%` } }) })]
  })
}

function Head({ sort, running, onSort }) {
  const header = (children, more) => jsx('span', { role: 'columnheader', ...more, children })

  return jsxs('div', {
    className: 'cs-bm-row head',
    role: 'row',
    children: [
      header(null, { 'aria-label': 'Rank' }),
      header(null, { 'aria-label': 'Game' }),
      header('Model'),
      ...METRICS.map(metric =>
        running
          ? header(metric.label)
          : header(
              jsxs('button', {
                className: metric.key === sort.key ? 'on' : '',
                onClick: () => onSort(metric.key),
                type: 'button',
                children: [metric.label, metric.key === sort.key ? jsx(Codicon, { name: sort.down ? 'arrow-down' : 'arrow-up', size: 11 }) : null]
              }),
              { 'aria-sort': metric.key === sort.key ? (sort.down ? 'descending' : 'ascending') : 'none' }
            )
      ),
      header(running ? null : 'Your rating', { 'aria-label': 'Your rating' }),
      header(null, { 'aria-label': 'Play' })
    ]
  })
}

function After({ target, store, batch, run, label, running, refresh, reread, onPlay }) {
  const error = run.result?.error

  if (error && !run.game?.made) {
    return jsx('span', { 'aria-colspan': 2, className: 'cs-bm-error', role: 'cell', children: error })
  }

  return [
    jsx('span', {
      onClick: keep,
      role: 'cell',
      children: !running && run.result ? jsx(Stars, { batch: batch.id, label, refresh, reread, run, store, target }) : null
    }, 'stars'),
    jsx('span', { onClick: keep, role: 'cell', children: run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }) : null }, 'play')
  ]
}

export function Board({ target, store, batch, runs, labels, catalog, marks, running, sort = FIRST, onSort, onRun, onPlay, refresh, reread }) {
  const metric = METRICS.find(item => item.key === sort.key)
  const rows = running ? runs : boardOrder(runs, metric, sort.down)
  const tops = new Map(METRICS.map(item => [item.key, running ? null : best(item, runs)]))
  const sortBy = key => onSort({ key, down: sort.key === key && !sort.down })

  return jsxs('div', {
    className: 'cs-bm-board',
    role: 'table',
    children: [
      jsx(Head, { onSort: sortBy, running, sort }),
      ...rows.map((run, index) =>
        jsxs('div', {
          className: 'cs-bm-row',
          'data-state': run.state,
          onClick: () => onRun(run.folder),
          role: 'row',
          children: [
            jsx('span', { className: 'cs-bm-rank', role: 'cell', children: !running && isRanked(run) ? index + 1 : '' }),
            jsx('span', { role: 'cell', children: jsx(RunCart, { batch: batch.id, label: labels.get(run.folder), run, store, target }) }),
            jsxs('div', { className: 'cs-bm-who', role: 'rowheader', children: [jsx(RunName, { catalog, label: labels.get(run.folder), marks, run }), jsx(RunState, { run })] }),
            ...METRICS.map(item => jsx(Measure, { metric: item, off: !running && !isRanked(run), run, runs, top: tops.get(item.key) === run }, item.key)),
            jsx(After, { batch, label: labels.get(run.folder), onPlay, refresh, reread, run, running, store, target })
          ]
        }, run.folder)
      )
    ]
  })
}
