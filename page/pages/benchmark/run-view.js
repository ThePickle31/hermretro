// One model's run in full: what it came to, what it spent, the tools it used and what Hermes said when it failed.
import { Button, jsx, jsxs } from '#sdk'
import { PlayButton } from './play-view.js'
import { batchDate, batchTitle, compact, count, duration, usd } from './numbers.js'
import { RunCart, RunName, RunState } from './run-cart.js'

const TOKENS = [
  ['Input', 'input'],
  ['Output', 'output'],
  ['Reasoning', 'reasoning'],
  ['Cache read', 'cache_read'],
  ['Cache write', 'cache_write']
]

const Fact = ({ label, value }) => jsxs('div', { children: [jsx('b', { children: value }), jsx('small', { children: label })] })

function Table({ label, rows }) {
  return jsxs('table', {
    className: 'cs-bm-kv',
    children: [
      jsx('caption', { className: 'cs-bm-label', children: label }),
      jsx('tbody', { children: rows.map(([name, value]) => jsxs('tr', { children: [jsx('th', { scope: 'row', children: name }), jsx('td', { children: value })] }, name)) })
    ]
  })
}

/** `run` is one run of a `benchmark_run` answer's `batch`; `onPlay(folder)` opens its game in the player. */
export function RunView({ target, store, batch, run, label, catalog, marks, onBack, onPlay }) {
  const result = run.result
  const tools = Object.entries(result?.tools ?? {}).sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))

  return jsxs('div', {
    className: 'cs-bm-one',
    children: [
      jsx('div', { className: 'cs-bm-top', children: jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: `‹ ${batchTitle(batch)} · ${batchDate(batch)}` }) }),
      jsxs('div', {
        className: 'cs-bm-two',
        children: [
          jsxs('div', {
            className: 'cs-bm-run-col',
            children: [jsx(RunCart, { batch: batch.id, label, run, store, target }), run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }) : null]
          }),
          jsxs('div', {
            className: 'cs-bm-about',
            children: [
              jsxs('div', { className: 'cs-bm-run-col', children: [jsx(RunName, { catalog, label, marks, run }), jsx(RunState, { run })] }),
              result?.error ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: result.error }) : null,
              result
                ? jsxs('div', {
                    className: 'cs-bm-facts',
                    children: [
                      jsx(Fact, { label: 'Time', value: duration(result.seconds) }),
                      jsx(Fact, { label: result.cost?.status === 'estimated' ? 'Cost, estimated' : 'Cost', value: usd(result.cost?.usd) }),
                      jsx(Fact, { label: 'Model calls', value: count(result.calls) }),
                      jsx(Fact, { label: 'Tool calls', value: count(result.tool_calls) }),
                      jsx(Fact, { label: 'Mistakes', value: count(result.tool_errors) }),
                      jsx(Fact, { label: 'Builds', value: count(result.builds) })
                    ]
                  })
                : null
            ]
          })
        ]
      }),
      result
        ? jsxs('div', {
            className: 'cs-bm-cols',
            children: [
              jsx(Table, { label: 'Tokens', rows: TOKENS.map(([name, key]) => [name, compact(result.tokens?.[key])]) }),
              tools.length ? jsx(Table, { label: 'Tools', rows: tools.map(([name, used]) => [name, count(used)]) }) : null
            ]
          })
        : null
    ]
  })
}
