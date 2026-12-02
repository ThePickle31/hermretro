import { useQuery, useQueryClient } from '#sdk'
import { readGamesShelf } from './backend.js'
import { ID } from './ids.js'
import { useRemovedGames } from './removed-games.js'

export function useGamesShelf({ enabled, showingGames, usingShelf, viaProfile, target }) {
  const queryClient = useQueryClient()
  const key = [ID, 'games', viaProfile, target?.connectionId ?? null, target?.profile ?? null]
  const allowFirst = useRemovedGames()
  const cold = enabled && showingGames && allowFirst && !queryClient.getQueryData?.(key)
  const first = useQuery({
    queryKey: [...key, 'first'],
    enabled: query => cold && query.state.status === 'pending',
    queryFn: async query => {
      const { signal } = query
      const data = await readGamesShelf({ first: true, target, query })

      // Small shelves and older backends already answered the whole request. Prefer a complete read in the cache
      // if Build started it before the Games page mounted.
      if (!signal.aborted && data.partial !== true && queryClient.getQueryState?.(key)?.fetchStatus !== 'fetching') {
        queryClient.setQueryData(key, current => current ?? data)
      }
      return data
    },
    refetchOnWindowFocus: false,
    retry: false
  })
  const games = useQuery({
    queryKey: key,
    queryFn: query => readGamesShelf({ target, query }),
    enabled: enabled && usingShelf && (!cold || Boolean(first.data) || first.isError),
    refetchInterval: usingShelf ? 30_000 : false,
    refetchOnWindowFocus: usingShelf,
    staleTime: 2_000,
    retry: false
  })
  const shelf = cold && !games.data && first.data?.games.length ? { ...games, data: first.data } : games
  const partial = allowFirst && !games.data && first.data?.partial === true ? first.data : null

  return { games, shelf, partial }
}
