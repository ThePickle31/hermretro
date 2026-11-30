---
name: hermretro-dev-backgrounds
description: Making a background that hermretro's pages draw behind them (a game, a scene, an animation, anything), and choosing which page shows which. Use to add, change or remove a background in page/backgrounds/.
---

# Backgrounds

A background is one folder, `page/backgrounds/<id>/`, whose `index.js` exports its descriptor. It can be anything
drawn in a layer behind the page: the shipped `platformer/` is a small game, but a gradient, particles or a looping
scene work the same way.

## Make one

1. **The folder** `page/backgrounds/<id>/` (lower-case letters, digits and dashes). It imports only its own files and
   `#shared/` (no React, no pages, no app).
2. **`index.js`**, exporting one descriptor named after it. The smallest background is styles alone:

```js
// page/backgrounds/dusk/index.js
export const DUSK = {
  id: 'dusk',
  css: [`.cs-bg[data-bg=dusk] { background: linear-gradient(var(--ui-bg-editor), color-mix(in srgb, var(--ui-accent) 25%, var(--ui-bg-editor))); }`],
  start: () => () => {} // nothing to run, nothing to undo
}
```

   Anything that moves draws in `start`, which returns the function that undoes it:

```js
export const STARFIELD = {
  id: 'starfield',
  css: [STARFIELD_CSS],
  start({ host, layer, env }) {
    const canvas = layer.ownerDocument.createElement('canvas')
    layer.append(canvas)
    const paint = time => { /* size the canvas to layer.clientWidth x clientHeight, then draw the stars at `time` */ }
    let frame = null, cancelPaint = null
    const pause = () => {
      if (frame !== null) env.caf(frame)
      cancelPaint?.()
      frame = cancelPaint = null
    }
    const tick = time => {
      frame = null
      if (env.isHidden() || env.motion?.matches) return
      paint(time)
      frame = env.raf(tick)
    }
    const refresh = () => {
      pause()
      if (env.isHidden()) return
      cancelPaint = env.afterPaint(() => {
        cancelPaint = null
        if (env.isHidden()) return
        paint(0)
        if (!env.motion?.matches) frame = env.raf(tick)
      })
    }
    const unwatch = env.onVisibilityChange(refresh)
    env.motion?.addEventListener('change', refresh)
    refresh()
    return () => {
      pause()
      unwatch()
      env.motion?.removeEventListener('change', refresh)
      canvas.remove()
    }
  }
}
```

   - `layer`: its own `div.cs-bg[data-bg=<id>]`, behind everything in the page area, without pointer events.
   - `host`: the page area (`.cs-pad`). Read the page from it (sizes, `data-*` marks) or set CSS variables on it
     for the page to use (the platformer sets `--cs-at-bg` and `--cs-at-ground`).
   - `env`: the browser functions (`raf`, `caf`, `setTimer`, `clearTimer`, `getStyle`), `motion` (the reduced-motion
     query), `isHidden()`, `onVisibilityChange(listener)`, `onThemeChange(listener)`, and
     `observeLayout(attribute, listener)` (watches the area and elements with that attribute). Use
     `afterPaint(callback)` to wait for a render opportunity without starting an animation frame loop. Watchers
     and `afterPaint` return cancellation functions. Use these functions so the background can be tested with fakes.
   - `start` runs once. When a page without this background is shown, the layer is hidden (`isHidden()` turns true)
     but the background keeps its state; when a page asks for it again it carries on. Do no work while hidden: the
     page area then belongs to another page (wait until shown before resizing to it).
   - Under reduced motion (`env.motion.matches`), draw a still frame and leave the animation frame loop suspended.
3. **Styles** in `<name>.css.js`, scoped to `.cs-bg[data-bg=<id>]`, listed in `css`. Colours come from the theme
   (`var(--ui-*)`, or the page colour read with `backgroundOf` from `#shared/ui/background.js`), so light and dark
   both work.
4. **One line** in `page/backgrounds/index.js`: import it and add it to `BACKGROUNDS`.

## Show it on a page

Render `jsx(Background, { id: '<id>' })` from `#app/background.js` anywhere in the page's tree (or only in the state
that wants it: Build renders it in New Game). Changing a page's background is changing that id. Pages that ask for
the same id share one running background; switching between them never restarts it. Content above it should be
transparent where the background should show.

## Check it

`node tools/bundle/bundle.mjs`, then `python tools/check.py` (the lint enforces the folder's imports;
`tests/page/background-layer.test.mjs` checks every descriptor). Add a test of your own for anything with logic,
driving `start` with a fake `env` as `tests/page/platformer-run.test.mjs` does. Then look at it in Hermes, in both
themes, with reduced motion on and off. `page/backgrounds/README.md` lists what is there.
