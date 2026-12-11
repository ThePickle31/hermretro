import { jsx, jsxs, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { PlayerRouteConfirmed, studioPlayerRequest } from '#app/backend.js'
import { PlayerRequestsAllowed, StudioPlayerTarget, usePlayerQuery } from '#app/player/query.js'
import { afterSaves, usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'
import { CMD } from '#shared/player/protocol.js'
import { PlayerAway, PlayerNotice, PlayerStage } from '#app/player/stage.js'
import { AnnotateBar, AnnotatePanel } from './annotate-panel.js'
import { sendMarks, useAnnotate } from './annotate.js'
import { BarButton, ControlBar } from './control-bar.js'
import { FoldedPanel, KeyHints, PlaytestPanel } from './playtest-panel.js'
import { usePlayerPrefs } from './prefs.js'
import { askAboutMoment, reportCheck } from './report-flow.js'
import { playerSize } from './scale.js'
import { usePlaytest } from './use-playtest.js'
import { PlanView } from '#pages/build/plan/plan-view.js'

const PANEL_WIDTH = 300
const ASIDE_WIDTH = 220
const FOLD_WIDTH = 34
const STAGE_PAD = 16
const NARROW = 760
const HEIGHT_SHARE = 0.74

function useRoom(ref) {
  const [room, setRoom] = useState({ width: 0, height: typeof window === 'undefined' ? 800 : window.innerHeight })

  useLayoutEffect(() => {
    const element = ref.current

    if (!element) {
      return undefined
    }

    const measure = () => setRoom({ width: element.clientWidth, height: window.innerHeight })
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null

    observer?.observe(element)
    window.addEventListener('resize', measure)
    measure()

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return room
}

function useFullScreen(ref) {
  const [full, setFull] = useState(false)

  useEffect(() => {
    const change = () => setFull(Boolean(ref.current) && document.fullscreenElement === ref.current)

    document.addEventListener('fullscreenchange', change)

    return () => document.removeEventListener('fullscreenchange', change)
  }, [])

  return full
}

export function InlinePlayer({ ctx, game, stored, note, report, build, onClose, onFrame }) {
  const surface = `build:${game.id}`
  const owner = useValue(LIVE_PLAYER)
  const live = owner === surface
  const canOpenPlayer = useContext(PlayerRouteConfirmed)

  // Opening it is the user's (or the agent's) explicit "play now": it takes the game from the Emulator
  // page, not from a tab beside the chat, which offers "Bring it here" instead.
  useEffect(() => {
    if (owner === null || owner === 'page') {
      claimLive(surface)
    }
  }, [owner, surface])

  useEffect(() => () => releaseLive(surface), [surface])

  const [reload, setReload] = useState(0)
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const routeConfirmed = canOpenPlayer()
  const requestsAllowed = useContext(PlayerRequestsAllowed) && routeConfirmed
  const { key: target, canUseBackend } = useContext(StudioPlayerTarget)
  const player = usePlayerQuery({
    scope: 'build',
    id: game.id,
    reload,
    game,
    queryFn: studioPlayerRequest(game.id, canOpenPlayer),
    enabled: live,
    canRequest: routeConfirmed,
    followBuild: true,
    target
  })

  const rootRef = useRef(null)
  const frameRef = useRef(null)
  const setFrame = useCallback(frame => {
    frameRef.current = frame
    onFrame(frame)
  }, [onFrame])
  const screenRef = useRef(null)
  const frameKey = `${target}:${game.id}:${player.data?.buildId ?? player.data?.romSha256}:${reload}`
  // A new frame (rebuilt game, Refresh, or the game coming back from the tab beside the chat) starts over.
  const frameId = live && player.data?.url ? `${frameKey}:${player.data.url}` : null
  const pendingMarks = useRef([])
  useEffect(() => {
    const sameFrame = pendingMarks.current.filter(item => item.frame === frameRef.current)
    pendingMarks.current = requestsAllowed ? [] : sameFrame
    if (requestsAllowed) {
      for (const item of sameFrame) void item.submit()
    }
  }, [frameId, requestsAllowed])

  const bridge = usePlayerBridge({ ctx, frameKey: frameId, frameRef, scopeRef: rootRef, visible: live })
  const annotate = useAnnotate(bridge)
  const playtest = usePlaytest(ctx, game.id, build?.n ?? null, report)
  const { aside } = useContext(PlanView)
  const [panelOpen, setPanelOpen] = useState(() => !aside && (playtest.counts.left > 0 || (prefs.panel && !playtest.counts.complete)))
  const [sending, setSending] = useState(false)
  const room = useRoom(rootRef)
  const full = useFullScreen(screenRef)
  const showPanel = annotate.active || panelOpen
  const beside = Boolean(aside) && !showPanel
  const narrow = !beside && room.width > 0 && room.width < NARROW
  const complete = playtest.counts.complete
  const chosenPanel = useRef(prefs.panel)

  useEffect(() => {
    if (chosenPanel.current !== prefs.panel) {
      chosenPanel.current = prefs.panel
      setPanelOpen(prefs.panel)
    }
  }, [prefs.panel])

  // Ticking the last check folds the panel; the game takes the room.
  useEffect(() => {
    if (complete) {
      setPanelOpen(false)
    }
  }, [complete])

  // While annotating, Esc on the page ends it too (inside the frame the engine handles it).
  useEffect(() => {
    if (!annotate.active) {
      return undefined
    }

    const escape = event => {
      if (event.key === 'Escape' && !event.target?.closest?.('textarea, input')) {
        annotate.cancel()
      }
    }

    window.addEventListener('keydown', escape)

    return () => window.removeEventListener('keydown', escape)
  }, [annotate.active])

  // Each frame loads in the view chosen when it loads; later changes go through commands, so the game
  // keeps running.
  const skins = player.data?.skins ?? []
  const shownFinish = useRef(null)
  const has = id => skins.some(skin => skin.id === id)
  const shown = shownFinish.current?.frame === frameId ? shownFinish.current.id : null
  const finish = has(prefs.finish) ? prefs.finish : (shown ?? player.data?.skin ?? '')
  if (has(finish)) {
    shownFinish.current = { frame: frameId, id: finish }
  }
  const query = useMemo(() => `view=${prefs.view}&color=${finish}`, [frameId])
  const ready = Boolean(player.data?.url) && bridge.frame.ready
  const sync = () => {
    bridge.send(CMD.VIEW, { view: prefs.view })
    bridge.send(CMD.FINISH, { id: finish })
  }

  useEffect(() => {
    if (ready) {
      sync()
    }
  }, [ready, prefs.view, finish])

  const side = beside ? ASIDE_WIDTH : narrow ? 0 : showPanel ? PANEL_WIDTH : FOLD_WIDTH
  const box = full
    ? { width: screen.width, height: screen.height }
    : { width: Math.max(160, room.width - side - 2 * STAGE_PAD), height: Math.max(144, Math.round(room.height * HEIGHT_SHARE)) }
  const size = playerSize(prefs.view, prefs.scale, box)
  useEffect(() => {
    if (beside) {
      rootRef.current?.scrollIntoView?.({ block: 'end' })
    }
  }, [beside, size.height])

  const togglePanel = () => {
    setPanelOpen(!panelOpen)
    setPrefs({ panel: !panelOpen })
  }
  const actions = {
    onAsk: () => void askAboutMoment({ bridge, game, stored, canUseBackend }),
    onAnnotate: annotate.start,
    onShot: () => bridge.press('screenshot')
  }
  const done = async () => {
    const frame = frameRef.current
    if (!frame) return
    setSending(true)

    try {
      await sendMarks({
        bridge, build: build?.n ?? null, game, notes: annotate.notes, stored, canUseBackend,
        sameFrame: () => frameRef.current === frame,
        defer: submit => pendingMarks.current.push({ frame, submit })
      })
    } finally {
      setSending(false)
    }
  }

  const panel = annotate.active
    ? jsx(AnnotatePanel, { annotate, layout: narrow ? 'tabs' : 'side' })
    : panelOpen
      ? jsx(PlaytestPanel, {
          ...actions,
          build: build?.n ?? null,
          layout: narrow ? 'tabs' : 'side',
          note,
          onWrong: item => void reportCheck({ bridge, game, item, playtest, stored, canUseBackend }),
          playtest,
          ready
        })
      : beside
        ? jsxs('div', { className: 'cs-ip-aside', children: [jsx(KeyHints, {}), aside] })
        : narrow
          ? null
          : jsx(FoldedPanel, { counts: playtest.counts, onOpen: togglePanel })

  const bar = annotate.active
    ? jsx(AnnotateBar, { busy: sending, count: annotate.marks.length, onCancel: annotate.cancel, onDone: () => void done(), title: game.title })
    : jsx(ControlBar, {
        ...actions,
        fits: size.fits,
        finish,
        frame: bridge.frame,
        hint: bridge.focused ? 'keys go to the game' : 'click the game to play',
        onClose: () => afterSaves(onClose),
        onFull: () => void screenRef.current?.requestFullscreen?.()?.catch?.(() => {}),
        onMore: id => (id === 'restart' ? bridge.press('restart') : bridge.press('record-video')),
        panelToggle: jsx(BarButton, { icon: 'checklist', label: 'Play-test panel', onClick: togglePanel, pressed: panelOpen, text: 'Play-test' }),
        prefs,
        ready,
        setPrefs,
        skins,
        title: game.title
      })

  const stage = live
    ? jsxs('div', {
        className: 'cs-ip-stage',
        children: [
          jsx(PlayerNotice, { game, onRefresh: () => setReload(value => value + 1), player, refreshing: player.isFetching }),
          // The screen element goes full screen; the game inside it keeps a whole-number size.
          jsx('div', {
            className: 'cs-ip-screen',
            'data-view': prefs.view,
            ref: screenRef,
            children: jsx('div', {
              className: 'cs-ip-fit',
              style: { width: `${size.width}px`, height: `${size.height}px` },
              children: jsx(PlayerStage, { ctx, frameKey, frameRef: setFrame, game, player, query, ready, visible: true })
            })
          })
        ]
      })
    : jsx(PlayerAway, { onBring: () => claimLive(surface), where: 'Playing beside the chat' })

  return jsxs('div', {
    'aria-label': `Play ${game.title}`,
    className: narrow ? 'cs-ip narrow' : 'cs-ip',
    ref: rootRef,
    children: [
      bar,
      jsxs('div', { className: 'cs-ip-body', children: [stage, narrow ? null : panel] }),
      narrow ? panel : null,
      showPanel || beside ? null : jsx(KeyHints, {})
    ]
  })
}
