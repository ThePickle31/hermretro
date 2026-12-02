// An active frame keeps its URL until an explicit open, handoff, or its ROM goes away.
import { useEffect, useQuery, useState } from '#sdk'
import { ID } from '#app/ids.js'
import { playableUpdate } from './stage.js'

let nextRequest = 0

function unavailable(game, playing) {
  const retained = playing?.buildId && game?.rom

  return Boolean(game) && !game.webExport && !retained
}

export function usePlayerQuery({ scope, id, reload, enabled, game, queryFn, followBuild = false, canRequest = true }) {
  const [loaded, setLoaded] = useState(null)
  const [last, setLast] = useState(() => ({ id, reload, enabled, empty: unavailable(game, null), key: ++nextRequest }))
  const playing = loaded?.key === last.key ? loaded : null
  const empty = unavailable(game, playing)
  const build = followBuild ? playableUpdate(game, playing) : null
  const reopen = last.id !== id || last.reload !== reload || last.enabled !== enabled || last.empty !== empty
    || (build && build !== last.build)
  const request = reopen ? { id, reload, enabled, empty, build, key: ++nextRequest } : last

  if (reopen) {
    setLast(request)
  }

  const player = useQuery({
    queryKey: [ID, 'player', ...(scope ? [scope] : []), id, reload, request.key],
    queryFn,
    enabled: enabled && canRequest,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false
  })
  const { url, buildId, romSha256, builtAt } = player.data ?? {}

  useEffect(() => {
    if (enabled && url) {
      setLoaded({ key: request.key, url, buildId, romSha256, builtAt })
    }
  }, [request.key, enabled, url, buildId, romSha256, builtAt])

  return player
}
