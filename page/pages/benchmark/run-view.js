// One model's run in full: what it came to, what it spent, the tools it used and what Hermes said when it failed.
import { Button, jsx, jsxs, useQueryClient } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_KEEP } from '#app/rpc.js'
import { openInFullChat } from '#pages/build/index.js'
import { PlayButton } from './play-view.js'
import { batchDate, batchTitle, compact, count, duration, usd } from './numbers.js'
import { RunCart, RunName, RunState } from './run-cart.js'
import { Stars } from './stars.js'
import { LiveChat } from './live-chat.js'
import { Timeline } from './timeline.js'
import { useStoreChange } from './use-store-change.js'
import { useNow } from '#shared/ui/time.js'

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

/** `run` is one run of a `benchmark_run` answer's `batch`; `onPlay(folder)` opens its game in the player; `refresh`
 *  reads the batch again. While it runs its numbers are the ones so far (`live`), read again with the batch, and its
 *  chat is beside them. */
export function RunView({ target, store, batch, run, label, catalog, marks, onBack, onPlay, refresh, reread }) {
  const queryClient = useQueryClient()
  const change = useStoreChange({ call: target.call, store, reread })
  const result = run.result
  const running = run.state === 'running'
  const numbers = result ?? run.live
  const now = useNow(running)
  // A copy of the game in the owner's own games: the shelf is read again so it is there when they look.
  const keep = async () => {
    if (await change.ask(RPC_BENCHMARK_KEEP, { batch: batch.id, run: run.folder })) {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      refresh()
    }
  }
  const seconds = result ? result.seconds : typeof run.started === 'number' ? Math.max(0, now / 1000 - run.started) : null
  const tools = Object.entries(numbers?.tools ?? {}).sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))

  const about = [
      jsxs('div', {
        className: 'cs-bm-two',
        children: [
          jsxs('div', {
            className: 'cs-bm-run-col',
            children: [
              jsx(RunCart, { batch: batch.id, label, run, store, target }),
              jsxs('div', {
                className: 'cs-bm-bar',
                children: [
                  run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }) : null,
                  run.game?.playable ? jsx(Button, { disabled: change.busy || run.kept, onClick: keep, size: 'sm', variant: 'outline', children: run.kept ? 'In your games' : 'Keep' }) : null,
                  run.chat ? jsx(Button, { onClick: () => openInFullChat(run.chat), size: 'sm', variant: 'ghost', children: 'Open the chat' }) : null
                ]
              }),
              change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null
            ]
          }),
          jsxs('div', {
            className: 'cs-bm-about',
            children: [
              jsxs('div', {
                className: 'cs-bm-run-col',
                children: [jsx(RunName, { catalog, label, marks, run }), jsx(RunState, { run }), result ? jsx(Stars, { batch: batch.id, label, refresh, reread, run, store, target }) : null]
              }),
              result?.error ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: result.error }) : null,
              numbers
                ? jsxs('div', {
                    className: 'cs-bm-facts',
                    children: [
                      jsx(Fact, { label: 'Time', value: duration(seconds) }),
                      jsx(Fact, { label: numbers.cost?.status === 'estimated' ? 'Cost, estimated' : 'Cost', value: usd(numbers.cost?.usd) }),
                      jsx(Fact, { label: 'Model calls', value: count(numbers.calls) }),
                      jsx(Fact, { label: 'Tool calls', value: count(numbers.tool_calls) }),
                      jsx(Fact, { label: 'Mistakes', value: count(numbers.tool_errors) }),
                      jsx(Fact, { label: 'Builds', value: count(numbers.builds) })
                    ]
                  })
                : null
            ]
          })
        ]
      }, 'two'),
      numbers
        ? jsxs('div', {
            className: 'cs-bm-cols',
            children: [
              jsx(Table, { label: 'Tokens', rows: TOKENS.map(([name, key]) => [name, compact(numbers.tokens?.[key])]) }),
              tools.length ? jsx(Table, { label: 'Tools', rows: tools.map(([name, used]) => [name, count(used)]) }) : null
            ]
          }, 'cols')
        : null,
      jsx(Timeline, { batch: batch.id, run, store, target }, 'timeline')
  ]

  return jsxs('div', {
    className: 'cs-bm-one',
    children: [
      jsx('div', { className: 'cs-bm-top', children: jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: `‹ ${batchTitle(batch)} · ${batchDate(batch)}` }) }),
      run.watch
        ? jsxs('div', {
            className: 'cs-bm-watch',
            children: [
              jsx('div', { className: 'cs-bm-watch-main', children: about }),
              jsx(LiveChat, { prompt: batch.prompt?.text ?? null, running, session: run.watch, target })
            ]
          })
        : about
    ]
  })
}
