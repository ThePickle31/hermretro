import {
  host,
  jsx,
  jsxs,
  ScrollArea,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useQueryClient,
  useRef,
  useState,
  useValue
} from '#sdk'
import { ART_DATA } from '#shared/art/index.js'
import { remember, stored } from '#shared/storage.js'
import { claimLive } from '#shared/player/live.js'
import { Footer } from '#shared/ui/page.js'
import { usePageArt } from './art.js'
import { callStudio, PlayerRouteConfirmed, useBackend } from './backend.js'
import { BackgroundLayer } from './background-layer.js'
import { lendGo, studioChat } from './chat-insert.js'
import { flagsOn } from './flags.js'
import { AGENT_SETTINGS_HREF, ID } from './ids.js'
import { StudioNav } from './nav.js'
import { NotRunning } from './not-running.js'
import { OptionsMenu } from './options/menu/options-menu.js'
import { PageView } from './page-view.js'
import { usePlayerContinuity } from './player/continuity.js'
import { createBuildPlayerVisit } from './player/inline-visit.js'
import { PlayerRequestsAllowed, StudioPlayerTarget } from './player/query.js'
import { PlayerAway, PlayerStage } from './player/stage.js'
import { useStudioEmulator } from './player/use-studio-emulator.js'
import { useSendPrompt } from './prompt-block.js'
import { pageById, visiblePages } from './registry.js'
import { ResetRun } from './reset/reset-run.js'
import { useReset } from './reset/use-reset.js'
import { activeVisit, currentRouting, setAmbientStudio } from './routing.js'
import { DEVICE_CLI_PROMPT } from './setup/hardware-steps.js'
import {
  computeSteps,
  FirstRunScreen,
  RepairBanner,
  useClaudeSignIn,
  useFirstRun,
  useInstall,
  useSetupMemory
} from './setup/index.js'
import { useInstallVerification } from './setup/use-install-verification.js'
import { refreshStudio } from './studio-refresh.js'
import { PageStyle } from './style.js'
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
  const flow = useFirstRun(ctx)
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
  const [navigation, setNavigation] = useState(() => {
    const page = stored(ctx, 'page', 'build')

    return pageVisit(pageById(page) ? page : 'build', 0)
  })
  const requestedPage = navigation.page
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
  // A flag can hide the remembered page on startup, or the current one while it is open.
  // Give Build its player and selection together, including on the very first fallback render.
  const active = useMemo(() => page === requestedPage ? navigation : pageVisit(page, navigation.visit + 1), [page, requestedPage, navigation])
  useLayoutEffect(() => {
    if (running && active !== navigation) {
      setNavigation(current => current === navigation ? active : current)
    }
  }, [running, active, navigation])
  const { buildSelection, buildPending, buildPlayer, visit } = active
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
  const hardwareOn = Boolean(status.data?.hardware_enabled)

  // Initial answers have arrived; only changes after this are worth announcing.
  const settled = running && (Boolean(doctor.data) || doctor.isError)
  const gated = flow.state !== 'ready' && !flow.reconciling

  const toolchainStep = steps.find(step => step.id === 'toolchain')
  const wantInstall = running && toolchainStep?.state === 'todo'
  const studioActive = flow.state === 'ready' && running
  const install = useInstall({ ctx, enabled: studioActive, polling: studioActive && wantInstall })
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
  useInstallVerification({ doctor, install, setPolling, studioActive, toolchainStep })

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

  const continuity = usePlayerContinuity({ backend, canOpenPlayer, status, page, buildPlayer })
  const { pageLive, frameRef, readMetadata, retainingBuild, actionsReady, canUseBackend, canHandoff, canMovePlayer } = continuity
  const [optionsOpen, setOptionsOpen] = useState(false)
  const optionsFor = String(useValue(activeVisit).id)
  const reset = useReset(ctx)
  const claudeSignIn = useClaudeSignIn({ canUseBackend, ready: actionsReady, scope: continuity.metadataScope, onSignedIn: refresh })
  const deviceSoftware = useSendPrompt(ctx, DEVICE_CLI_PROMPT, studioChat(status.data?.doctorTarget?.route ?? null, canOpenPlayer))

  const emulator = useStudioEmulator({
    ...continuity,
    canOpenPlayer,
    ctx,
    gated,
    go,
    isCurrentGateway,
    optionsOpen,
    page,
    running
  })
  const retainingPage = retainingBuild || (!running && emulator.playerVisible)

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
    games: emulator.shelf,
    gameList: emulator.gameList,
    libraryError: emulator.libraryError,
    gamesChanged: () => void queryClient.invalidateQueries({ queryKey: [ID, 'games'] }),
    play: emulator.play,
    // the one player, kept by the shell so it survives page switches (the Emulator page shows it)
    player: {
      game: emulator.game,
      gameError: emulator.gameError,
      query: emulator.player,
      focused: emulator.bridge.focused,
      rebuilt: emulator.rebuilt,
      capturesOpen: emulator.capturesOpen,
      ask: emulator.ask,
      fullScreen: () => void emulator.stageRef.current?.requestFullscreen?.()?.catch?.(() => {}),
      later: () => emulator.setDismissed(emulator.currentBuild),
      reload: () => emulator.setEmu(current => ({ id: emulator.game.id, reload: current.reload + 1 })),
      refresh: () => {
        refresh()
        emulator.setEmu(current => ({ id: current.id, reload: current.reload + 1 }))
      },
      toggleCaptures: () => emulator.setCapturesOpen(open => !open)
    }
  }

  const showPage = !gated && (running || retainingPage)
  const statusPanel = running ? null : jsx(NotRunning, { backend, gateway, onRefresh: refresh, refreshing, status }, 'off')
  const body = showPage
    ? jsx(StudioPlayerTarget.Provider, {
        value: { key: continuity.playerTarget, actionsReady, canUseBackend },
        children: jsx(PageView, { page: currentPage, shell }, page)
      }, 'page')
    : gated ? jsx(FirstRunScreen, { flow, ctx }, 'first-run') : statusPanel

  const pad = gated ? 'cs-fr-pad' : showPage ? (currentPage.pad ?? null) : null
  // After onboarding a broken game step is a banner, not the onboarding again.
  const broken = running && settled && !gated ? steps.find(step => !step.hardware && !step.complete) : null
  // The player stays mounted (hidden and paused) while another page is shown, so the game is not reloaded.
  // Beside the chat instead: the Emulator page says so; other pages drop the hidden frame.
  const playerOver = showPage && currentPage.OverPlayer ? jsx(currentPage.OverPlayer, { shell }, 'over') : null
  const stage =
    emulator.showPlayerStage || emulator.frameKey
      ? pageLive
        ? jsx(PlayerStage, { ctx, frameKey: emulator.frameKey, frameRef, game: emulator.game, gameError: emulator.gameError, onLoad: emulator.onFrameLoad, player: emulator.player, ready: emulator.bridge.frame.ready, stageRef: emulator.stageRef, visible: emulator.playerVisible, over: playerOver }, 'player')
        : emulator.onEmulator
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
                nav: { page, playing: Boolean(stage && emulator.game && emulator.player.data?.url) },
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
              !gated && optionsOpen ? jsx(OptionsMenu, { ctx, onClose: () => setOptionsOpen(false), studio: { games: emulator.gameList, read: readMetadata, ready: actionsReady, scope: continuity.metadataScope, status: status.data, statusKey, steps, updateSetup: update, deviceSoftware, reset } }, optionsFor) : null,
              broken ? jsx(RepairBanner, { step: broken, profile: status.data?.profile, signIn: claudeSignIn }, 'repair') : null,
              body,
              gated ? null : stage,
              !gated && pad && canHandoff && emulator.selected && currentPage.BelowPlayer ? jsx(currentPage.BelowPlayer, { shell, canMovePlayer }, 'side') : null,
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
