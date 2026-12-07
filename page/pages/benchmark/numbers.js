// How a batch's numbers read on the page: a value Hermes did not report is a dash, never zero, and "best" counts
// only the runs that finished with a game and reported that number (a chat that ended without making one is nobody's
// fastest or cheapest).
export const DASH = '—'

export const STATES = {
  waiting: 'Waiting',
  running: 'Working',
  finished: 'Finished',
  incomplete: 'Incomplete',
  failed: 'Failed',
  stopped: 'Stopped',
  not_run: 'Not run',
  interrupted: 'Interrupted'
}

const isNumber = value => typeof value === 'number' && Number.isFinite(value)

export function duration(seconds) {
  if (!isNumber(seconds)) {
    return DASH
  }

  const minutes = Math.round(seconds / 60)

  return seconds < 60 ? `${Math.round(seconds)} s` : minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`
}

export const usd = value => (isNumber(value) ? `$${value.toFixed(2)}` : DASH)

export const count = value => (isNumber(value) ? value.toLocaleString('en-US') : DASH)

/** A token count in a few characters: 1,204, 171k, 31.4M. */
export function compact(value) {
  if (!isNumber(value)) {
    return DASH
  }

  return value < 10_000 ? count(value) : value < 1_000_000 ? `${Math.round(value / 1000)}k` : `${(value / 1_000_000).toFixed(1)}M`
}

/** A batch's name: its saved prompt's, else the start of its text. */
export function batchTitle(batch) {
  const text = String(batch.prompt?.text ?? '').trim().split('\n')[0]

  return batch.prompt?.name || (text.length > 48 ? `${text.slice(0, 47).trimEnd()}…` : text) || batch.id
}

export const batchDate = batch =>
  isNumber(batch.started) ? new Date(batch.started * 1000).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : batch.id

/** What the rows compare, each the lower the better. `of(run)` is the number or undefined. */
export const METRICS = [
  { key: 'time', label: 'Time', of: run => run.result?.seconds, show: duration },
  { key: 'cost', label: 'Cost', of: run => run.result?.cost?.usd, show: usd },
  { key: 'tools', label: 'Tool calls', of: run => run.result?.tool_calls, show: count },
  { key: 'mistakes', label: 'Mistakes', of: run => run.result?.tool_errors, show: count },
  { key: 'builds', label: 'Builds', of: run => run.result?.builds, show: count }
]

const reported = (metric, run) => (isNumber(metric.of(run)) ? metric.of(run) : null)

const standing = run => (run.state === 'finished' && run.game?.made ? 0 : run.game?.made ? 1 : 2)

export const isRanked = run => standing(run) === 0

/** The run with the lowest reported number for `metric` among those that finished with a game, or null. */
export function best(metric, runs) {
  const ranked = runs.filter(run => isRanked(run) && reported(metric, run) !== null)

  return ranked.length ? ranked.reduce((lowest, run) => (metric.of(run) < metric.of(lowest) ? run : lowest)) : null
}

/** How long a metric's bar is for `run`, 0 to 1 of the largest reported value. */
export function share(metric, run, runs) {
  const most = Math.max(0, ...runs.map(other => reported(metric, other) ?? 0))
  const value = reported(metric, run)

  return value === null || most === 0 ? 0 : value / most
}

export function boardOrder(runs, metric, down) {
  const value = run => reported(metric, run)

  return [...runs].sort(
    (first, second) =>
      standing(first) - standing(second) || (value(first) === null) - (value(second) === null) || (down ? value(second) - value(first) : value(first) - value(second))
  )
}

export const soFar = (run, now) =>
  run.state === 'running' ? { ...run, result: { ...run.live, seconds: isNumber(run.started) ? Math.max(0, now / 1000 - run.started) : null } } : run

export function totals(runs) {
  const started = runs.filter(run => !['waiting', 'not_run'].includes(run.state))
  const sum = metric => (started.length && started.every(run => reported(metric, run) !== null) ? started.reduce((total, run) => total + metric.of(run), 0) : null)

  return { finished: runs.filter(run => run.state === 'finished').length, seconds: sum(METRICS[0]), usd: sum(METRICS[1]) }
}

const VERDICTS = [
  { label: 'Fastest', metric: METRICS[0] },
  { label: 'Cheapest to finish', metric: METRICS[1] },
  { label: 'Fewest mistakes', metric: METRICS[3] }
]

/** The verdict tiles a batch has: `[{ label, run, value }]`, none for a number no qualifying run reported. */
export const verdicts = runs =>
  VERDICTS.map(({ label, metric }) => ({ label, run: best(metric, runs), metric }))
    .filter(tile => tile.run)
    .map(({ label, run, metric }) => ({ label, run, value: metric.show(metric.of(run)) }))

/** Every tool any run used, the most used first: `[{ name, counts: [per run, in order] }]`. */
export function toolRows(runs) {
  const names = new Map()

  for (const run of runs) {
    for (const [name, used] of Object.entries(run.result?.tools ?? {})) {
      names.set(name, (names.get(name) ?? 0) + (isNumber(used) ? used : 0))
    }
  }

  return [...names.entries()]
    .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
    .map(([name]) => ({ name, counts: runs.map(run => run.result?.tools?.[name] ?? 0) }))
}
