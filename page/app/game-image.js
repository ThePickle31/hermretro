// A shelf version identifies one cover decision and title-screen fallback. Only mounted, visible
// cartridges, Play cards and the live player ask for the bytes.
import { host, useQuery, useValue } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { callStudio } from './backend.js'
import { ID } from './ids.js'
import { currentRouting } from './routing.js'
import { RPC_GAME_IMAGE } from './rpc.js'

const noProfile = { get: () => null }

function useGameImageQuery(game, visible) {
  const ambient = useValue(host.state.profile ?? noProfile)
  const profile = currentRouting().selection?.profile ?? ambient
  const version = game?.imageVersion
  const id = game?.id
  const query = useQuery({
    queryKey: [ID, 'gameImage', profile, id, version],
    queryFn: async () => {
      const image = await callStudio(RPC_GAME_IMAGE, { id, version })
      if (image?.ok !== true) {
        throw Object.assign(new Error(image?.error || 'Could not read the game image.'), { code: image?.code })
      }
      return image
    },
    enabled: Boolean(visible && id && version),
    staleTime: Infinity,
    gcTime: 30 * 60_000,
    refetchInterval: query => visible && query.state.error?.code === 'UNAVAILABLE' ? 30_000 : false,
    retry: (failures, error) => failures < 1 && !['CHANGED', 'NO_GAME', 'INVALID'].includes(error?.code)
  })

  return version
    ? { image: query.data ?? null, pending: !query.data && !query.isError }
    : { image: game ? { thumb: game.thumb, cover: game.cover } : null, pending: false }
}

export function useGameImage(game, visible) {
  return useGameImageQuery(game, visible).image
}

export function useVisibleGameImage(game) {
  const [ref, visible] = useOnScreen(Boolean(game?.imageVersion))

  const { image, pending } = useGameImageQuery(game, visible)

  return [ref, image, pending]
}
