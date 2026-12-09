// One batch: a cartridge per model with where its run is, and once the batch has ended what the runs came to side by
// side and which tools each model used.
import { Button, host, jsx, jsxs } from '#sdk'
import { RPC_BENCHMARK_EXPORT, RPC_BENCHMARK_RUN_START, RPC_BENCHMARK_RUN_STOP } from '#app/rpc.js'
import { EFFORTS } from '#pages/build/index.js'
import { useNow } from '#shared/ui/time.js'
import { Board } from './board.js'
import { batchDate, batchTitle, duration, soFar, totals, usd, verdicts } from './numbers.js'
import { useDeleteBatches } from './delete-batches.js'
import { RunCart } from './run-cart.js'
import { ToolTable } from './tool-table.js'
import { useStoreChange } from './use-store-change.js'

function Verdicts({ target, store, batch, labels, onRun }) {
  const tiles = verdicts(batch.runs)

  return tiles.length
    ? jsx('div', {
        className: 'cs-bm-wins',
        children: tiles.map(tile =>
          jsxs('div', {
            children: [
              jsx(RunCart, { batch: batch.id, label: labels.get(tile.run.folder), onClick: () => onRun(tile.run.folder), run: tile.run, store, target }),
              jsx('small', { children: tile.label }),
              jsx('b', { children: labels.get(tile.run.folder) }),
              jsx('span', { children: tile.value })
            ]
          }, tile.label)
        )
      })
    : null
}

function Asked({ batch, runs }) {
  const sum = totals(runs)
  const effort = batch.effort ? (EFFORTS.find(([key]) => key === batch.effort)?.[1] ?? batch.effort) : null
  const facts = [
    ['Finished', `${sum.finished} of ${runs.length}`],
    effort ? ['Effort', effort] : null,
    ['Time', duration(sum.seconds)],
    ['Cost', usd(sum.usd)]
  ].filter(Boolean)

  return jsxs('div', {
    className: 'cs-bm-asked',
    children: [
      jsx('p', { children: batch.prompt?.text ?? '' }),
      jsx('dl', { children: facts.map(([term, value]) => jsxs('div', { children: [jsx('dt', { children: term }), jsx('dd', { children: value })] }, term)) })
    ]
  })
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

/** `batch` is a `benchmark_run` answer's batch; `labels` names each of its runs apart (run-cart.js); `onRun(folder)`
 *  opens one run and `onPlay(folder)` its game in the player; `refresh` reads the batch again; `again` is
 *  `{ off, requestFor(asked), started(batch) }`: whether a batch may start now, the id its start carries (the
 *  page's: the same start asked twice makes one batch) and what to tell the page when it has started. */
export function BatchView({ ctx, target, store, batch, labels, catalog, marks, arranged, back, onArrange, onBack, onDeleted, onPlay, onRun, refresh, reread, again }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const deletion = useDeleteBatches({ target, store, reread, onDeleted })
  const busy = change.busy || deletion.busy
  const problem = change.problem || deletion.problem
  const running = batch.state === 'running'
  const now = useNow(running)
  const { runs } = batch
  const done = runs.filter(run => !['waiting', 'running'].includes(run.state)).length
  const counted = running ? runs.map(run => soFar(run, now)) : runs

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
        className: 'cs-bm-lead',
        children: [
          jsxs('div', {
            className: 'cs-bm-top',
            children: [
              jsxs('div', {
                className: 'cs-bm-named',
                children: [
                  jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: `‹ ${back}` }),
                  jsx('h2', { className: 'cs-word cs-title', children: batchTitle(batch) }),
                  jsx('span', { className: 'cs-bm-note', children: batchDate(batch) })
                ]
              }),
              jsxs('div', {
                className: 'cs-bm-actions',
                children: [
                  jsx('span', { className: 'cs-bm-state', 'data-state': batch.state, children: running ? `Running · ${Math.min(done + 1, runs.length)} of ${runs.length}` : batch.state }),
                  running ? jsx(Button, { disabled: busy, onClick: stop, size: 'sm', variant: 'outline', children: 'Stop' }) : null,
                  running ? null : jsx(Button, { disabled: busy, onClick: exportBatch, size: 'sm', variant: 'outline', children: 'Export' }),
                  running ? null : jsx(Button, { disabled: busy, onClick: () => deletion.ask([batch.id], batchTitle(batch)), size: 'sm', variant: 'outline', children: 'Delete' }),
                  running ? null : jsx(Button, { disabled: busy || again.off, onClick: runAgain, size: 'sm', variant: 'default', children: 'Run again' })
                ]
              })
            ]
          }),
          jsx(Asked, { batch, runs: counted })
        ]
      }),
      problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }) : null,
      running ? null : jsx(Verdicts, { batch, labels, onRun, store, target }),
      jsx(Board, { batch, catalog, labels, marks, onPlay, onRun, onSort: sort => onArrange({ sort }), refresh, reread, running, runs: counted, sort: arranged.sort, store, target }),
      running ? null : jsx(ToolTable, { labels, onOpen: open => onArrange({ open }), open: arranged.open, runs }),
      deletion.dialog
    ]
  })
}
