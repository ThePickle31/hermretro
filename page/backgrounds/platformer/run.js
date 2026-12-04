// Running the platformer in the page area (`host`): building the world for the area's size, the fixed 60 Hz loop,
// following the theme and rebuilding when the area changes size (the same size keeps the world going, so a page
// switch or a return to the page does not restart it). The page in front plays no part in the level; the one thing
// read from it is where the ground must stay flat (`data-at-flat`: the New Game shelf), and the level tells the page
// where its ground is (`--cs-at-ground`, px from the bottom) and its colour (`--cs-at-bg`). Plain DOM code with the
// browser functions passed in (`env`), so tests drive it with a fake world and a fake clock.

import { backgroundOf } from '#shared/ui/background.js'
import { GROUND_TILES, T } from './physics.js'

export const SCALE = 2 // screen pixels per game pixel
const STEP = 1000 / 60 // the game runs at a fixed 60 steps a second
const LAYOUT_MS = 150 // coalesce resizes while the page is settling

export const skyFor = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b > 140 ? 'day' : 'night')

/** The horizontal spans of the elements in `root` marked `data-at-flat`, in game pixels from the canvas's left. */
export function flatSpans(root, canvasEl) {
  const origin = canvasEl.getBoundingClientRect(), out = []
  for (const el of root.querySelectorAll('[data-at-flat]')) {
    if (el.getAttribute?.('data-at-flat') === 'arrival') continue
    const r = el.getBoundingClientRect()
    if (r.width >= 4) out.push([Math.floor((r.left - origin.left) / SCALE), Math.ceil((r.right - origin.left) / SCALE)])
  }
  return out
}

/** Start the level in `host` (the positioned New Game area) on `canvasEl`.
 *  `makeWorld(seed)` returns a world (build, attach, setPalette, step, render). Returns a stop function. */
export function runAttract({ host, canvasEl, makeWorld, env, seed }) {
  const { raf, caf, setTimer, clearTimer, afterPaint, getStyle, observeLayout, motion, isHidden, onVisibilityChange, onThemeChange } = env
  let world = null, flat = '', sky = '', bgCss = '', frameId = null, timer = null, last = null, acc = 0
  let cancelPaint = null, unwatchPage = null
  const still = () => !!motion?.matches

  // The shelf and the form need the ground offset before the first level is drawn.
  host.style.setProperty('--cs-at-ground', `${GROUND_TILES * T * SCALE}px`)

  const pause = () => {
    if (frameId !== null) caf(frameId)
    frameId = null
    last = null
  }

  const frame = now => {
    frameId = null
    if (isHidden() || still()) { pause(); return }
    acc += Math.min(100, now - (last ?? now)); last = now
    let n = 0
    while (acc >= STEP && n < 4) { world.step(); acc -= STEP; n++ }
    if (n) world.render()
    frameId = raf(frame)
  }

  const sync = () => {
    timer = null
    if (isHidden()) return
    const area = host.getBoundingClientRect()
    if (area.width < 40 || area.height < 40) { pause(); return }
    const W = Math.ceil(area.width / SCALE), H = Math.ceil(area.height / SCALE)
    const arriving = !!host.querySelector?.('[data-at-flat="arrival"]')
    const spans = flatSpans(host, canvasEl), spanKey = JSON.stringify(spans)
    const bg = backgroundOf(host, getStyle), nextSky = skyFor(bg.rgb)
    if (bg.css !== bgCss) host.style.setProperty('--cs-at-bg', bg.css)
    bgCss = bg.css

    if (!world || world.W !== W || world.H !== H || flat !== spanKey) {
      const previous = world
      world = makeWorld(seed)
      world.build(W, H, { flat: spans })
      flat = spanKey
      canvasEl.style.width = `${W * SCALE}px`
      canvasEl.style.height = `${H * SCALE}px`
      world.attach(canvasEl, nextSky)
      // A newly built still level is shown a moment into the game. Keep the existing level on a motion switch.
      if (still()) for (let i = 0; i < 90; i++) world.step()
      if (previous) Object.assign(world, { score: previous.score, coinsGot: previous.coinsGot })
      if (arriving || previous?.arriving) {
        world.arrive()
        world.arriving = arriving
      }
      world.render()
    } else if (sky !== nextSky) {
      world.setPalette(nextSky)
      world.render()
    }
    if (Boolean(world.arriving) !== arriving) {
      if (arriving) world.arrive()
      world.arriving = arriving
      world.render()
    }
    sky = nextSky
    if (!still() && frameId === null) frameId = raf(frame)
  }

  const schedule = (delay, waitForPaint = !world) => {
    if (isHidden() || timer !== null || cancelPaint) return
    if (waitForPaint) {
      cancelPaint = afterPaint(() => {
        cancelPaint = null
        sync()
      })
    } else {
      timer = setTimer(sync, delay)
    }
  }
  const cancelSync = () => {
    cancelPaint?.()
    cancelPaint = null
    if (timer !== null) clearTimer(timer)
    timer = null
  }
  const motionChanged = () => {
    if (isHidden() || still()) pause()
    if (cancelPaint) return
    cancelSync()
    schedule(0)
  }
  const visibilityChanged = () => {
    if (isHidden()) {
      pause()
      unwatchPage?.()
      unwatchPage = null
    } else if (!unwatchPage) {
      const unobserve = observeLayout('data-at-flat', () => schedule(LAYOUT_MS))
      const unwatchTheme = onThemeChange(() => schedule(0))
      unwatchPage = () => { unobserve(); unwatchTheme() }
    }
    cancelSync()
    // The foreground may have remounted since this world was last visible.
    schedule(0, true)
  }

  const unwatchVisibility = onVisibilityChange(visibilityChanged)
  motion?.addEventListener('change', motionChanged)
  visibilityChanged()

  return () => {
    pause()
    cancelSync()
    unwatchPage?.()
    unwatchVisibility()
    host.style.removeProperty('--cs-at-bg')
    host.style.removeProperty('--cs-at-ground')
    motion?.removeEventListener('change', motionChanged)
  }
}
