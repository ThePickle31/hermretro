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
import { useStoredChat } from './stored-chat.js'
import { Timeline, useTimeline } from './timeline.js'
import { useStoreChange } from './use-store-change.js'
import { useNow } from '#shared/ui/time.js'

const TOKENS = [
  ['Input', 'input'],
  ['Output', 'output'],
  ['Reasoning', 'reasoning'],
  ['Cache read', 'cache_read'],
  ['Cache write', 'cache_write']
]

const byUse = counts =>
  Object.entries(counts ?? {})
    .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
    .map(([name, used]) => [name.replace(/^chromatic_/, ''), count(used)])

const Fact = ({ label, value, bad = false }) => jsxs('div', { className: bad ? 'bad' : '', children: [jsx('b', { children: value }), jsx('small', { children: label })] })

function List({ label, rows }) {
  return jsxs('table', {
    className: 'cs-bm-list',
    children: [
      jsx('caption', { children: label }),
      jsx('tbody', { children: rows.map(([name, value]) => jsxs('tr', { children: [jsx('th', { scope: 'row', title: name, children: name }), jsx('td', { children: value })] }, name)) })
    ]
  })
}

function Facts({ numbers, seconds }) {
  return jsxs('div', {
    className: 'cs-bm-stats',
    children: [
      jsx(Fact, { label: 'Time', value: duration(seconds) }),
      jsx(Fact, { label: numbers.cost?.status === 'estimated' ? 'Cost, estimated' : 'Cost', value: usd(numbers.cost?.usd) }),
      jsx(Fact, { label: 'Model calls', value: count(numbers.calls) }),
      jsx(Fact, { label: 'Tool calls', value: count(numbers.tool_calls) }),
      jsx(Fact, { bad: numbers.tool_errors > 0, label: 'Mistakes', value: count(numbers.tool_errors) }),
      jsx(Fact, { label: 'Builds', value: count(numbers.builds) })
    ]
  })
}

/** `run` is one run of a `benchmark_run` answer's `batch`; `onPlay(folder)` opens its game in the player; `refresh`
 *  reads the batch again. While it runs its numbers are the ones so far (`live`), read again with the batch, and its
 *  chat is under them. */
export function RunView({ target, store, batch, run, label, catalog, marks, onBack, onPlay, refresh, reread }) {
  const queryClient = useQueryClient()
  const change = useStoreChange({ call: target.call, store, reread })
  const timeline = useTimeline({ target, store, batch: batch.id, run })
  const stored = useStoredChat({ target, store, batch: batch.id, run })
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
  const tools = byUse(numbers?.tools)
  const mistakes = byUse(timeline?.errors)
  const steps = jsx(Timeline, { data: timeline })
  const actions = [
    run.game?.playable ? jsx(PlayButton, { onClick: () => onPlay(run.folder) }, 'play') : null,
    run.game?.playable ? jsx(Button, { disabled: change.busy || run.kept, onClick: keep, size: 'sm', variant: 'outline', children: run.kept ? 'In your games' : 'Keep' }, 'keep') : null,
    run.chat ? jsx(Button, { onClick: () => openInFullChat(run.chat), size: 'sm', variant: 'ghost', children: 'Open the chat' }, 'chat') : null
  ].filter(Boolean)

  return jsxs('div', {
    className: 'cs-bm-one',
    children: [
      jsx('div', { className: 'cs-bm-top', children: jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: `‹ ${batchTitle(batch)} · ${batchDate(batch)}` }) }),
      jsxs('div', {
        className: 'cs-bm-hero',
        children: [
          jsx(RunCart, { batch: batch.id, label, run, store, target }),
          jsxs('div', {
            className: 'cs-bm-who',
            children: [
              jsx(RunName, { catalog, label, marks, run }),
              jsxs('div', {
                className: 'cs-bm-standing',
                children: [running ? jsx('i', { className: 'cs-b-spin' }) : null, jsx(RunState, { run }), result ? jsx(Stars, { batch: batch.id, label, refresh, reread, run, store, target }) : null]
              }),
              actions.length ? jsx('div', { className: 'cs-bm-bar', children: actions }) : null,
              change.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: change.problem }) : null
            ]
          }),
          numbers ? jsx(Facts, { numbers, seconds }) : null
        ]
      }),
      result?.error ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: result.error }) : null,
      jsxs('div', {
        className: 'cs-bm-under',
        children: [
          run.watch ? jsx(LiveChat, { fallback: steps, prompt: batch.prompt?.text ?? null, running, session: run.watch, stored, target }) : steps,
          jsxs('aside', {
            className: 'cs-bm-side',
            children: [
              numbers ? jsx(List, { label: 'Tokens', rows: TOKENS.map(([name, key]) => [name, compact(numbers.tokens?.[key])]) }) : null,
              tools.length ? jsx(List, { label: 'Tools', rows: tools }) : null,
              mistakes.length ? jsx(List, { label: 'Mistakes', rows: mistakes }) : null
            ]
          })
        ]
      })
    ]
  })
}
