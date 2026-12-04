import { useQuery, useState } from '#sdk'
import { readGamesShelf } from './backend.js'
import { DEMO_GAME, DEMO_ID, ID } from './ids.js'

export function useGamesShelf({ enabled, showingGames, usingShelf, gamesProfile, metadataScope, readMetadata, selectedId }) {
  const key = [ID, 'games', gamesProfile, metadataScope]
  const scope = JSON.stringify(key)
  // The seed can survive an unanswered status read, without changing the mounted player's selection.
  const [seed, setSeed] = useState(null)
  if (seed && enabled && (seed.scope !== scope || seed.id !== selectedId)) {
    setSeed(null)
  }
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
    queryFn: query => readMetadata(query, request => readGamesShelf(request, { catalog: true }))
  })
  // The two reads list the same games in the same order, so either shows at once while the other is read.
  const games = useQuery({
    ...rules(usingShelf && !showingGames),
    queryKey: key,
    queryFn: query => readMetadata(query, readGamesShelf),
    placeholderData: () => catalog.data
  })
  const shown = !catalog.data && games.data ? { ...catalog, data: games.data } : catalog

  const gameList = Array.isArray(games.data?.games) ? games.data.games : []
  const sample = (games.data ?? catalog.data)?.demo
  const demo = { ...DEMO_GAME, ...(sample && typeof sample === 'object' ? sample : {}), id: DEMO_ID }

  const catalogPick = seed?.scope === scope && seed.id === selectedId
    ? catalog.data?.games.find(item => item.id === selectedId)
    : null
  const seedPlay = id => setSeed({ id, scope })

  return { games, demo, gameList, shelf: showingGames ? shown : games, catalogPick, seedPlay }
}
