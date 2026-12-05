// A run's game in the player, on the Benchmark page. The game is not in the library: the backend plays its ROM from
// its own memory under a URL of its own (`benchmark_play`), asked for by Play alone: every answer is a new URL, so
// nothing that reads the page's queries again may ask it (that would restart the game). The library is asked nothing. It is here only while the Benchmark page holds the one live player.
import { Button, Codicon, jsx, jsxs, useEffect, useRef, useState, useValue } from '#sdk'
import { RPC_BENCHMARK_PLAY } from '#app/rpc.js'
import { PlayerNotice, PlayerStage } from '#app/player/stage.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { FROM_FRAME } from '#shared/player/protocol.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'

const SURFACE = 'benchmark'
// How long a frame has to report its game running. A URL the gateway no longer serves (it restarted, or four newer
// games took its place) never does.
const START_MS = 20_000

/** Take the live player for the Benchmark page: called by the Play that opens `PlayView`. */
export const takePlayer = () => claimLive(SURFACE)

export const PlayButton = ({ onClick }) =>
  jsxs(Button, { onClick, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'play', size: 14 }), 'Play'] })

/** `run` is a run of `batch` whose game is playable; `back` names where `onBack` leads. */
export function PlayView({ ctx, target, store, batch, run, back, onBack }) {
  const live = useValue(LIVE_PLAYER) === SURFACE
  const [attempt, setAttempt] = useState(0)
  const [stalled, setStalled] = useState(null)
  const frameRef = useRef(null)
  const game = { id: `benchmark:${batch.id}/${run.folder}`, title: run.game?.title ?? back, source: false }

  useEffect(() => () => releaseLive(SURFACE), [])

  // The game runs in one place at a time: when another surface takes it, this view closes.
  useEffect(() => {
    if (!live) {
      onBack()
    }
  }, [live])

  // What Play was answered, as the stage reads a player query: asked once for each attempt, and by nothing else.
  const [asked, setAsked] = useState({ attempt: -1 })
  const player = asked.attempt === attempt ? asked : { isFetching: true }

  useEffect(() => {
    let current = live

    if (current) {
      target
        .call(RPC_BENCHMARK_PLAY, { store, batch: batch.id, run: run.folder })
        .then(
          answer => ({ data: answer?.ok ? answer : { error: answer?.error || 'This game could not be played.' } }),
          error => ({ isError: true, error })
        )
        .then(outcome => current && setAsked({ attempt, ...outcome }))
    }

    return () => {
      current = false
    }
  }, [attempt, live])

  const frameKey = live && player.data?.url ? `${attempt}:${player.data.url}` : null
  const bridge = usePlayerBridge({ ctx, frameKey, frameRef, visible: live })
  const started = bridge.frame.ready
  const again = () => setAttempt(value => value + 1)
  // Whether the document now in the frame is the player's: its script says so before the frame's load event. The
  // player's own Restart loads the URL again in the same frame, and a URL no longer served answers a bare page.
  const heard = useRef(false)

  useEffect(() => {
    heard.current = false

    const listen = event => {
      if (frameRef.current && event.source === frameRef.current.contentWindow && event.data?.cs === FROM_FRAME.LISTENING) {
        heard.current = true
      }
    }

    window.addEventListener('message', listen)

    return () => window.removeEventListener('message', listen)
  }, [frameKey])

  const onLoad = () => {
    if (!heard.current) {
      setStalled(frameKey)
    }

    heard.current = false
  }

  useEffect(() => {
    if (!frameKey || started) {
      return undefined
    }

    const timer = setTimeout(() => setStalled(frameKey), START_MS)

    return () => clearTimeout(timer)
  }, [frameKey, started])

  return jsxs('div', {
    className: 'cs-bm-play',
    children: [
      jsxs('div', {
        className: 'cs-bm-top',
        children: [jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: `‹ ${back}` }), jsx('h2', { className: 'cs-word cs-title', children: game.title })]
      }),
      jsx(PlayerNotice, { game, onRefresh: again, player, refreshing: player.isFetching }),
      frameKey && stalled === frameKey
        ? jsx('div', {
            className: 'cs-rp-stage',
            children: jsxs('div', { className: 'cs-rp-msg', role: 'alert', children: [jsx('p', { className: 'cs-eyebrow', children: 'The game did not start' }), jsx(PlayButton, { onClick: again })] })
          })
        : jsx(PlayerStage, { ctx, frameKey, frameRef, game, onLoad, player, visible: true })
    ]
  })
}
