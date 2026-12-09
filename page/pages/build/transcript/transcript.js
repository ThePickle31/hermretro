// The conversation.
import {
  Button,
  Codicon,
  jsx,
  jsxs,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useValue
} from '#sdk'
import { resumeBuildChat } from '#pages/build/chat/actions.js'
import { BUILD_HELPER_PANEL } from '#pages/build/chat/store.js'
import { waitingMessages } from '#pages/build/chat/reducer.js'
import { useUpdating } from '#app/update/lock.js'
import { InlinePlayer } from '#pages/build/player/inline-player.js'
import { canPlayInBuild, PlayCard } from '#pages/build/player/play-card.js'
import { AssetViewer } from '#pages/build/viewer/asset-viewer.js'
import { AGENT } from '#app/ids.js'
import { AssetGame } from '#pages/build/assets/cache.js'
import { sendAssetChange } from '#pages/build/assets/changes.js'
import { findHelper, helperGroups } from './helpers/helper-groups.js'
import { HelperProviders, useHelperProviders } from './helpers/helper-provider.js'
import { TurnMemo } from './turn-view.js'
import { buildHistory, deriveTurns, turnBuilt } from './turns.js'
import { FOLD } from './worked.js'

const TURN_PAGE = 40
const atEnd = element => element.scrollHeight - element.scrollTop - element.clientHeight < 64
// The parts of a turn a reader's place is kept by.
const TURN_PARTS = '.cs-b-user, .cs-b-her > *, .cs-b-bc > *'

export function Transcript({ ctx, chat, stored, game, playerOpen, onPlay, onClosePlayer, onFrame, onSend, empty, focusTurn = null, onFocusHandled }) {
  const items = chat?.items ?? []
  const turns = useMemo(() => deriveTurns(items), [items])
  // Each turn's build (#n), the same object while it is unchanged so finished turns do not re-render.
  const buildCache = useRef(new Map())
  const builds = useMemo(() => {
    const byIndex = new Map()

    for (const build of buildHistory(turns)) {
      const sig = JSON.stringify(build)
      const known = buildCache.current.get(build.key)
      const kept = known && known.sig === sig ? known.build : build

      buildCache.current.set(build.key, { sig, build: kept })
      byIndex.set(build.index, kept)
    }

    return byIndex
  }, [turns])
  // Each turn's helpers, the same object while they are unchanged so other turns do not re-render.
  const helperCache = useRef(new Map())
  const helpers = useMemo(() => {
    const byTurn = new Map()

    for (const [key, bundle] of helperGroups(turns, chat?.helpers)) {
      const sig = JSON.stringify(bundle)
      const known = helperCache.current.get(key)

      helperCache.current.set(key, known && known.sig === sig ? known : { sig, bundle })
      byTurn.set(key, helperCache.current.get(key).bundle)
    }

    return byTurn
  }, [turns, chat?.helpers])
  // The helper whose panel is open: one row, given only to its turn.
  const panel = useValue(BUILD_HELPER_PANEL)
  const pickedHelper = useMemo(() => (panel?.stored === stored ? findHelper(helpers, panel) : null), [helpers, panel, stored])
  const root = useContext(AssetGame)
  const scroller = useRef(null)
  const stuck = useRef(true)
  const [behind, setBehind] = useState(false)
  const [limit, setLimit] = useState(TURN_PAGE)
  const [viewer, setViewer] = useState(null)
  const busy = Boolean(chat?.busy)

  // A new conversation starts at its end, with the page size reset.
  useLayoutEffect(() => {
    stuck.current = true
    setLimit(TURN_PAGE)
    setBehind(false)
    setViewer(null)
  }, [stored])

  // Earlier messages load above what the user is reading: keep their place.
  const keepFromBottom = useRef(null)

  // Follow the conversation while the user is at the bottom; otherwise offer a jump back.
  useLayoutEffect(() => {
    const element = scroller.current

    if (!element) {
      return
    }

    if (keepFromBottom.current != null) {
      element.scrollTop = element.scrollHeight - keepFromBottom.current
      keepFromBottom.current = null
    } else if (stuck.current) {
      element.scrollTop = element.scrollHeight
    } else {
      setBehind(true)
    }
  }, [items, chat?.queued, limit])

  // What the user is reading and how far it is from the top of the view, noted as they scroll: the first part of
  // the turn there (a message, the steps line, a part of its result) that starts in the view, so that what loads
  // above it, in its own turn too, moves it; else the part that fills the view from above its top, else the turn.
  // Never something under the view: what moves that is not what the user reads.
  const reading = useRef(null)
  const noteReading = () => {
    const element = scroller.current
    const { top, bottom } = element.getBoundingClientRect()
    const turns = [...element.querySelectorAll('[data-turn]')]
    const at = turns.findIndex(turn => turn.getBoundingClientRect().bottom > top)
    const parts = turns.slice(Math.max(at, 0), at + 2).flatMap(turn => [...turn.querySelectorAll(TURN_PARTS)])
    const boxes = parts.map(part => part.getBoundingClientRect())
    const starts = boxes.findIndex(box => box.top >= top && box.top < bottom)
    const across = boxes.findLastIndex(box => box.top < top && box.bottom > top)
    const node = at === -1 ? null : (parts[starts] ?? parts[across] ?? turns[at])

    reading.current = node ? { node, offset: node.getBoundingClientRect().top - top } : null
  }

  // What grows the conversation after a render (a picture or card loading): keep the newest message in view while
  // the user is at the bottom, else what they read where it is. A thought they open or fold is what they read.
  useEffect(() => {
    const element = scroller.current
    const column = element?.firstElementChild

    if (!column || typeof ResizeObserver !== 'function') {
      return undefined
    }

    const observer = new ResizeObserver(() => {
      const kept = reading.current

      if (keepFromBottom.current != null) {
        return
      }

      if (stuck.current) {
        element.scrollTop = element.scrollHeight
      } else if (kept?.node.isConnected) {
        element.scrollTop += kept.node.getBoundingClientRect().top - element.getBoundingClientRect().top - kept.offset
        stuck.current = atEnd(element)
      }
    })

    const hold = event => {
      stuck.current = false
      reading.current = { node: event.target, offset: event.target.getBoundingClientRect().top - element.getBoundingClientRect().top }
    }

    observer.observe(column)
    element.addEventListener(FOLD, hold)

    return () => {
      observer.disconnect()
      element.removeEventListener(FOLD, hold)
    }
  }, [stored])

  const onScroll = () => {
    const element = scroller.current

    if (!element) {
      return
    }

    stuck.current = atEnd(element)
    noteReading()

    if (stuck.current && behind) {
      setBehind(false)
    }
  }

  const jump = () => {
    const element = scroller.current

    stuck.current = true
    setBehind(false)
    element?.scrollTo?.({ behavior: 'smooth', top: element.scrollHeight })
  }

  // "Show" in the Builds menu loads earlier messages if needed, then scrolls to the turn and highlights it.
  const [highlight, setHighlight] = useState(null)

  useEffect(() => {
    if (!focusTurn) {
      return undefined
    }

    const index = turns.findIndex(turn => turn.key === focusTurn.key)

    if (index === -1) {
      return undefined
    }

    if (index < turns.length - limit) {
      setLimit(turns.length - index)

      return undefined
    }

    const node = scroller.current?.querySelector?.(`[data-turn="${focusTurn.key}"]`)

    if (!node) {
      return undefined
    }

    // Not a smooth scroll: pictures above the turn may still load on the way, and it has to end on the turn.
    onFocusHandled(null)
    stuck.current = false
    node.scrollIntoView?.({ block: 'start' })
    noteReading()
    setHighlight({ node })

    return undefined
  }, [focusTurn, limit, turns, onFocusHandled])

  useEffect(() => {
    if (!highlight) {
      return undefined
    }
    const { node } = highlight
    node.setAttribute('data-flash', 'true')

    const id = setTimeout(() => node.removeAttribute('data-flash'), 1600)

    return () => {
      clearTimeout(id)
      node.removeAttribute('data-flash')
    }
  }, [highlight])

  const openAsset = useCallback((assets, index, opener) => setViewer({ assets, index, opener }), [])
  const latestBuild = useMemo(() => {
    for (let index = turns.length - 1; index >= 0; index -= 1) {
      if (turnBuilt(turns[index])) {
        return index
      }
    }

    return -1
  }, [turns])
  const first = Math.max(0, turns.length - limit)
  const lastIndex = turns.length - 1
  // The model each turn's message went to before it: a reply names its model when that changed.
  const modelBefore = useMemo(() => {
    const result = []
    let seen = null

    turns.forEach((turn, index) => {
      result[index] = seen

      if (turn.user?.model) {
        seen = { model: turn.user.model, effort: turn.user.effort ?? '' }
      }
    })

    return result
  }, [turns])
  const providerOf = useHelperProviders(chat)

  return jsx(HelperProviders.Provider, {
    value: providerOf,
    children: jsxs('div', {
    className: 'cs-b-txwrap',
    children: [
      jsx('div', {
        className: 'cs-b-tx',
        onScroll,
        ref: scroller,
        children: jsxs('div', {
          className: 'cs-b-col',
          children: [
            first > 0
              ? jsx('div', { className: 'cs-b-earlier', children: jsx(Button, {
                    onClick: () => {
                      const element = scroller.current

                      keepFromBottom.current = element ? element.scrollHeight - element.scrollTop : null
                      setLimit(value => value + TURN_PAGE)
                    },
                    size: 'sm',
                    variant: 'ghost',
                    children: `Show ${Math.min(first, TURN_PAGE)} earlier messages`
                  }) }, 'earlier')
              : null,
            !turns.length ? empty : null,
            ...turns.slice(first).map((turn, offset) => {
              const index = first + offset

              return jsx(
                TurnMemo,
                {
                  build: builds.get(index) ?? null,
                  chatBusy: busy,
                  ctx,
                  game: index === latestBuild ? game : null,
                  isLast: index === lastIndex,
                  helpers: helpers.get(turn.key) ?? null,
                  pickedHelper: helpers.get(turn.key)?.helpers.includes(pickedHelper) ? pickedHelper : null,
                  latestBuild: index === latestBuild,
                  live: busy && index === lastIndex,
                  turnStartedAt: busy && index === lastIndex ? (chat?.turnStartedAt ?? null) : null,
                  previousModel: modelBefore[index] ?? null,
                  onClosePlayer,
                  onFrame,
                  onOpenAsset: openAsset,
                  onPlay,
                  onSend,
                  playerOpen: index === latestBuild && playerOpen,
                  root,
                  stored,
                  turn
                },
                turn.key
              )
            }),
            ...waitingMessages(chat).map((item, index) =>
              jsxs(
                'div',
                {
                  className: 'cs-b-user queued',
                  children: [
                    jsx('span', { className: 'cs-b-qlabel', children: chat.lost?.length ? 'Waiting · sent when you continue' : `Queued · ${AGENT} reads this when it finishes` }),
                    jsx('span', { children: item.text })
                  ]
                },
                `q${index}`
              )
            ),
            chat?.lost?.length && !busy ? jsx(LostTurnCard, { chat, stored }, 'lost') : null,
            // A playable game whose conversation has not built it (it was built elsewhere): play it here, once the
            // agent is not working.
            latestBuild === -1 && (playerOpen || canPlayInBuild(game)) && turns.length && !busy
              ? jsx('div', {
                  className: 'cs-b-her',
                  children: playerOpen
                    ? jsx(InlinePlayer, { ctx, game, note: null, onClose: onClosePlayer, onFrame, stored }, `player:${game.id}`)
                    : jsx(PlayCard, { game, onPlay, state: 'ready' })
                })
              : null
          ]
        })
      }),
      behind ? jsxs('button', { className: 'cs-b-jump', onClick: jump, type: 'button', children: [jsx(Codicon, { name: 'arrow-down', size: 12 }), 'Latest'] }) : null,
      viewer
        ? jsx(AssetViewer, {
            assets: viewer.assets,
            chat,
            ctx,
            game,
            index: viewer.index,
            onClose: () => setViewer(null),
            onIndex: index => setViewer(current => ({ ...current, index })),
            onSend: stored ? (...args) => sendAssetChange(stored, ...args) : null,
            opener: viewer.opener,
            root,
            stored,
            turns
          })
        : null
    ]
  })
  })
}

/** A conversation paused because Hermes restarted in the middle of a turn: nothing runs until the user
 *  says to go on. */
function LostTurnCard({ chat, stored }) {
  const waiting = waitingMessages(chat).length
  const updating = useUpdating()

  return jsxs('div', {
    className: 'cs-b-card warn',
    children: [
      jsxs('div', { className: 'cs-row', children: [jsx(Codicon, { name: 'debug-pause', size: 14 }), jsx('b', { children: `${AGENT} stopped partway through` })] }),
      jsx('p', {
        className: 'cs-small',
        children: `Hermes restarted while ${AGENT} was working, so its last turn did not finish. What it already made is kept. ${
          waiting ? `Continue to send your ${waiting === 1 ? 'waiting message' : `${waiting} waiting messages`}.` : `Continue to have ${AGENT} pick up where it stopped.`
        }`
      }),
      chat.lostFailure ? jsx('p', { className: 'cs-small', children: chat.lostFailure }) : null,
      jsx('div', {
        className: 'cs-row',
        children: jsx(Button, { disabled: Boolean(chat.resuming || updating), onClick: () => void resumeBuildChat(stored), size: 'sm', children: chat.resuming ? 'Continuing…' : 'Continue' })
      })
    ]
  })
}
