// Every run that finished counts as finished; only those that finished with a game count toward a model's numbers.
import { Button, jsx, jsxs, useMemo, useQuery } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_COMPARE } from '#app/rpc.js'
import { Working } from '#shared/ui/working.js'
import { batchDate, batchTitle, count, DASH, MADE_IN, METRICS } from '#pages/benchmark/numbers.js'
import { runLabels, RunName } from '#pages/benchmark/run-cart.js'

const mean = values => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null)
const isNumber = value => typeof value === 'number' && Number.isFinite(value)

export function modelRows(batches) {
  const rows = new Map()

  for (const batch of batches) {
    for (const run of batch.runs) {
      const model = JSON.stringify([run.provider, run.model])
      const key = JSON.stringify([run.provider, run.model, batch.kind])
      const row = rows.get(key) ?? { key, kind: batch.kind, run: { ...run, folder: model }, all: [] }

      row.all.push(run)
      rows.set(key, row)
    }
  }

  return [...rows.values()].map(({ key, kind, run, all }) => {
    const done = all.filter(item => item.state === 'finished' && item.game?.made)

    return {
      key,
      kind,
      run,
      runs: all.length,
      finished: all.filter(item => item.state === 'finished').length,
      values: Object.fromEntries(METRICS.map(metric => [metric.key, mean(done.map(metric.of).filter(isNumber))])),
      rating: mean(all.map(item => item.rating).filter(isNumber))
    }
  })
}

const lowest = (rows, key) => rows.filter(row => row.values[key] !== null).reduce((best, row) => (best && best.values[key] <= row.values[key] ? best : row), null)

export function CompareView({ target, store, ids, catalog, marks, onBack }) {
  const read = useQuery({
    queryKey: [ID, 'benchmarkCompare', target.key, store, ...ids],
    queryFn: () => target.call(RPC_BENCHMARK_COMPARE, { store, batches: ids }),
    refetchOnWindowFocus: false,
    retry: 1
  })
  const batches = useMemo(() => (read.data?.ok ? read.data.batches.map(batch => ({ ...batch, kind: batch.kind ?? 'gbstudio' })) : null), [read.data])
  const rows = useMemo(() => modelRows(batches ?? []), [batches])
  const labels = useMemo(() => runLabels([...new Map(rows.map(row => [row.run.folder, row.run])).values()], catalog), [rows, catalog])
  const problem = read.data?.error || read.error?.message
  const back = jsx('div', { className: 'cs-bm-top', children: jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: '‹ All batches' }) }, 'top')

  if (!batches) {
    return [back, problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'note') : jsx(Working, { quiet: true, children: 'Reading the batches…' }, 'wait')]
  }

  return jsxs('div', {
    className: 'cs-bm-batch',
    children: [
      back,
      jsx('ul', {
        className: 'cs-bm-compared',
        children: batches.map(batch => jsxs('li', { children: [jsx('b', { children: batchTitle(batch) }), jsx('span', { className: 'cs-bm-note', children: batchDate(batch) }), jsx('span', { className: 'cs-bm-note', children: MADE_IN[batch.kind] })] }, batch.id))
      }),
      jsx('div', {
        className: 'cs-bm-scroll',
        children: jsxs('table', {
          className: 'cs-bm-tools cs-bm-models',
          children: [
            jsx('thead', {
              children: jsxs('tr', {
                children: [jsx('td', {}), jsx('th', { scope: 'col', children: 'Finished' }), ...METRICS.map(metric => jsx('th', { scope: 'col', children: metric.label }, metric.key)), jsx('th', { scope: 'col', children: 'Your rating' })]
              })
            }),
            jsx('tbody', {
              children: rows.map(row =>
                jsxs('tr', {
                  children: [
                    jsx('th', { scope: 'row', children: jsx('div', { className: 'cs-bm-run-col', children: [jsx(RunName, { catalog, label: labels.get(row.run.folder), marks, run: row.run }, 'name'), jsx('span', { className: 'cs-bm-note', children: MADE_IN[row.kind] }, 'kind')] }) }),
                    jsx('td', { children: `${count(row.finished)} of ${count(row.runs)}` }),
                    ...METRICS.map(metric =>
                      jsx('td', { className: lowest(rows.filter(other => other.kind === row.kind), metric.key) === row ? 'best' : '', children: row.values[metric.key] === null ? DASH : metric.show(row.values[metric.key]) }, metric.key)
                    ),
                    jsx('td', { children: row.rating === null ? DASH : `${row.rating.toFixed(1)} ★` })
                  ]
                }, row.key)
              )
            })
          ]
        })
      })
    ]
  })
}
