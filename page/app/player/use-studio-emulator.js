import { useEffect, useRef, useState, useQuery } from '#sdk'
import { remember } from '#shared/storage.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, leaveLive, releaseLive } from '#shared/player/live.js'
import { studioError, studioPlayerRequest } from '#app/backend.js'
import { useGameImage } from '#app/game-image.js'
import { useGamesShelf } from '#app/games-shelf.js'
import { DEMO_ID, ID } from '#app/ids.js'
import { useRemovedGames } from '#app/removed-games.js'
import { readGameBuildStatus } from './build-status.js'
import { annotateGame, askAboutGame } from './capture.js'
import { EMULATOR_GAME, pickedGame, useMountedGame } from './continuity.js'
import { usePlayerQuery } from './query.js'
import { playableUpdate } from './stage.js'
import { useTitleScreen } from './title-screen.js'

/** Owns the persistent Studio emulator stage, game selection, live player claim, and bridge state. */
export function useStudioEmulator({
  actionsReady,
  buildFrame,
  canOpenPlayer,
  canUseBackend,
  ctx,
  frameRef,
  gated,
  gamesProfile,
  go,
  isCurrentGateway,
  liveOwner,
  metadataScope,
  optionsOpen,
  page,
  pageLive,
  playerTarget,
  readMetadata,
  retainingBuild,
  retainingEmulator,
  running
}) {
  const onEmulator = page === 'emulator'
  const [emu, setEmu] = useState(() => ({ id: pickedGame(ctx), reload: 0 }))
  const [emuOpened, setEmuOpened] = useState(false)
  const [dismissed, setDismissed] = useState(null)
  const [capturesOpen, setCapturesOpen] = useState(false)
  const pickedLibraryGame = Boolean(emu.id && emu.id !== DEMO_ID)
  const checkPicked = actionsReady && pickedLibraryGame
  const buildStatus = useQuery({
    queryKey: [ID, 'gameBuildStatus', gamesProfile, emu.id, metadataScope],
    queryFn: query => readMetadata(query, request => readGameBuildStatus(request, emu.id)),
    enabled: checkPicked,
    refetchInterval: checkPicked && onEmulator && pageLive ? 5_000 : false,
    refetchOnWindowFocus: onEmulator && pageLive,
    retry: false
  })
  const current = buildStatus.data?.game
  const { games, shelf, demo, gameList, catalogPick, seedPlay } = useGamesShelf({
    enabled: actionsReady,
    showingGames: page === 'games',
    usingShelf: page === 'games' || page === 'build' || optionsOpen,
    gamesProfile,
    metadataScope,
    readMetadata,
    selectedId: emu.id
  })
  useRemovedGames({
    emulator: retainingEmulator ? emu.id : null,
    inline: retainingBuild ? buildFrame : null,
    refetchBuild: buildStatus.refetch,
    refetchShelf: games.refetch,
    isCurrentGateway
  })
  const libraryError = shelf.isError ? studioError(shelf.error, 'list your games') : null
  const picked = gameList.find(item => item.id === emu.id)
  const missing = buildStatus.data?.code === 'NO_GAME' && !buildStatus.isFetching && !buildStatus.isError
  const removed = pickedLibraryGame && (running || retainingEmulator) && missing
  const selected = removed || emu.id === DEMO_ID || !emu.id
    ? demo
    : current ? { ...(catalogPick ?? picked), ...current } : catalogPick ?? picked ?? null
  const game = useMountedGame({ frameRef: pageLive ? frameRef : null, target: playerTarget, profile: gamesProfile, selection: emu, game: selected })
  const gameError = game ? null : buildStatus.isError ? studioError(buildStatus.error, 'read the game build') : libraryError

  // A picked game gone from the library is forgotten, so a different game made later in its folder (with the same
  // id) is never played here without a new Play.
  useEffect(() => {
    if (removed) {
      setEmu(curr => ({ id: null, reload: curr.reload }))
      remember(ctx, EMULATOR_GAME, null)
    }
  }, [removed, emu.id])

  useEffect(() => {
    if (onEmulator && game) {
      setEmuOpened(true)
    }
  }, [onEmulator, game?.id])

  // One game runs at a time. Visiting the Emulator page never takes the game from a tab beside the
  // chat (that would restart a game the user is playing); the page offers "Bring it here" instead and
  // only plays when nothing else does.
  useEffect(() => {
    if (onEmulator && running && liveOwner === null) {
      claimLive('page')
    }
  }, [onEmulator, running, liveOwner])

  useEffect(() => () => releaseLive('page'), [])

  const { player, opened } = usePlayerQuery({
    id: game?.id ?? null,
    reload: emu.reload,
    game: current,
    queryFn: studioPlayerRequest(game?.id, () => Boolean(selected) && canOpenPlayer()),
    enabled: (running || retainingEmulator) && emuOpened && Boolean(game) && pageLive,
    canRequest: actionsReady && Boolean(selected),
    target: playerTarget
  })
  const stageRef = useRef(null)
  const currentBuild = playableUpdate(buildStatus.isError ? null : current, player.data)
  const rebuilt = Boolean(pageLive && currentBuild && dismissed !== currentBuild)

  const showPlayerStage = running && !gated && (emuOpened || onEmulator)
  const frameKey = (showPlayerStage || retainingEmulator) && pageLive && game && player.data?.url && !player.isError && !player.data.error
    ? `${opened}:${player.data.url}`
    : null
  const playerVisible = Boolean(showPlayerStage || frameKey) && pageLive && onEmulator
  const bridge = usePlayerBridge({ ctx, frameKey, frameRef, onAnnotate: data => annotateGame(ctx, game, data, canUseBackend), visible: playerVisible && !optionsOpen })
  const ask = () => askAboutGame(ctx, game, bridge.snap, canUseBackend)

  const artwork = buildStatus.isError ? null : current
  const image = useGameImage(artwork, actionsReady && onEmulator && pageLive)
  const thumbnailGame = actionsReady && onEmulator && pageLive && artwork?.id === game?.id && image && !image.thumb ? artwork?.id : null
  const playing = playerVisible && bridge.frame.ready && !bridge.frame.paused
  const onFrameLoad = useTitleScreen({ ctx, frameKey, frameRef, gameId: thumbnailGame, playing, snap: bridge.snap, canUseBackend })

  // The game played here changes once the frame running the last one kept its save.
  const play = id => {
    leaveLive('page', () => {
      seedPlay(id)
      setEmu(curr => ({ id, reload: curr.reload + 1 }))
      remember(ctx, EMULATOR_GAME, id)
    })
    go('emulator')
  }

  return {
    ask,
    bridge,
    capturesOpen,
    currentBuild,
    frameKey,
    game,
    gameError,
    gameList,
    games,
    libraryError,
    onEmulator,
    onFrameLoad,
    play,
    player,
    playerVisible,
    rebuilt,
    selected,
    setCapturesOpen,
    setDismissed,
    setEmu,
    shelf,
    showPlayerStage,
    stageRef
  }
}
