import {
  host,
  jsx,
  jsxs,
  ScrollArea,
  useCallback,
  useEffect,
  useLayoutEffect,
  useQuery,
  useQueryClient,
  useRef,
  useState,
  useValue
} from '#sdk'
import { ART_DATA } from '#shared/art/index.js'
import { remember, stored } from '#shared/storage.js'
import { usePageArt } from './art.js'
import { callStudio, PlayerRouteConfirmed, studioError, studioPlayerRequest, useBackend } from './backend.js'
import { lendGo, studioChat } from './chat-insert.js'
import { useSendPrompt } from './prompt-block.js'
import { DEVICE_CLI_PROMPT } from './setup/hardware-steps.js'
import { useGameImage } from './game-image.js'
import { useGamesShelf } from './games-shelf.js'
import { AGENT_SETTINGS_HREF, DEMO_ID, ID } from './ids.js'
import { activeVisit, currentRouting, setAmbientStudio } from './routing.js'
import { refreshStudio } from './studio-refresh.js'
import {
  computeSteps,
  FirstRunScreen,
  RepairBanner,
  useClaudeSignIn,
  useFirstRun,
  useInstall,
  useSetupMemory
} from './setup/index.js'
import { createBuildPlayerVisit } from '#pages/index.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { annotateGame, askAboutGame } from './player/capture.js'
import { readGameBuildStatus } from './player/build-status.js'
import { useTitleScreen } from './player/title-screen.js'
import { claimLive, leaveLive, releaseLive } from '#shared/player/live.js'
import { EMULATOR_GAME, pickedGame, useMountedGame, usePlayerContinuity } from './player/continuity.js'
import { playableUpdate, PlayerAway, PlayerStage } from './player/stage.js'
import { PlayerRequestsAllowed, StudioPlayerTarget, usePlayerQuery } from './player/query.js'
import { PageStyle } from './style.js'
import { Footer } from '#shared/ui/page.js'
import { StudioNav } from './nav.js'
import { NotRunning } from './not-running.js'
import { BackgroundLayer } from './background-layer.js'
import { OptionsMenu } from './options/menu/options-menu.js'
import { PageView } from './page-view.js'
import { useRemovedGames } from './removed-games.js'
import { flagsOn } from './flags.js'
import { pageById, visiblePages } from './registry.js'
import { UpdateCard } from './update/update-card.js'
import { UpdateDialog } from './update/update-dialog.js'
import { usePluginUpdate } from './update/use-update.js'
import { ResetRun } from './reset/reset-run.js'
import { useReset } from './reset/use-reset.js'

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
  const flow = useFirstRun()
  const backendState = useBackend({ ...polling, enabled: flow.state === 'ready' || flow.state === 'arrival' })

  return jsx(PlayerRequestsAllowed.Provider, {
    value: backendState.backend === 'ok',
    children: jsx(PlayerRouteConfirmed.Provider, { value: backendState.canOpenPlayer, children: jsx(StudioContents, { ctx, backendState, setPolling, flow }) })
  })
}

function StudioContents({ ctx, backendState, setPolling, flow }) {
  const queryClient = useQueryClient()
  const [memory, update] = useSetupMemory(ctx)
  // Build's selection and player survive a backend outage that unmounts the page.
  const [{ page: requestedPage, buildSelection, buildPending, buildPlayer, visit }, setNavigation] = useState(() => {
    const page = stored(ctx, 'page', 'build')

    return pageVisit(pageById(page) ? page : 'build', 0)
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
  const { backend, canOpenPlayer, doctor, gateway, isCurrentGateway, status, statusKey } = backendState
  const refreshing = status.isFetching || doctor.isFetching

  const running = backend === 'ok'
  const steps = computeSteps({ backend, doctor, memory, status })
  const routing = currentRouting()
  const viaProfile = running ? (status.data.via_profile ?? null) : null
  const isAmbientStudio = running ? (!viaProfile && Boolean(status.data.profile?.is_studio)) : null
  // The app itself is on the hermretro profile: Build chats and prompts use its own connection.
  // Only an answer changes it: one failed poll must not swap a running Build chat for the repair panel.
  useLayoutEffect(() => {
    if (isAmbientStudio !== null) {
      setAmbientStudio(routing, isAmbientStudio)
    }
  }, [routing, isAmbientStudio])
  // The flags come from the last answer fetched: one replayed from another chat's cache while it refetches may be old.
  const fetchedFlags = useRef(null)
  if (fetchedFlags.current === null || (status.data && !status.isFetching)) {
    fetchedFlags.current = flagsOn(status.data)
  }
  const pages = visiblePages(fetchedFlags.current)
  const currentPage = pages.find(item => item.id === requestedPage) ?? pages[0]
  const page = currentPage.id
  useEffect(() => {
    if (running && page !== requestedPage) {
      setNavigation(current => (current.page === requestedPage ? pageVisit(page, current.visit + 1) : current))
    }
  }, [running, page, requestedPage])
  const hardwareOn = Boolean(status.data?.hardware_enabled)

  // Initial answers have arrived; only changes after this are worth announcing.
  const settled = running && (Boolean(doctor.data) || doctor.isError)
  const gated = flow.state !== 'ready' && !flow.reconciling

  const toolchainStep = steps.find(step => step.id === 'toolchain')
  const wantInstall = running && toolchainStep?.state === 'todo'
  const studioActive = flow.state === 'ready' && running
  const install = useInstall({ ctx, enabled: studioActive, polling: studioActive && wantInstall })
  const installState = install.data?.install?.state ?? null
  // A chat holds the setup lock (the broker says so): the only time the tools check repeats on its own.
  const installElsewhere = Boolean(install.data?.install?.elsewhere)
  const pluginUpdate = usePluginUpdate({
    ctx,
    installing: install.starting || install.busy,
    installError: install.updateBlock,
    confirmInstallIdle: install.confirmIdle,
    maintain: flow.request,
    running: studioActive,
    status
  })
  const art = usePageArt(running ? callStudio : null)
  const lastElsewhere = useRef(installElsewhere)
  const finishedAt = install.data?.install?.finished_at ?? null
  // One key per finished run, whether or not this page ever saw it running (a reload near its end).
  const doneRun = studioActive && installState === 'done' ? `${install.data?.install?.run_id ?? ''}@${finishedAt ?? ''}` : null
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

  useEffect(() => {
    const wasElsewhere = lastElsewhere.current

    lastElsewhere.current = installElsewhere

    if (studioActive && wasElsewhere && !installElsewhere) {
      void doctor.refetch?.()
    }
  }, [installElsewhere, studioActive])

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

  useEffect(() => {
    const toolchainOpen = toolchainStep && toolchainStep.state !== 'done' && toolchainStep.state !== 'checking'
    const next = {
      fast: Boolean(toolchainOpen),
      // Each check starts an engine worker: never while someone reads the review or waits on the page's own
      // install (its end triggers one check above), only while a chat installs where this page cannot see it.
      pollDoctor: Boolean(toolchainOpen) && installElsewhere
    }

    setPolling(current => (current.fast === next.fast && current.pollDoctor === next.pollDoctor ? current : next))
  }, [toolchainStep?.state, installElsewhere])

  const go = (id, selection = null) => {
    if (!pages.some(item => item.id === id)) {
      return // hidden by its flag: stay where we are
    }

    const visitPage = () => {
      setNavigation(current => (id === current.page && selection === null
        ? current
        : pageVisit(id, current.visit + 1, selection)))

      remember(ctx, 'page', id)
    }

    // A new visit removes the Build player: after its save.
    if (buildPlayer && (id !== requestedPage || selection !== null)) {
      buildPlayer.leave(visitPage)
    } else {
      visitPage()
    }
  }
  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => lendGo((id, selection) => goRef.current(id, selection)), [])

  // A completed first installation always lands on the existing New Game composer.
  useEffect(() => {
    if (flow.state === 'arrival') {
      goRef.current('build', 'new')
    }
  }, [flow.state])

  const refresh = () => refreshStudio(queryClient, status, isCurrentGateway)

  const setUpDevice = () => {
    update({ hardwareWanted: true })
    host.navigate(AGENT_SETTINGS_HREF)
  }

  const { liveOwner, pageLive, frameRef, buildFrame, playerTarget, gamesProfile, metadataScope, readMetadata, retainingEmulator, retainingBuild, actionsReady, canUseBackend, canHandoff, canMovePlayer } =
    usePlayerContinuity({ backend, canOpenPlayer, status, page, buildPlayer })
  const onEmulator = page === 'emulator'
  const [optionsOpen, setOptionsOpen] = useState(false)
  const optionsFor = String(useValue(activeVisit).id)
  const reset = useReset(ctx)
  const claudeSignIn = useClaudeSignIn({ canUseBackend, ready: actionsReady, scope: metadataScope, onSignedIn: refresh })
  const deviceSoftware = useSendPrompt(ctx, DEVICE_CLI_PROMPT, studioChat(status.data?.doctorTarget?.route ?? null, canOpenPlayer))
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
    enabled: actionsReady, showingGames: page === 'games', usingShelf: page === 'games' || page === 'build' || optionsOpen,
    gamesProfile, metadataScope, readMetadata, selectedId: emu.id
  })
  useRemovedGames({
    emulator: retainingEmulator ? emu.id : null, inline: retainingBuild ? buildFrame : null,
    refetchBuild: buildStatus.refetch, refetchShelf: games.refetch, isCurrentGateway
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
      setEmu(current => ({ id: null, reload: current.reload }))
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
  const retainingPage = retainingBuild || (!running && playerVisible)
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
      setEmu(current => ({ id, reload: current.reload + 1 }))
      remember(ctx, EMULATOR_GAME, id)
    })
    go('emulator')
  }

  const shell = {
    ambientStudio: Boolean(isAmbientStudio),
    ctx,
    page,
    go,
    refresh,
    refreshing,
    backend,
    doctor,
    gateway,
    status,
    viaProfile,
    install,
    pluginUpdate,
    hardwareOn,
    setUpDevice,
    buildSelection,
    buildPending,
    buildPlayer,
    retainingBuild,
    changeBuildPending,
    selectBuild,
    games: shelf,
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

  const showPage = !gated && (running || retainingPage)
  const statusPanel = running ? null : jsx(NotRunning, { backend, gateway, onRefresh: refresh, refreshing, status }, 'off')
  const body = showPage
    ? jsx(StudioPlayerTarget.Provider, {
        value: { key: playerTarget, actionsReady, canUseBackend },
        children: jsx(PageView, { page: currentPage, shell }, page)
      }, 'page')
    : gated ? jsx(FirstRunScreen, { flow }, 'first-run') : statusPanel

  const pad = gated ? 'cs-fr-pad' : showPage ? (currentPage.pad ?? null) : null
  // After onboarding a broken game step is a banner, not the onboarding again.
  const broken = running && settled && !gated ? steps.find(step => !step.hardware && !step.complete) : null
  // The player stays mounted (hidden and paused) while another page is shown, so the game is not reloaded.
  // Beside the chat instead: the Emulator page says so; other pages drop the hidden frame.
  const playerOver = showPage && currentPage.OverPlayer ? jsx(currentPage.OverPlayer, { shell }, 'over') : null
  const stage =
    showPlayerStage || frameKey
      ? pageLive
        ? jsx(PlayerStage, { ctx, frameKey, frameRef, game, gameError, onLoad: onFrameLoad, player, ready: bridge.frame.ready, stageRef, visible: playerVisible, over: playerOver }, 'player')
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
      'data-first-run-handoff': flow.arrived || undefined,
      inert: flow.reconciling || undefined,
      style: {
        visibility: flow.reconciling ? 'hidden' : undefined,
        '--cs-hermes': `url("${ART_DATA.hermes}")`,
        '--cs-cart': art ? `url("${art.cart}")` : undefined
      },
      children: [
        jsx(PageStyle, {}, 'style'),
        !gated && jsx(UpdateCard, { update: pluginUpdate }, 'update-card'),
        !gated && jsx(UpdateDialog, { update: pluginUpdate }, 'update-dialog'),
        jsx(ResetRun, { reset }, 'reset-run'),
        gated ? null : jsx(
              StudioNav,
              {
                nav: { page, playing: Boolean(stage && game && player.data?.url) },
                onGo: id => {
                  setOptionsOpen(false)
                  go(id)
                },
                onRefresh: refresh,
                options: { open: optionsOpen, toggle: () => setOptionsOpen(open => !open) },
                pages,
                update: pluginUpdate,
                viaProfile
              },
              'nav'
            ),
        jsxs(
          'div',
          {
            className: ['cs-pad', pad, !gated && optionsOpen ? 'cs-opt-open' : null].filter(Boolean).join(' '),
            children: [
              jsx(BackgroundLayer, { ctx }, 'background'),
              !gated && optionsOpen ? jsx(OptionsMenu, { ctx, onClose: () => setOptionsOpen(false), studio: { games: gameList, read: readMetadata, ready: actionsReady, scope: metadataScope, status: status.data, statusKey, steps, updateSetup: update, deviceSoftware, reset } }, optionsFor) : null,
              broken ? jsx(RepairBanner, { step: broken, profile: status.data?.profile, signIn: claudeSignIn }, 'repair') : null,
              body,
              gated ? null : stage,
              !gated && pad && canHandoff && selected && currentPage.BelowPlayer ? jsx(currentPage.BelowPlayer, { shell, canMovePlayer }, 'side') : null,
              !gated && retainingPage ? statusPanel : null,
              pad ? null : jsx(Footer, { ctx }, 'foot')
            ]
          },
          'pad'
        )
      ]
    })
  })
}
