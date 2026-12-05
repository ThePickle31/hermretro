// One model's cartridge on the Benchmark page: its game's cover once its run has ended, else where the run is.
import { jsx, jsxs, useQuery } from '#sdk'
import { ID } from '#app/ids.js'
import { RPC_BENCHMARK_COVER } from '#app/rpc.js'
import { modelName, ProviderMark } from '#pages/build/index.js'
import { CartridgeButton } from '#pages/games/index.js'
import { STATES } from './numbers.js'

/** The cover of a run that made a game (`benchmark_cover`), asked once: an ended run's files no longer change. */
function useCover({ target, store, batch, run }) {
  const cover = useQuery({
    enabled: Boolean(run.result && run.game?.made),
    queryKey: [ID, 'benchmarkCover', target.key, store, batch, run.folder],
    queryFn: () => target.call(RPC_BENCHMARK_COVER, { store, batch, run: run.folder }),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })

  return cover.data?.ok ? cover.data.cover : null
}

/** A name for each run of a batch that no other run of it shares: the model's short name, then its whole id when
 *  two models shorten alike, then the provider when the same model runs through two. Keyed by run folder. */
export function runLabels(runs, catalog) {
  const provider = run => catalog.providers.find(item => item.slug === run.provider)?.name ?? run.provider
  const unique = (name, of) => runs.filter(other => of(other) === name).length === 1
  const short = run => modelName(run.model).name

  return new Map(runs.map(run => [
    run.folder,
    unique(short(run), short) ? short(run) : unique(run.model, other => other.model) ? run.model : `${run.model} · ${provider(run)}`
  ]))
}

export function RunCart({ target, store, batch, run, label, onClick }) {
  const cover = useCover({ target, store, batch, run })
  const made = Boolean(run.game?.made)
  const waits = run.state === 'running' || run.state === 'waiting'

  return jsx(CartridgeButton, {
    className: made || run.state === 'running' ? '' : 'ghost',
    image: cover ? { thumb: cover, cover: true } : null,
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
