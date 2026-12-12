import { jsx } from '#sdk'
import { STATES } from '#pages/benchmark/numbers.js'

export function batchState(batch) {
  const finished = batch.runs.filter(run => run.state === 'finished').length

  return {
    state: batch.state === 'finished' && finished < batch.runs.length ? 'incomplete' : batch.state,
    told: batch.state === 'running' ? 'Running' : batch.state === 'stopped' ? STATES.stopped : `${finished} of ${batch.runs.length} finished`
  }
}

export function BatchState({ batch }) {
  const { state, told } = batchState(batch)

  return jsx('span', { className: 'cs-bm-state', 'data-state': state, children: told })
}
