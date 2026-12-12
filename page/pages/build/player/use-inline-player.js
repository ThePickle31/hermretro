import { useCallback, useContext, useEffect, useValue } from '#sdk'
import { StudioPlayerTarget } from '#app/player/query.js'
import { BUILD_PRESENTED } from '#app/player/inline-visit.js'
import { buildRuntime } from '#pages/build/chat/store.js'
import { canPlayInBuild } from './play-card.js'
import { bindPlaytest } from './use-playtest.js'

export function useInlinePlayer({ state, mountedGame, leave }, game, chat, visible) {
  const gameId = game?.id
  const { key: target } = useContext(StudioPlayerTarget)
  const mounted = useValue(mountedGame)
  const onFrame = useCallback(frame => mountedGame.set(frame ? gameId : null), [mountedGame, gameId])
  const { openFor, since, capture } = useValue(state)
  const selectedAt = useValue(since)
  const presentations = useValue(BUILD_PRESENTED)
  const event = presentations[gameId]
  const fromHistory = event?.fromHistory ? event : null

  useEffect(() => { void capture() }, [capture, fromHistory])

  useEffect(() => {
    if (!gameId || chat?.busy || chat?.opening) {
      return
    }
    const current = state.get()
    const unseen = event && event.seq > (current.seen[gameId]?.seq ?? 0)
    const newConversation = current.startedChat && [event?.sessionId, event?.conversationId]
      .some(id => id === current.startedChat || buildRuntime.get(id) === current.startedChat)
    const afterSelection = Number.isFinite(event?.t)
      ? typeof selectedAt === 'number' && event.t > selectedAt
      : !fromHistory && selectedAt !== undefined
    if (current.since === since && unseen && (newConversation || afterSelection)) {
      state.set({ ...current, openFor: gameId, seen: presentations })
    }
  }, [state, gameId, presentations, event, fromHistory, since, selectedAt, chat?.busy, chat?.opening])

  const playerReady = selectedAt !== undefined
  const idle = visible && !chat?.busy && !chat?.opening && !chat?.missing && !chat?.failure
  const playerOpen = Boolean(playerReady && idle && gameId && openFor === gameId
    && canPlayInBuild(game, mounted === gameId))

  return {
    playerOpen,
    onBound: stored => bindPlaytest(target, gameId, stored),
    onFrame,
    onPlay: () => gameId && state.set({ ...state.get(), openFor: gameId }),
    onClosePlayer: () => leave(() => state.set({ ...state.get(), openFor: null, seen: BUILD_PRESENTED.get() }))
  }
}
