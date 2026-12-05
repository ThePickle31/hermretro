// One batch: a cartridge per model with where its run is, and once the batch has ended what the runs came to side by
// side and which tools each model used.
import { Button, jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_RUN_STOP } from '#app/rpc.js'
import { modelName } from '#pages/build/index.js'
import { useNow } from '#shared/ui/time.js'
import { batchDate, batchTitle, best, duration, METRICS, share, toolRows, usd, verdicts } from './numbers.js'
import { RunCart, RunName, RunState } from './run-cart.js'
import { useStoreChange } from './use-store-change.js'

function Verdicts({ runs }) {
  const tiles = verdicts(runs)

  return tiles.length
    ? jsx('div', {
        className: 'cs-bm-wins',
        children: tiles.map(tile =>
          jsxs('div', { children: [jsx('small', { children: tile.label }), jsx('b', { children: modelName(tile.run.model).name }), jsx('span', { children: tile.value })] }, tile.label)
        )
      })
    : null
}

/** What a run's cartridge says under its state: its time and cost, counted from its start while it runs. */
function took(run, now) {
  if (run.state === 'running') {
    return typeof run.started === 'number' ? duration(Math.max(0, now / 1000 - run.started)) : ''
  }

  return run.result ? [duration(run.result.seconds), usd(run.result.cost?.usd)].join(' · ') : ''
}

function Compare({ runs }) {
  return METRICS.map(metric => {
    const first = best(metric, runs)

    return [
      jsx('span', { className: 'cs-bm-label', role: 'rowheader', children: metric.label }, metric.key),
      ...runs.map(run =>
        jsxs('span', {
          className: run === first ? 'cs-bm-cell best' : 'cs-bm-cell',
          role: 'cell',
          children: [jsx('b', { children: metric.show(metric.of(run)) }), jsx('i', { style: { width: `${Math.round(share(metric, run, runs) * 100)}%` } })]
        }, `${metric.key} ${run.folder}`)
      )
    ]
  })
}

function Tools({ runs }) {
  const rows = toolRows(runs)

  return rows.length
    ? jsxs('table', {
        className: 'cs-bm-tools',
        children: [
          jsx('caption', { className: 'cs-bm-label', children: 'Tools' }),
          jsx('thead', {
            children: jsxs('tr', { children: [jsx('td', {}), ...runs.map(run => jsx('th', { scope: 'col', children: modelName(run.model).name }, run.folder))] })
          }),
          jsx('tbody', {
            children: rows.map(row =>
              jsxs('tr', { children: [jsx('th', { scope: 'row', children: row.name }), ...row.counts.map((used, index) => jsx('td', { children: used || '' }, runs[index].folder))] }, row.name)
            )
          })
        ]
      })
    : null
}

/** `batch` is a `benchmark_run` answer's batch; `onRun(folder)` opens one run; `refresh` reads the batch again. */
export function BatchView({ target, store, batch, catalog, marks, onBack, onRun, refresh, reread }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const running = batch.state === 'running'
  const now = useNow(running)
  const { runs } = batch
  const done = runs.filter(run => !['waiting', 'running'].includes(run.state)).length

  const stop = async () => {
    await change.ask(RPC_BENCHMARK_RUN_STOP, { batch: batch.id })
    refresh()
  }

  return jsxs('div', {
    className: 'cs-bm-batch',
    children: [
      jsxs('div', {
        className: 'cs-bm-top',
        children: [
          jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: '‹ Benchmark' }),
          jsx('h2', { className: 'cs-word cs-title', children: batchTitle(batch) }),
          jsx('span', { className: 'cs-bm-note', children: batchDate(batch) }),
          jsx('span', { className: 'cs-bm-grow' }),
          jsx('span', { className: 'cs-bm-state', 'data-state': batch.state, children: running ? `Running · ${Math.min(done + 1, runs.length)} of ${runs.length}` : batch.state }),
          running ? jsx(Button, { disabled: change.busy, onClick: stop, size: 'sm', variant: 'outline', children: 'Stop' }) : null
        ]
      }),
      change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null,
      running ? null : jsx(Verdicts, { runs }),
      jsx('div', {
        className: 'cs-bm-scroll',
        children: jsxs('div', {
          className: 'cs-bm-grid',
          role: 'table',
          style: { '--cs-bm-runs': runs.length },
          children: [
            jsx('span', {}, 'corner'),
            ...runs.map(run =>
              jsxs('div', {
                className: 'cs-bm-run-col',
                'data-state': run.state,
                children: [
                  jsx(RunCart, { batch: batch.id, onClick: () => onRun(run.folder), run, store, target }),
                  jsx(RunName, { catalog, marks, run }),
                  jsx(RunState, { run }),
                  jsx('span', { className: 'cs-bm-note', children: took(run, now) })
                ]
              }, run.folder)
            ),
            ...(running ? [] : Compare({ runs }))
          ]
        })
      }),
      running ? null : jsx('div', { className: 'cs-bm-scroll', children: jsx(Tools, { runs }) })
    ]
  })
}
