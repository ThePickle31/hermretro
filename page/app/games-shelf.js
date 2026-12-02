import { useQuery } from '#sdk'
import { readGamesShelf } from './backend.js'
import { DEMO_GAME, DEMO_ID, ID } from './ids.js'
import { useRemovedGames } from './removed-games.js'

export function useGamesShelf({ enabled, showingGames, usingShelf, viaProfile, target }) {
  const key = [ID, 'games', viaProfile, target?.connectionId ?? null, target?.profile ?? null]
  useRemovedGames()
  const rules = active => ({
    enabled: enabled && active,
    refetchInterval: active ? 30_000 : false,
    refetchOnWindowFocus: active,
    staleTime: 2_000,
    retry: false
  })
  const catalog = useQuery({
    ...rules(showingGames),
    queryKey: [...key, 'catalog'],
    queryFn: query => readGamesShelf({ catalog: true, target, query })
  })
  const games = useQuery({
    ...rules(usingShelf && !showingGames),
    queryKey: key,
    queryFn: query => readGamesShelf({ target, query })
  })
  const shown = !catalog.data && games.data ? { ...catalog, data: games.data } : catalog

  const gameList = Array.isArray(games.data?.games) ? games.data.games : []
  const sample = (games.data ?? catalog.data)?.demo
  const demo = { ...DEMO_GAME, ...(sample && typeof sample === 'object' ? sample : {}), id: DEMO_ID }

  return { games, demo, gameList, shelf: showingGames ? shown : games, catalog: catalog.data, scope: JSON.stringify(key) }
}
