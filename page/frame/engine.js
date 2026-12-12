import { bindingsFor } from '#shared/player/keys.js'
import { FROM_FRAME, PRESSABLE } from '#shared/player/protocol.js'
import { post } from './post.js'

const ROOT = '.codex-game-view'

const playerRoot = () => document.querySelector(ROOT)

export const gameCanvas = () => document.querySelector('#mainCanvas')

export function press(action) {
  if (!PRESSABLE.includes(action)) {
    return false
  }

  const button = playerRoot()?.querySelector(`[data-action="${action}"]`)

  if (!button || button.disabled) {
    return false
  }

  button.click()

  return true
}

/** Show the handheld in finish `id` through the player's own colour rail (hidden in the inline UI). */
export function chooseFinish(id) {
  const swatch = /^[a-z0-9-]{1,40}$/.test(String(id)) ? playerRoot()?.querySelector(`[data-device-color="${id}"]`) : null

  swatch?.click()

  return Boolean(swatch)
}

function readState(root) {
  const indicator = root.querySelector('.cgv-record-indicator')

  return {
    ready: true,
    paused: root.dataset.paused === 'true',
    muted: root.dataset.muted === 'true',
    annotating: root.dataset.annotating === 'true',
    recording: Boolean(indicator && !indicator.hidden)
  }
}

/** The view is created after the game boots, so this waits for its root first. */
export function watchState(onBindings = () => {}) {
  let controls
  document.defaultView?.addEventListener('hermretro-player-runtime', ({ detail }) => {
    controls = detail.controls
  }, { once: true })
  let last = ''

  const report = root => {
    const state = readState(root)
    const key = JSON.stringify(state)

    if (key !== last) {
      last = key
      post({ cs: FROM_FRAME.STATE, ...state, controls: controls?.() })
    }
  }

  const watch = async root => {
    // The first report shows the frame on the page: a handheld the view draws has its picture decoded by then.
    if (document.documentElement.dataset.hrView !== 'screen') {
      await root.querySelector('img.cgv-shell')?.decode?.().catch(() => {})
    }

    // The player resolves gbstudio.json before mounting its controls.
    const custom = controls?.()
    onBindings(bindingsFor(custom))
    const observer = new MutationObserver(() => report(root))

    // One call: observing the same node twice replaces the first options. `hidden` is the record badge.
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-paused', 'data-muted', 'data-annotating', 'hidden'] })
    report(root)
  }

  const existing = playerRoot()

  if (existing) {
    void watch(existing)

    return
  }

  const waiting = new MutationObserver(() => {
    const root = playerRoot()

    if (root) {
      waiting.disconnect()
      void watch(root)
    }
  })

  waiting.observe(document.documentElement, { childList: true, subtree: true })
}
