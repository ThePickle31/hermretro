// A shelf version identifies one cover decision and title-screen fallback. Only mounted, visible
// cartridges, Play cards and the live player ask for the bytes.
import { host, useEffect, useQuery, useRef, useState, useValue } from '#sdk'
import { callStudio } from './backend.js'
import { ID } from './ids.js'
import { currentRouting } from './routing.js'
import { RPC_GAME_IMAGE } from './rpc.js'

const targets = new Map()
let observer

function observe(node, onVisible) {
  if (typeof IntersectionObserver !== 'function') {
    onVisible(true)
    return undefined
  }

  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      targets.get(entry.target)?.(entry.isIntersecting)
    }
  })
  targets.set(node, onVisible)
  observer.observe(node)

  return () => {
    targets.delete(node)
    observer.unobserve(node)
    if (!targets.size) {
      observer.disconnect()
      observer = null
    }
  }
}

const noProfile = { get: () => null }

export function useGameImage(game, visible) {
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
    refetchInterval: query => visible && query.state.error?.code === 'UNAVAILABLE' ? 30_000 : false,
    retry: (failures, error) => failures < 1 && !['CHANGED', 'NO_GAME', 'INVALID'].includes(error?.code)
  })

  return version ? query.data ?? null : (game ? { thumb: game.thumb, cover: game.cover } : null)
}

export function useVisibleGameImage(game) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const hasVersion = Boolean(game?.imageVersion)

  useEffect(() => {
    if (hasVersion && ref.current) {
      return observe(ref.current, setVisible)
    }
    return undefined
  }, [hasVersion])

  return [ref, useGameImage(game, visible)]
}
