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
    enabled: Boolean(run.result && run.game?.title),
    queryKey: [ID, 'benchmarkCover', target.key, store, batch, run.folder],
    queryFn: () => target.call(RPC_BENCHMARK_COVER, { store, batch, run: run.folder }),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1
  })

  return cover.data?.ok ? cover.data.cover : null
}

export function RunCart({ target, store, batch, run, onClick }) {
  const cover = useCover({ target, store, batch, run })
  const made = Boolean(run.game?.title)
  const waits = run.state === 'running' || run.state === 'waiting'

  return jsx(CartridgeButton, {
    className: made || run.state === 'running' ? '' : 'ghost',
    image: cover ? { thumb: cover, cover: true } : null,
    label: modelName(run.model).name,
    onClick,
    title: made ? run.game.title : waits ? STATES[run.state] : 'No game'
  })
}

/** The model's name with its provider under it. `catalog` names the providers Hermes lists now (catalog.js). */
export function RunName({ run, catalog, marks }) {
  const provider = catalog.providers.find(item => item.slug === run.provider)

  return [
    jsx('b', { className: 'cs-bm-model', children: modelName(run.model).name }, 'name'),
    jsxs('span', {
      className: 'cs-bm-by',
      children: [jsx(ProviderMark, { className: 'cs-bm-chip-mark', letters: marks.get(run.provider) ?? run.provider.slice(0, 1).toUpperCase(), slug: run.provider }), provider?.name ?? run.provider]
    }, 'by')
  ]
}

export const RunState = ({ run }) => jsx('span', { className: 'cs-bm-state', 'data-state': run.state, children: STATES[run.state] ?? run.state })
