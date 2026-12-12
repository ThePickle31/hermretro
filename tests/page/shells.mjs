// Shell fixtures for tests that render a page's own Page from page/ sources. slots.test.mjs checks pageShell() against
// the real shell (page/app/studio-page.js), so a field the shell gains shows up as a failure, not as an undefined prop.

import { createBuildPlayerVisit } from '../../page/app/player/inline-visit.js'

export const answered = data => ({ data, isFetching: false, isPending: false })

const noop = () => {}

export function ownPage(page) {
  return page.Page ?? page.tabs[0].Page
}

export function pageShell(overrides = {}) {
  return {
    ambientStudio: true,
    ctx: { storage: { get: (key, fallback) => fallback, set: noop }, os: {} },
    page: 'games',
    go: noop,
    refresh: noop,
    refreshing: false,
    backend: 'ok',
    doctor: answered({ ok: true, missing_required: [], components: [] }),
    gateway: 'open',
    status: answered({ ok: true, hardware_enabled: false, profile: { name: 'hermretro', is_studio: true } }),
    viaProfile: null,
    install: { isFetching: false, isPending: true },
    pluginUpdate: { visible: false, ready: false, checked: false, linked: false, phase: 'idle', step: 0, error: null, review: null,
      version: null, open: false, setOpen: noop, start: noop, agree: noop, cancel: noop, later: noop, whatsNew: noop, openPlugins: noop },
    hardwareOn: false,
    setUpDevice: noop,
    buildSelection: null,
    buildPending: [],
    buildPlayer: overrides.page === 'build' ? createBuildPlayerVisit() : null,
    retainingBuild: false,
    changeBuildPending: noop,
    selectBuild: noop,
    games: answered({ games: [], device: { hardwareEnabled: false } }),
    gameList: [],
    libraryError: null,
    gamesChanged: noop,
    play: noop,
    player: {
      game: null,
      gameError: null,
      query: answered(null),
      focused: false,
      rebuilt: false,
      capturesOpen: false,
      ask: noop,
      fullScreen: noop,
      later: noop,
      reload: noop,
      refresh: noop,
      toggleCaptures: noop
    },
    ...overrides
  }
}

export function shapeOf(value) {
  if (Array.isArray(value)) return 'list'
  if (typeof value === 'function') return 'action'
  if (value && typeof value === 'object') return 'data' in value || 'isFetching' in value || 'isError' in value ? 'query' : 'object'
  return value === null ? 'empty' : typeof value
}
