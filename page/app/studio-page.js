// The page: which screen is shown, and the data every screen shares (`shell`, handed to each page's Page).
// The pages themselves come from the registry (app/registry.js, page/pages/index.js).
import {
  Button,
  Codicon,
  host,
  jsx,
  jsxs,
  ScrollArea,
  useCallback,
  useEffect,
  useQuery,
  useQueryClient,
  useRef,
  useState
} from '#sdk'
import { ART_DATA } from '#shared/art/index.js'
import {
  doctorQueryOptions, DOCTOR_QUERY, PlayerRouteConfirmed, readGamesShelf, STATUS_QUERY,
  studioError, studioPlayerRequest, useBackend
} from './backend.js'
import { lendGo } from './chat-insert.js'
import { useGameImage } from './game-image.js'
import { DEMO_GAME, DEMO_ID, ID } from './ids.js'
import { currentRouting, forgetRoute } from './routing.js'
import {
  computeSteps,
  createBuildPlayerVisit,
  ONBOARD_STAGES,
  OnboardHeader,
  Onboarding,
  STEP_SHORT,
  toolchainStateKnown,
  useInstall,
  useSetupMemory
} from '#pages/index.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { annotateGame, askAboutGame } from './player/capture.js'
import { buildStatusUnsupported, readGameBuildStatus } from './player/build-status.js'
import { useTitleScreen } from './player/title-screen.js'
import { claimLive, releaseLive } from '#shared/player/live.js'
import { EMULATOR_GAME, pickedGame, useMountedGame, usePlayerContinuity } from './player/continuity.js'
import { playableUpdate, PlayerAway, PlayerStage } from './player/stage.js'
import { PlayerRequestsAllowed, StudioPlayerTarget, usePlayerQuery } from './player/query.js'
import { PageStyle } from './style.js'
import { Footer } from '#shared/ui/page.js'
import { StudioNav } from './nav.js'
import { NotRunning } from './not-running.js'
import { BackgroundLayer } from './background-layer.js'
import { PageView } from './page-view.js'
import { useRemovedGames } from './removed-games.js'
import { flagsOn } from './flags.js'
import { pageById, visiblePages } from './registry.js'
import { UpdateChip } from './update/chip.js'
import { UpdateCard } from './update/update-card.js'
import { UpdateDialog } from './update/update-dialog.js'
import { usePluginUpdate } from './update/use-update.js'

function pageVisit(page, visit, selection = null) {
  const build = page === 'build'
  return {
    page, visit,
    buildSelection: build ? selection : null,
    buildPending: [],
    buildPlayer: build ? createBuildPlayerVisit() : null
  }
}

export function StudioPage({ ctx }) {
  const [polling, setPolling] = useState({ fast: true, pollDoctor: false })
  const backendState = useBackend(polling)

  return jsx(PlayerRequestsAllowed.Provider, {
    value: backendState.backend === 'ok',
    children: jsx(PlayerRouteConfirmed.Provider, { value: backendState.canOpenPlayer, children: jsx(StudioContents, { ctx, backendState, setPolling }) })
  })
}

function StudioContents({ ctx, backendState, setPolling }) {
  const queryClient = useQueryClient()
  const [memory, update] = useSetupMemory(ctx)
  // Build's selection and player survive a backend outage that unmounts the page.
  const [{ page: requestedPage, buildSelection, buildPending, buildPlayer, visit }, setNavigation] = useState(() => {
    let stored = 'build'

    try {
      stored = ctx.storage.get('page', 'build')
    } catch {
      // use the default
    }
    return pageVisit(pageById(stored) ? stored : 'build', 0)
  })
  // Late asynchronous actions from a previous visit must not change the new selection.
  const changeBuildVisit = useCallback(change => {
    setNavigation(current => (current.page === 'build' && current.visit === visit ? change(current) : current))
  }, [visit])
  const selectBuild = useCallback(selection => {
    changeBuildVisit(current => (current.buildSelection === selection ? current : { ...current, buildSelection: selection }))
  }, [changeBuildVisit])
  const changeBuildPending = change => {
    changeBuildVisit(current => ({ ...current, buildPending: change(current.buildPending) }))
  }
  // Step the user chose to look at; null follows the first incomplete step.
  const [pinned, setPinned] = useState(null)
  const { backend, canOpenPlayer, doctor, gateway, isCurrentGateway, status } = backendState
  const refreshing = status.isFetching || doctor.isFetching

  const running = backend === 'ok'
  const steps = computeSteps({ backend, doctor, memory, status })
  const auto = running ? (steps.find(step => !step.complete) ?? null) : null
  // The game steps are done and the Chromatic ones are next: ask whether there is a Chromatic
  // before showing them, so people without one go straight to making games.
  const choosing = Boolean(auto?.hardware) && !memory.hardwareWanted && !memory.hardwareSkipped
  const autoId = !running ? 'not-running' : !auto ? 'ready' : choosing ? 'choice' : auto.id
  const pinnedStep = running ? (steps.find(step => step.id === pinned) ?? null) : null
  const shown = pinnedStep ?? (choosing ? null : auto)
  const viaProfile = running ? (status.data.via_profile ?? null) : null
  // The app itself is on the hermretro profile: Build chats and prompts use its own connection.
  // Only an answer changes it: one failed poll must not swap a running Build chat for the repair panel.
  if (running) {
    currentRouting().ambientStudio = !viaProfile && Boolean(status.data.profile?.is_studio)
  }
  // The pages and tabs the feature flags that are on show (app/flags.js). A page they hide is never on screen: the
  // remembered page opens the first one instead (and stays remembered for its flag), and go() to it does nothing.
  // The flags come from the last answer fetched (the cached one at first): one replayed from another chat's cache while
  // it refetches may be old.
  const fetchedFlags = useRef(null)
  if (fetchedFlags.current === null || (status.data && !status.isFetching)) {
    fetchedFlags.current = flagsOn(status.data)
  }
  const pages = visiblePages(fetchedFlags.current)
  const currentPage = pages.find(item => item.id === requestedPage) ?? pages[0]
  const page = currentPage.id
  if (running && page !== requestedPage) {
    setNavigation(current => (current.page === requestedPage ? pageVisit(page, current.visit + 1) : current))
  }
  const hardwareOn = Boolean(status.data?.hardware_enabled)
  const emulatorOnly = Boolean(memory.hardwareSkipped) && !hardwareOn
  const gameReady = running && steps.filter(step => !step.hardware).every(step => step.complete)

  // Initial answers have arrived; only changes after this are worth announcing.
  const settled = running && (Boolean(doctor.data) || doctor.isError)
  const lastAuto = useRef(autoId)
  const wasSettled = useRef(false)
  const stepsRef = useRef(steps)

  stepsRef.current = steps

  // A step was completed: leave any reviewed page and move on to the next one.
  useEffect(() => {
    const before = lastAuto.current

    lastAuto.current = autoId

    if (before === autoId) {
      return
    }

    setPinned(null)

    const finished = stepsRef.current.find(step => step.id === before)

    if (wasSettled.current && finished?.state === 'done') {
      host.notify({ kind: 'success', message: `${finished.title}: done` })
    }
  }, [autoId])

  useEffect(() => {
    wasSettled.current = settled
  }, [settled])

  // First-run onboarding: until the game tools are in and the user has chosen how to play, the page
  // shows only the guided setup. A setup finished before onboarding existed skips it.
  const priorSetup = Boolean(memory.hardwareSkipped || memory.hardwareWanted || memory.firmwareDone || memory.devmodeDone)
  const legacyReady =
    settled && !memory.onboardStarted && (gameReady || priorSetup || Boolean(status.data?.profile?.is_studio && toolchainStateKnown(status, doctor)))
  const onboarding = running && !memory.onboarded && !legacyReady
  const onboardScreen = !onboarding
    ? null
    : !settled
      ? 'checking'
      : !memory.onboardStarted
        ? 'welcome'
        : !gameReady
          ? 'install'
          : !memory.hardwareSkipped && !memory.hardwareWanted
            ? 'chromatic'
            : 'make'

  useEffect(() => {
    if (legacyReady && !memory.onboarded) {
      update({ onboarded: true })
    }
  }, [legacyReady, memory.onboarded])

  const toolchainStep = steps.find(step => step.id === 'toolchain')
  const wantInstall = running && (onboarding || page === 'setup' || toolchainStep?.state === 'todo')
  const install = useInstall({ ctx, enabled: running, polling: wantInstall })
  const installState = install.data?.install?.state ?? null
  // A chat holds the setup lock (the broker says so): the only time the tools check repeats on its own.
  const installElsewhere = Boolean(install.data?.install?.elsewhere)
  const pluginUpdate = usePluginUpdate({
    ctx,
    installing: install.starting || install.busy,
    installError: install.updateBlock,
    confirmInstallIdle: install.confirmIdle,
    running,
    status
  })
  const lastElsewhere = useRef(installElsewhere)
  const finishedAt = install.data?.install?.finished_at ?? null
  // One key per finished run, whether or not this page ever saw it running (a reload near its end).
  const doneRun = installState === 'done' ? `${install.data?.install?.run_id ?? ''}@${finishedAt ?? ''}` : null
  const verifiedRun = useRef(null)
  // When the tools check in flight, and the one whose answer is on screen, were asked (this page's clock).
  const doctorAsked = useRef({ fetching: false, at: 0, answerAt: 0 })

  useEffect(() => {
    const asked = doctorAsked.current

    if (doctor.isFetching && !asked.fetching) {
      asked.at = Date.now()
    } else if (!doctor.isFetching && asked.fetching) {
      asked.answerAt = asked.at
    }

    asked.fetching = Boolean(doctor.isFetching)
  }, [doctor.isFetching])

  // A chat's install ended: read the tools again, once.
  useEffect(() => {
    const wasElsewhere = lastElsewhere.current

    lastElsewhere.current = installElsewhere

    if (wasElsewhere && !installElsewhere) {
      void doctor.refetch?.()
    }
  }, [installElsewhere])

  // The page's install finished: unless the tools check on screen (or in flight) was asked after it finished,
  // check once more for that run, so the step verifies instead of waiting on a check from before the finish.
  useEffect(() => {
    if (!doneRun || verifiedRun.current === doneRun) {
      return
    }

    const finishedMs = Number(finishedAt) * 1000 || 0
    const asked = doctorAsked.current
    const answeredAt = asked.answerAt || Math.max(doctor.dataUpdatedAt ?? 0, doctor.errorUpdatedAt ?? 0)
    const current = doctor.isFetching ? asked.at >= finishedMs : Boolean(doctor.data || doctor.isError) && answeredAt >= finishedMs

    verifiedRun.current = doneRun

    if (!finishedMs || !current) {
      void doctor.refetch?.()
    }
  }, [doneRun, doctor.isFetching])

  const finishOnboarding = () => {
    update({ onboarded: true })
    go('build')
  }

  useEffect(() => {
    const toolchainOpen = toolchainStep && toolchainStep.state !== 'done' && toolchainStep.state !== 'checking'
    const next = {
      fast: autoId !== 'ready',
      // Each check starts an engine worker: never while someone reads the review or waits on the page's own
      // install (its end triggers one check above), only while a chat installs where this page cannot see it.
      pollDoctor: Boolean(toolchainOpen) && installElsewhere
    }

    setPolling(current => (current.fast === next.fast && current.pollDoctor === next.pollDoctor ? current : next))
  }, [autoId, toolchainStep?.state, installElsewhere])

  const go = (id, selection = null) => {
    if (!pages.some(item => item.id === id)) {
      return // hidden by its flag: stay where we are
    }

    setNavigation(current => (id === current.page && selection === null
      ? current
      : pageVisit(id, current.visit + 1, selection)))

    try {
      ctx.storage.set('page', id)
    } catch {
      // remembered for this visit only
    }
  }
  // A game's chat opens here, on Build, while the page is mounted (openGameChat).
  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => lendGo((id, selection) => goRef.current(id, selection)), [])

  const refresh = async () => {
    if (!isCurrentGateway()) return
    const discovery = forgetRoute({ rescan: true })
    const current = () => currentRouting() === discovery
    const backendQuery = query => [STATUS_QUERY[1], DOCTOR_QUERY[1]].includes(query.queryKey[1])
    await queryClient.invalidateQueries({ queryKey: [ID], predicate: backendQuery, refetchType: 'none' })
    if (!current()) return
    const refreshed = await status.refetch?.()
    if (!current()) return
    if (refreshed?.isSuccess && refreshed.data?.ok && refreshed.data.doctorTarget) {
      void queryClient.prefetchQuery(doctorQueryOptions(refreshed.data))
    }
    // Preserve loaded frames. A player that failed while the route was unavailable can now retry.
    const loadedPlayer = query => query.queryKey[1] === 'player' && query.state.status === 'success' && query.state.data?.url
    void queryClient.invalidateQueries({ queryKey: [ID], predicate: query => !backendQuery(query) && !loadedPlayer(query) })
  }

  const pick = id => setPinned(id === autoId ? null : id)
  const setUpDevice = () => {
    update({ hardwareSkipped: false, hardwareWanted: true, onboarded: true })
    setPinned(null)
    go('setup')
  }

  // ── games and the player ──
  const { liveOwner, pageLive, frameRef, buildFrame, playerTarget, gamesProfile, metadataScope, readMetadata, retainingEmulator, retainingBuild, actionsReady, canUseBackend, canHandoff, canMovePlayer } =
    usePlayerContinuity({ backend, canOpenPlayer, status, page, buildPlayer })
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
  const targetedImage = Boolean(current && 'imageVersion' in current)
  const legacyStatus = buildStatusUnsupported(buildStatus.error)
  const legacyAnswer = (current && !targetedImage) || (buildStatus.data?.code === 'NO_GAME' && !buildStatus.data.summary)
  const usingShelf = page === 'games' || page === 'build' || (onEmulator && (legacyStatus || legacyAnswer))
  const games = useQuery({
    queryKey: [ID, 'games', gamesProfile, metadataScope],
    queryFn: query => readMetadata(query, readGamesShelf),
    enabled: actionsReady && Boolean(usingShelf),
    refetchInterval: usingShelf ? 30_000 : false,
    refetchOnWindowFocus: usingShelf,
    staleTime: 2_000,
    retry: false
  })
  useRemovedGames({
    emulator: retainingEmulator ? emu.id : null, inline: retainingBuild ? buildFrame : null,
    refetchBuild: buildStatus.refetch, refetchShelf: games.refetch, isCurrentGateway
  })
  const gameList = Array.isArray(games.data?.games) ? games.data.games : []
  const libraryError = games.isError ? studioError(games.error, 'list your games') : null
  const demo = { ...DEMO_GAME, ...(games.data?.demo && typeof games.data.demo === 'object' ? games.data.demo : {}), id: DEMO_ID }
  const picked = gameList.find(item => item.id === emu.id)
  const unavailable = Array.isArray(games.data?.unavailable) && games.data.unavailable.includes(emu.id)
  const shelfSettled = games.data?.ok === true && !games.isFetching && !games.isError
  // A summary status checks for broker registration and game jobs itself. Older gateways need the shelf's answer.
  const missing = buildStatus.data?.code === 'NO_GAME' && !buildStatus.isFetching && !buildStatus.isError
  const removed = pickedLibraryGame && (running || retainingEmulator) && missing
    && (buildStatus.data.summary === true || (shelfSettled && !picked && !unavailable))
  const selected = removed || emu.id === DEMO_ID || !emu.id
    ? demo
    : current ? { ...picked, ...current } : picked ?? null
  const game = useMountedGame({ frameRef: pageLive ? frameRef : null, target: playerTarget, profile: gamesProfile, selection: emu, game: selected,
    absent: legacyStatus && shelfSettled && !picked && !unavailable })
  const gameError = game ? null : buildStatus.isError ? studioError(buildStatus.error, 'read the game build') : libraryError
  // A picked game gone from the library is forgotten, so a different game made later in its folder (with the same
  // id) is never played here without a new Play.
  useEffect(() => {
    if (removed) {
      setEmu(current => ({ id: null, reload: current.reload }))
      try {
        ctx.storage.set(EMULATOR_GAME, null)
      } catch {
        // for this visit only
      }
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

  const player = usePlayerQuery({
    id: game?.id ?? null,
    reload: emu.reload,
    game: current,
    queryFn: studioPlayerRequest(game?.id, () => Boolean(selected) && canOpenPlayer()),
    enabled: (running || retainingEmulator) && emuOpened && Boolean(game) && pageLive,
    canRequest: actionsReady && Boolean(selected),
    target: playerTarget
  })
  const stageRef = useRef(null)
  const shelfBuild = legacyStatus && !games.isError && games.data?.ok === true ? picked : null
  const currentBuild = playableUpdate(buildStatus.isError ? shelfBuild : current, player.data)
  const rebuilt = Boolean(pageLive && currentBuild && dismissed !== currentBuild)

  const showPlayerStage = running && !onboardScreen && (emuOpened || onEmulator)
  const frameKey = (showPlayerStage || retainingEmulator) && pageLive && game && player.data?.url && !player.isError && !player.data.error
    ? `${playerTarget}:${game.id}:${emu.reload}:${player.data.url}`
    : null
  const playerVisible = Boolean(showPlayerStage || frameKey) && pageLive && onEmulator
  const retainingPage = retainingBuild || (!running && playerVisible)
  const bridge = usePlayerBridge({ ctx, frameKey, frameRef, onAnnotate: data => annotateGame(ctx, game, data, canUseBackend), visible: playerVisible })
  const ask = () => askAboutGame(ctx, game, bridge.snap, canUseBackend)

  const legacyArtwork = (legacyStatus || legacyAnswer) && shelfSettled && !unavailable ? picked : null
  const artwork = targetedImage && !legacyStatus ? (buildStatus.isError ? null : current) : legacyArtwork
  const image = useGameImage(artwork, actionsReady && onEmulator && pageLive)
  const thumbnailGame = actionsReady && onEmulator && pageLive && artwork?.id === game?.id && image && !image.thumb ? artwork?.id : null
  const playing = playerVisible && bridge.frame.ready && !bridge.frame.paused
  const onFrameLoad = useTitleScreen({ ctx, frameKey, frameRef, gameId: thumbnailGame, playing, snap: bridge.snap, canUseBackend })

  const play = id => {
    setEmu(current => ({ id, reload: current.reload + 1 }))
    try {
      ctx.storage.set(EMULATOR_GAME, id)
    } catch {
      // remembered for this visit only
    }
    go('emulator')
  }

  // ── what every page gets ──
  const shell = {
    ctx,
    page,
    go,
    refresh,
    refreshing,
    backend,
    doctor,
    gateway,
    status,
    // the profile the page's own queries go to when it is not the app's (null when it is the app's)
    viaProfile,
    // setup: the steps, where the user is in them, and first-run memory
    steps,
    memory,
    update,
    auto,
    autoId,
    choosing,
    shown,
    pick,
    unpin: () => setPinned(null),
    install,
    // Hermes's update of hermretro: the header chip, and the version row on the Setup page
    pluginUpdate,
    hardwareOn,
    emulatorOnly,
    setUpDevice,
    // games and the Build visit: selection and locally started games not in the library yet
    buildSelection,
    buildPending,
    buildPlayer,
    retainingBuild,
    changeBuildPending,
    selectBuild,
    games,
    gameList,
    libraryError,
    gamesChanged: () => void queryClient.invalidateQueries({ queryKey: [ID, 'games'] }),
    play,
    // the one player, kept by the shell so it survives page switches (the Emulator page shows it)
    player: {
      game,
      gameError,
      query: player,
      focused: bridge.focused,
      rebuilt,
      capturesOpen,
      ask,
      fullScreen: () => void stageRef.current?.requestFullscreen?.()?.catch?.(() => {}),
      later: () => setDismissed(currentBuild),
      reload: () => setEmu(current => ({ id: game.id, reload: current.reload + 1 })),
      refresh: () => {
        refresh()
        setEmu(current => ({ id: current.id, reload: current.reload + 1 }))
      },
      toggleCaptures: () => setCapturesOpen(open => !open)
    }
  }

  // ── body ──
  const showPage = (running && !onboardScreen) || retainingPage
  const statusPanel = running ? null : jsx(NotRunning, { backend, gateway, onRefresh: refresh, refreshing, status }, 'off')
  const body = showPage
    ? jsx(StudioPlayerTarget.Provider, {
        value: { key: playerTarget, actionsReady, canUseBackend },
        children: jsx(PageView, { page: currentPage, shell }, page)
      }, 'page')
    : statusPanel ?? jsx(Onboarding, {
        ctx, doctor, install, onDevice: setUpDevice, onFinish: finishOnboarding, screen: onboardScreen, status, steps, update
      }, 'onboarding')

  // The page's own padding ('flush' or 'build', each without the footer), only once it is shown.
  const pad = showPage ? (currentPage.pad ?? null) : null
  // After onboarding a broken game step is a banner, not the onboarding again.
  const broken = running && settled && !onboardScreen && page !== 'setup' ? steps.find(step => !step.hardware && !step.complete) : null
  // The player stays mounted (hidden and paused) while another page is shown, so the game is not reloaded.
  // Beside the chat instead: the Emulator page says so; other pages drop the hidden frame.
  const stage =
    showPlayerStage || frameKey
      ? pageLive
        ? jsx(PlayerStage, { ctx, frameKey, frameRef, game, gameError, onLoad: onFrameLoad, player, stageRef, visible: playerVisible }, 'player')
        : onEmulator
          ? jsx(PlayerAway, { onBring: () => claimLive('page'), where: 'Playing beside the chat' }, 'player')
          : null
      : null

  return jsx(ScrollArea, {
    className: 'h-full',
    style: { height: '100%' },
    children: jsxs('div', {
      className: 'cs-page',
      'data-page': page,
      style: {
        '--cs-hermes': `url("${ART_DATA.hermes}")`,
        '--cs-cart': `url("${ART_DATA.cart}")`,
        '--cs-fly-body': `url("${ART_DATA.chromBody}")`,
        '--cs-fly-wing': `url("${ART_DATA.chromWing}")`
      },
      children: [
        jsx(PageStyle, {}, 'style'),
        jsx(UpdateCard, { update: pluginUpdate }, 'update-card'),
        jsx(UpdateDialog, { update: pluginUpdate }, 'update-dialog'),
        onboardScreen
          ? jsx(
              OnboardHeader,
              {
                end: pluginUpdate.visible ? jsx(UpdateChip, { update: pluginUpdate }) : null,
                stage: ONBOARD_STAGES.some(([id]) => id === onboardScreen) ? onboardScreen : null
              },
              'nav'
            )
          : jsx(
              StudioNav,
              {
                nav: { page, playing: Boolean(stage && game && player.data?.url), setupPending: running && Boolean(auto) },
                onGo: go,
                pages,
                update: pluginUpdate,
                viaProfile
              },
              'nav'
            ),
        jsxs(
          'div',
          {
            className: pad ? `cs-pad ${pad}` : 'cs-pad',
            children: [
              jsx(BackgroundLayer, {}, 'background'),
              broken
                ? jsxs(
                    'div',
                    {
                      className: 'cs-repair',
                      role: 'status',
                      children: [
                        jsx(Codicon, { name: 'warning', size: 14 }),
                        jsx('span', { children: `${STEP_SHORT[broken.id]} needs attention: ${broken.title.toLowerCase()} again to keep building games.` }),
                        jsx(Button, { onClick: () => go('setup'), size: 'sm', variant: 'outline', children: 'Repair' })
                      ]
                    },
                    'repair'
                  )
                : null,
              body,
              stage,
              pad && canHandoff && selected && currentPage.BelowPlayer ? jsx(currentPage.BelowPlayer, { shell, canMovePlayer }, 'side') : null,
              retainingPage ? statusPanel : null,
              pad ? null : jsx(Footer, { ctx }, 'foot')
            ]
          },
          'pad'
        )
      ]
    })
  })
}
