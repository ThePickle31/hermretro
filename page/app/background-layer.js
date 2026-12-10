// A background once shown stays mounted, hidden and paused while another (or none) is wanted, so going back to it
// carries on where it was instead of starting again.
import { jsx, useLayoutEffect, useRef, useState } from '#sdk'
import { BACKGROUNDS } from '#backgrounds/index.js'
import { onBackgroundChange, wantedBackground } from './background.js'
import { useLook } from './look.js'

const byId = new Map(BACKGROUNDS.map(background => [background.id, background]))

function browserEnv(layer) {
  const doc = layer.ownerDocument
  const win = doc.defaultView
  const host = layer.parentElement

  return {
    raf: callback => win.requestAnimationFrame(callback),
    caf: id => win.cancelAnimationFrame(id),
    setTimer: (callback, ms) => win.setTimeout(callback, ms),
    clearTimer: id => win.clearTimeout(id),
    afterPaint: callback => {
      // The first size notification runs during rendering. A task posted from it gives the page
      // a paint opportunity before the background builds, without requesting an animation frame.
      let task = null
      const watch = new win.ResizeObserver(() => {
        watch.disconnect()
        task = win.setTimeout(callback, 0)
      })
      watch.observe(host)

      return () => {
        watch.disconnect()
        if (task !== null) win.clearTimeout(task)
      }
    },
    getStyle: el => win.getComputedStyle(el),
    isHidden: () => doc.hidden || layer.hidden,
    motion: win.matchMedia?.('(prefers-reduced-motion: reduce)'),
    onVisibilityChange: onChange => {
      const watch = new win.MutationObserver(onChange)
      watch.observe(layer, { attributes: true, attributeFilter: ['hidden'] })
      doc.addEventListener('visibilitychange', onChange)

      return () => {
        watch.disconnect()
        doc.removeEventListener('visibilitychange', onChange)
      }
    },
    onThemeChange: onChange => {
      const watch = new win.MutationObserver(onChange)
      const system = win.matchMedia?.('(prefers-color-scheme: dark)')
      // An immediate style read may still see the start of a CSS background transition.
      const settled = event => {
        if (event.propertyName === 'background-color' && event.target.contains(host)) onChange()
      }
      const themeAttrs = ['class', 'data-hermes-theme', 'data-hermes-mode']
      watch.observe(host, { attributes: true, attributeFilter: themeAttrs })
      // Hermes can write inline theme styles on ancestors. The host's inline styles belong to its background.
      for (let el = host.parentElement; el; el = el.parentElement) {
        watch.observe(el, { attributes: true, attributeFilter: [...themeAttrs, 'style'] })
      }
      doc.addEventListener('transitionend', settled)
      system?.addEventListener('change', onChange)

      return () => {
        watch.disconnect()
        doc.removeEventListener('transitionend', settled)
        system?.removeEventListener('change', onChange)
      }
    },
    observeLayout: (attribute, onChange) => {
      const selector = `[${attribute}]`
      const resize = win.ResizeObserver && new win.ResizeObserver(onChange)
      const markers = new Set()
      const collect = () => {
        const current = new Set(host.querySelectorAll(selector))
        for (const el of markers) {
          if (current.has(el)) continue
          resize?.unobserve(el)
          markers.delete(el)
        }
        for (const el of current) {
          if (markers.has(el)) continue
          resize?.observe(el)
          markers.add(el)
        }
      }
      const hasMarker = node => node.matches?.(selector) || node.querySelector?.(selector)
      const mutations = new win.MutationObserver(records => {
        if (records.some(record => record.type === 'attributes' || [...record.addedNodes, ...record.removedNodes].some(hasMarker))) {
          collect()
          onChange()
        }
      })
      resize?.observe(host)
      collect()
      mutations.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: [attribute] })

      return () => {
        mutations.disconnect()
        resize?.disconnect()
      }
    }
  }
}

function BackgroundSlot({ background, shown }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const layer = ref.current

    return background.start({ host: layer.parentElement, layer, env: browserEnv(layer) })
  }, [])

  return jsx('div', { 'aria-hidden': true, className: 'cs-bg', 'data-bg': background.id, hidden: !shown, ref })
}

const PREVIEW_WIDTH = 1230

export function BackgroundPreview({ id }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const element = box.current
    const Observer = element.ownerDocument.defaultView.ResizeObserver
    const measure = () => setScale(element.clientWidth / PREVIEW_WIDTH)
    const watch = typeof Observer === 'function' ? new Observer(measure) : null

    measure()
    watch?.observe(element)

    return () => watch?.disconnect()
  }, [])

  return jsx('div', {
    className: 'cs-bg-frame',
    ref: box,
    children: jsx('div', { className: 'cs-bg-preview', style: { transform: `scale(${scale})` }, children: jsx(BackgroundSlot, { background: byId.get(id), shown: true }) })
  })
}

export function BackgroundLayer({ ctx }) {
  const [look] = useLook(ctx)
  const [asked, setAsked] = useState(wantedBackground)
  const wanted = look === 'blank' ? null : asked
  const [started, setStarted] = useState([])

  useLayoutEffect(() => {
    const update = () => setAsked(wantedBackground())

    update()

    return onBackgroundChange(update)
  }, [])

  if (wanted && !byId.has(wanted)) {
    console.warn(`[hermretro] no background "${wanted}" (page/backgrounds/index.js lists them)`)
  }

  const live = wanted && byId.has(wanted) && !started.includes(wanted) ? [...started, wanted] : started

  useLayoutEffect(() => {
    if (live !== started) setStarted(live)
  })

  return live.map(id => jsx(BackgroundSlot, { background: byId.get(id), shown: id === wanted }, id))
}
