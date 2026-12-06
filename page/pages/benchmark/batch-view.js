// One batch: a cartridge per model with where its run is, and once the batch has ended what the runs came to side by
// side and which tools each model used.
import { Button, host, jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_EXPORT, RPC_BENCHMARK_RUN_START, RPC_BENCHMARK_RUN_STOP } from '#app/rpc.js'
import { useNow } from '#shared/ui/time.js'
import { PlayButton } from './play-view.js'
import { batchDate, batchTitle, best, duration, METRICS, share, toolRows, usd, verdicts } from './numbers.js'
import { useDeleteBatches } from './delete-batches.js'
import { RunCart, RunName, RunState } from './run-cart.js'
import { Stars } from './stars.js'
import { useStoreChange } from './use-store-change.js'

function Verdicts({ runs, labels }) {
  const tiles = verdicts(runs)

  return tiles.length
    ? jsx('div', {
        className: 'cs-bm-wins',
        children: tiles.map(tile =>
          jsxs('div', { children: [jsx('small', { children: tile.label }), jsx('b', { children: labels.get(tile.run.folder) }), jsx('span', { children: tile.value })] }, tile.label)
        )
      })
    : null
}

/** What a run's cartridge says under its state: its time and cost, so far while it runs. */
function took(run, now) {
  if (run.state === 'running') {
    const time = typeof run.started === 'number' ? duration(Math.max(0, now / 1000 - run.started)) : ''

    return typeof run.live?.cost?.usd === 'number' ? [time, usd(run.live.cost.usd)].filter(Boolean).join(' · ') : time
  }

  return run.result ? [duration(run.result.seconds), usd(run.result.cost?.usd)].join(' · ') : ''
}

/** Show the owner where a file the backend wrote is: its folder opened, or its path copied when the page runs on
 *  another computer than Hermes. */
async function reveal(ctx, path) {
  const shown = await ctx.os?.revealPath?.(path).catch(() => false)

  if (!shown) {
    const copied = await ctx.os?.writeClipboard?.(path).catch(() => false)

    host.notify({ kind: 'info', message: copied ? 'The export is on the computer running Hermes. Its path is copied.' : path })
  }
}

/** A row per number, a cell per run, the best marked. */
function Compare({ runs }) {
  return METRICS.map(metric => {
    const first = best(metric, runs)

    return jsxs('tr', {
      children: [
        jsx('th', { className: 'cs-bm-label', scope: 'row', children: metric.label }),
        ...runs.map(run =>
          jsx('td', {
            // The cell stays a table cell: its column is its run's. The value over its bar is laid out inside.
            children: jsxs('div', {
              className: run === first ? 'cs-bm-cell best' : 'cs-bm-cell',
              children: [jsx('b', { children: metric.show(metric.of(run)) }), jsx('i', { style: { width: `${Math.round(share(metric, run, runs) * 100)}%` } })]
            })
          }, run.folder)
        )
      ]
    }, metric.key)
  })
}

function Tools({ runs, labels }) {
  const rows = toolRows(runs)

  return rows.length
    ? jsxs('table', {
        className: 'cs-bm-tools',
        children: [
          jsx('caption', { className: 'cs-bm-label', children: 'Tools' }),
          jsx('thead', {
            children: jsxs('tr', { children: [jsx('td', {}), ...runs.map(run => jsx('th', { scope: 'col', children: labels.get(run.folder) }, run.folder))] })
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

/** `batch` is a `benchmark_run` answer's batch; `labels` names each of its runs apart (run-cart.js); `onRun(folder)`
 *  opens one run and `onPlay(folder)` its game in the player; `refresh` reads the batch again; `again` is
 *  `{ off, requestFor(asked), started(batch) }`: whether a batch may start now, the id its start carries (the
 *  page's: the same start asked twice makes one batch) and what to tell the page when it has started. */
export function BatchView({ ctx, target, store, batch, labels, catalog, marks, onBack, onPlay, onRun, refresh, reread, again }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const deletion = useDeleteBatches({ target, store, reread, onDeleted: () => {
    refresh()
    onBack()
  } })
  const busy = change.busy || deletion.busy
  const problem = change.problem || deletion.problem
  const running = batch.state === 'running'
  const now = useNow(running)
  const { runs } = batch
  const done = runs.filter(run => !['waiting', 'running'].includes(run.state)).length

  const stop = async () => {
    await change.ask(RPC_BENCHMARK_RUN_STOP, { batch: batch.id })
    refresh()
  }

  const exportBatch = async () => {
    const answer = await change.ask(RPC_BENCHMARK_EXPORT, { batch: batch.id })

    if (answer) {
      await reveal(ctx, answer.path)
    }
  }

  // The same prompt on the same models with the same settings, as a new batch.
  const runAgain = async () => {
    const answer = await change.ask(RPC_BENCHMARK_RUN_START, {
      request: again.requestFor(JSON.stringify({ again: batch.id })),
      prompt: { name: batch.prompt?.name ?? null, text: batch.prompt?.text ?? '' },
      models: runs.map(({ provider, model }) => ({ provider, model })),
      effort: batch.effort,
      turns: batch.turns
    })

    if (answer) {
      again.started(answer.batch)
    } else {
      refresh()
    }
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
          running ? jsx(Button, { disabled: busy, onClick: stop, size: 'sm', variant: 'outline', children: 'Stop' }) : null,
          running ? null : jsx(Button, { disabled: busy, onClick: exportBatch, size: 'sm', variant: 'outline', children: 'Export' }),
          running ? null : jsx(Button, { disabled: busy, onClick: () => deletion.ask([batch.id], batchTitle(batch)), size: 'sm', variant: 'outline', children: 'Delete' }),
          running ? null : jsx(Button, { disabled: busy || again.off, onClick: runAgain, size: 'sm', variant: 'default', children: 'Run again' })
        ]
      }),
      problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }) : null,
      running ? null : jsx(Verdicts, { labels, runs }),
      jsx('div', {
        className: 'cs-bm-scroll',
        children: jsxs('table', {
          className: 'cs-bm-grid',
          children: [
            jsx('thead', {
              children: jsxs('tr', {
                children: [
                  jsx('td', {}),
                  ...runs.map(run =>
                    jsx('th', {
                      scope: 'col',
                      children: jsxs('div', {
                        className: 'cs-bm-run-col',
                        'data-state': run.state,
                        children: [
                          jsx(RunCart, { batch: batch.id, label: labels.get(run.folder), onClick: () => onRun(run.folder), run, store, target }),
                          jsx(RunName, { catalog, label: labels.get(run.folder), marks, run }),
                          jsx(RunState, { run }),
                          jsx('span', { className: 'cs-bm-note', children: took(run, now) }),
                          run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }) : null
                        ]
                      })
                    }, run.folder)
                  )
                ]
              })
            }),
            running
              ? null
              : jsxs('tbody', {
                  children: [
                    ...Compare({ runs }),
                    jsxs('tr', {
                      children: [
                        jsx('th', { className: 'cs-bm-label', scope: 'row', children: 'Your rating' }),
                        ...runs.map(run =>
                          jsx('td', { children: run.result ? jsx(Stars, { batch: batch.id, label: labels.get(run.folder), refresh, reread, run, store, target }) : null }, run.folder)
                        )
                      ]
                    }, 'rating')
                  ]
                })
          ]
        })
      }),
      running ? null : jsx('div', { className: 'cs-bm-scroll', children: jsx(Tools, { labels, runs }) }),
      deletion.dialog
    ]
  })
}
