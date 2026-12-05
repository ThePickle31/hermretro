// What a run did, in order: its tool calls as steps (`benchmark_timeline`; calls of one tool that follow each other
// are one step), and which tools' calls did not end well. Asked once for a run that has ended.
import { jsx, jsxs, useQuery } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_TIMELINE } from '#app/rpc.js'
import { stepWords } from '#pages/build/index.js'
import { count } from './numbers.js'

/** Minutes and seconds from the run's start: 0:04, 12:30, 1:02:05. */
export function clockAt(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds)) {
    return ''
  }

  const whole = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(whole / 3600)
  const rest = `${String(Math.floor((whole % 3600) / 60)).padStart(hours ? 2 : 1, '0')}:${String(whole % 60).padStart(2, '0')}`

  return hours ? `${hours}:${rest}` : rest
}

const words = tool => stepWords({ name: tool })[1]

export function Timeline({ target, store, batch, run }) {
  const told = useQuery({
    enabled: Boolean(run.result),
    queryKey: [ID, 'benchmarkTimeline', target.key, store, batch, run.folder],
    queryFn: () => target.call(RPC_BENCHMARK_TIMELINE, { store, batch, run: run.folder }),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })
  const data = told.data?.ok ? told.data : null
  const errors = Object.entries(data?.errors ?? {}).sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))

  if (!data?.steps.length) {
    return null
  }

  return jsxs('div', {
    className: 'cs-bm-cols',
    children: [
      jsxs('section', {
        className: 'cs-bm-steps',
        children: [
          jsx('h3', { className: 'cs-bm-label', children: 'What happened' }),
          jsx('ol', {
            children: data.steps.map((step, index) =>
              jsxs('li', {
                className: step.errors ? 'bad' : '',
                children: [
                  jsx('time', { children: clockAt(step.at) }),
                  jsx('span', { children: words(step.tool) }),
                  step.calls > 1 ? jsx('small', { children: `×${count(step.calls)}` }) : null,
                  step.errors ? jsx('small', { className: 'bad', children: step.errors === 1 ? '1 mistake' : `${count(step.errors)} mistakes` }) : null
                ]
              }, index)
            )
          }),
          data.more ? jsx('p', { className: 'cs-bm-note', children: `${count(data.more)} more` }) : null
        ]
      }),
      errors.length
        ? jsxs('table', {
            className: 'cs-bm-kv',
            children: [
              jsx('caption', { className: 'cs-bm-label', children: 'Mistakes' }),
              jsx('tbody', { children: errors.map(([tool, made]) => jsxs('tr', { children: [jsx('th', { scope: 'row', children: tool }), jsx('td', { children: count(made) })] }, tool)) })
            ]
          })
        : null
    ]
  })
}
