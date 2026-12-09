// The emulator tab beside the chat.
import { Codicon, host, jsx, jsxs, useEffect, useQuery, useRef, useState, useValue } from '#sdk'
import { callBackend, readGamesShelf } from '#app/backend.js'
import { on } from '#app/events.js'
import { DEMO_GAME, DEMO_ID, ID } from '#app/ids.js'
import { RPC_PLAYER } from '#app/rpc.js'
import { readSideBuildStatus } from '#app/player/build-status.js'
import { usePlayerQuery } from '#app/player/query.js'
import { EmulatorBar } from '#pages/emulator/emulator-bar.js'
import { OverPlayer } from '#pages/emulator/over-player.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { annotateGame, askAboutGame } from '#app/player/capture.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'
import { playableUpdate, PlayerAway, PlayerNotice, PlayerStage } from '#app/player/stage.js'
import { PageStyle } from '#app/style.js'
import { ALWAYS_VISIBLE, BUILD_TICK, PRESENTED, sideKey, sideSurface, sideTabs, WAITING } from './state.js'

const wait = (id, waiting) => WAITING.set({ ...WAITING.get(), [id]: waiting })

/** Open (or bring forward) the emulator tab for one game, beside the chat. In Hermes's new layout it is a tab of the
 *  tool panel, which Hermes shows only beside a chat: the tab takes the game once it is on screen. In the classic
 *  layout it is a column of its own, on screen at once. */
export function openSideEmulator(ctx, game) {
  if (!game || typeof host.openWorkspace !== 'function') {
    return false
  }

  const key = sideKey(game.id)
  const surface = sideSurface(game.id)
  const toolPanel = document.documentElement.dataset.shell === 'portal'

  if (toolPanel) {
    wait(game.id, true)
  } else {
    claimLive(surface)
  }

  try {
    const close = host.openWorkspace(key, {
      ...(toolPanel
        ? { surface: 'tool-panel', tabLead: () => jsx(Codicon, { name: 'play', size: 13 }) }
        : { dock: { pane: 'workspace', pos: 'right' } }),
      minWidth: '22rem',
      title: `Emulator · ${game.title}`,
      render: () => jsx(SideEmulator, { ctx, initialGame: game, paneId: `plugin-workspace:${key}` }),
      onClose: () => {
        sideTabs.delete(game.id)
        wait(game.id, false)
        releaseLive(surface)
      }
    })

    sideTabs.set(game.id, typeof close === 'function' ? close : () => {})

    return true
  } catch (error) {
    wait(game.id, false)
    releaseLive(surface)
    console.warn('[hermretro] the emulator could not open beside the chat:', String(error?.message ?? error))

    return false
  }
}

/** Whether the tab's own box is laid out, once measured: Hermes keeps a tool-panel tab mounted but undisplayed off a
 *  chat, which its pane visibility does not say. */
function useOnScreen(ref) {
  const [onScreen, setOnScreen] = useState(typeof ResizeObserver !== 'function')

  useEffect(() => {
    if (typeof ResizeObserver !== 'function') {
      return undefined
    }

    const watch = new ResizeObserver(([entry]) => setOnScreen(entry.contentRect.width > 0))

    watch.observe(ref.current)

    return () => watch.disconnect()
  }, [])

  return onScreen
}

/** The emulator tab beside the chat: the Emulator page's bar and player, sized to the tab. */
function SideEmulator({ ctx, initialGame, paneId }) {
  const gameId = initialGame.id
  const demo = gameId === DEMO_ID
  const surface = sideSurface(gameId)
  const owner = useValue(LIVE_PLAYER)
  const tick = useValue(BUILD_TICK)
  const [paneShown] = useState(() => (typeof host.paneVisibility === 'function' ? host.paneVisibility(paneId) : ALWAYS_VISIBLE))
  const scopeRef = useRef(null)
  const onScreen = useOnScreen(scopeRef)
  const shown = useValue(paneShown) !== false && onScreen
  const waiting = Boolean(useValue(WAITING)[gameId])
  const live = owner === surface
  const checking = live && shown && !demo

  // A visible tab takes the game when it was opened for it, or when nobody is playing (the Studio page was left,
  // another tab closed).
  useEffect(() => {
    if (shown && (waiting || owner === null)) {
      wait(gameId, false)
      claimLive(surface)
    }
  }, [owner, shown, waiting])

  useEffect(() => () => releaseLive(surface), [])

  const buildStatus = useQuery({
    queryKey: [ID, 'gameBuildStatus', 'side', gameId],
    queryFn: () => readSideBuildStatus(gameId),
    enabled: checking,
    refetchInterval: checking ? 5_000 : false,
    staleTime: 2_000,
    retry: false
  })
  const lastCheck = useRef({ checking, tick })
  const gone = buildStatus.data?.code === 'NO_GAME'
  const checkedMissing = buildStatus.data?.summary === true

  // A delete reads the game again at once (the tab also reads it whenever it becomes visible).
  useEffect(() => on('games.removed', removed => removed?.id === gameId && void buildStatus.refetch?.()), [gameId])

  // A game gone from the library closes its tab, unless the shelf lists it as away while a change moves its folder.
  useEffect(() => {
    if (!gone) {
      return undefined
    }
    if (checkedMissing && !buildStatus.isError && !buildStatus.isFetching) {
      sideTabs.get(gameId)?.()
      return undefined
    }
    if (checkedMissing) {
      return undefined
    }

    let stopped = false

    readGamesShelf()
      .then(shelf => {
        const listed = shelf.games.some(item => item?.id === gameId) || (shelf.unavailable ?? []).includes(gameId)

        if (!stopped && !listed) {
          sideTabs.get(gameId)?.()
        }
      })
      .catch(() => {})

    return () => {
      stopped = true
    }
  }, [gone, checkedMissing, buildStatus.isError, buildStatus.isFetching])

  useEffect(() => {
    const previous = lastCheck.current

    lastCheck.current = { checking, tick }

    if (checking && (!previous.checking || tick !== previous.tick)) {
      void buildStatus.refetch?.({ cancelRefetch: previous.checking })
    }
  }, [checking, tick])

  const game = demo
    ? DEMO_GAME
    : buildStatus.data?.game ?? (buildStatus.data?.code === 'NO_GAME' ? { id: gameId, title: initialGame.title } : initialGame)
  const [reload, setReload] = useState(0)
  const [dismissed, setDismissed] = useState(null)
  const [capturesOpen, setCapturesOpen] = useState(false)
  // The agent's latest presentation of this game: a new one loads the newest build directly (it is
  // an explicit "try this now") and shows its note until the user dismisses it.
  const presentation = useValue(PRESENTED)[gameId] ?? null
  const seenSeq = useRef(presentation?.seq ?? 0)
  const [noteHidden, setNoteHidden] = useState(null)

  useEffect(() => {
    const seq = presentation?.seq ?? 0

    if (seq !== seenSeq.current) {
      seenSeq.current = seq
      setDismissed(null)
      setReload(value => value + 1)
    }
  }, [presentation?.seq])

  const note = presentation?.note && noteHidden !== presentation.seq ? presentation.note : null
  const player = usePlayerQuery({
    scope: 'side',
    id: gameId,
    reload,
    game: buildStatus.data?.game,
    queryFn: async () => (await callBackend(RPC_PLAYER, { id: gameId }, 30_000)).data,
    enabled: live
  })
  const frameRef = useRef(null)
  const stageRef = useRef(null)
  const currentBuild = buildStatus.isError ? null : playableUpdate(buildStatus.data?.game, player.data)
  const rebuilt = Boolean(live && currentBuild && dismissed !== currentBuild)
  const frameKey = live && player.data?.url ? `${gameId}:${reload}:${player.data.url}` : null
  const bridge = usePlayerBridge({ ctx, frameKey, frameRef, onAnnotate: data => annotateGame(ctx, game, data), scopeRef, visible: live && shown })
  const hardwareOn = Boolean(buildStatus.data?.device?.hardwareEnabled)

  return jsxs('div', {
    className: 'cs-page cs-side',
    'data-page': 'emulator',
    ref: scopeRef,
    children: [
      jsx(PageStyle, {}, 'style'),
      ...(live
        ? [
            jsx(EmulatorBar, {
              capturesOpen,
              ctx,
              focused: bridge.focused,
              game,
              hardwareOn,
              onAsk: () => askAboutGame(ctx, game, bridge.snap),
              onFull: () => void stageRef.current?.requestFullscreen?.()?.catch?.(() => {}),
              onToggleCaptures: () => setCapturesOpen(open => !open),
              player
            }, 'bar'),
            note
              ? jsxs('div', {
                  className: 'cs-side-note',
                  role: 'note',
                  children: [
                    jsx(Codicon, { name: 'comment', size: 14 }),
                    jsx('span', { className: 'cs-side-note-text', children: note }),
                    jsx('button', {
                      'aria-label': 'Dismiss note',
                      className: 'cs-side-note-x',
                      onClick: () => setNoteHidden(presentation.seq),
                      title: 'Dismiss',
                      type: 'button',
                      children: jsx(Codicon, { name: 'close', size: 12 })
                    })
                  ]
                }, 'note')
              : null,
            jsx(PlayerNotice, { game, onRefresh: () => setReload(value => value + 1), player, refreshing: player.isFetching }, 'notice'),
            jsx(PlayerStage, {
              ctx, frameKey, frameRef, game, player, ready: bridge.frame.ready, stageRef, visible: true,
              over: jsx(OverPlayer, { capturesOpen, game, onLater: () => setDismissed(currentBuild), onReload: () => setReload(value => value + 1), rebuilt }, 'over')
            }, 'player')
          ]
        : [jsx(PlayerAway, { onBring: () => claimLive(surface), where: 'Playing in hermretro' }, 'away')])
    ]
  })
}
