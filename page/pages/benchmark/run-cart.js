// One model's cartridge on the Benchmark page: its game's cover once its run has ended, else where the run is.
import { jsx, jsxs, useQuery } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_COVER } from '#app/rpc.js'
import { modelName, ProviderMark } from '#pages/build/index.js'
import { CartridgeButton } from '#pages/games/index.js'
import { STATES } from './numbers.js'

/** The cover of a run that made a game (`benchmark_cover`), kept once read: an ended run's files no longer change. */
export function useCover({ target, store, batch, folder, enabled }) {
  const cover = useQuery({
    enabled,
    queryKey: [ID, 'benchmarkCover', target.key, store, batch, folder],
    queryFn: () => target.call(RPC_BENCHMARK_COVER, { store, batch, run: folder }),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })

  return cover.data?.ok ? cover.data.cover : null
}

/** A name for each run of a batch that no other run of it shares. Each starts as the model's short name; runs whose
 *  names meet move on together to the whole model id, then with the provider's name, then with the provider's own id,
 *  and last with their place in the batch, until no two are alike. Keyed by run folder. */
export function runLabels(runs, catalog) {
  const provider = run => catalog.providers.find(item => item.slug === run.provider)?.name ?? run.provider
  const forms = [
    run => modelName(run.model).name,
    run => run.model,
    run => `${run.model} · ${provider(run)}`,
    run => `${run.model} · ${run.provider}`,
    run => `${run.model} · ${run.provider} · ${run.place}`
  ]
  const level = new Map(runs.map(run => [run.folder, 0]))
  const label = run => forms[level.get(run.folder)](run)
  const shared = () => runs.filter(run => level.get(run.folder) < forms.length - 1 && runs.some(other => other !== run && label(other) === label(run)))

  for (let again = shared(); again.length; again = shared()) {
    again.forEach(run => level.set(run.folder, level.get(run.folder) + 1))
  }

  return new Map(runs.map(run => [run.folder, label(run)]))
}

export function RunCart({ target, store, batch, run, label, onClick }) {
  const made = Boolean(run.game?.made)
  const cover = useCover({ target, store, batch, folder: run.folder, enabled: Boolean(run.result && made) })
  const waits = run.state === 'running' || run.state === 'waiting'

  return jsx(CartridgeButton, {
    className: made || run.state === 'running' ? '' : 'ghost',
    image: made && cover ? { thumb: cover, cover: true } : null,
    label,
    onClick,
    title: made ? (run.game.title ?? label) : waits ? STATES[run.state] : 'No game'
  })
}

/** The run's name in its batch (`runLabels`) with its provider under it. `catalog` names the providers Hermes lists
 *  now (catalog.js). */
export function RunName({ run, label, catalog, marks }) {
  const provider = catalog.providers.find(item => item.slug === run.provider)

  return [
    jsx('b', { className: 'cs-bm-model', title: run.model, children: label }, 'name'),
    jsxs('span', {
      className: 'cs-bm-by',
      children: [jsx(ProviderMark, { className: 'cs-bm-chip-mark', letters: marks.get(run.provider) ?? run.provider.slice(0, 1).toUpperCase(), slug: run.provider }), provider?.name ?? run.provider]
    }, 'by')
  ]
}

export const RunState = ({ run }) => jsx('span', { className: 'cs-bm-state', 'data-state': run.state, children: STATES[run.state] ?? run.state })
