// What the sandboxed frame lacks and the player expects: Web Storage, same-origin fetches and a way
// to report its errors. The frame's origin is opaque (sandbox allow-scripts), so storage lives in
// memory for this session, but for a library game's battery save, which the player server keeps,
// and same-origin requests go out as CORS requests to the player server, which answers them with
// Access-Control-Allow-Origin.
import { FROM_FRAME } from '#shared/player/protocol.js'
import { post, withoutToken } from './post.js'

const describe = value => {
  if (value instanceof Error) {
    return value.stack || value.message
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }

  return String(value)
}

export function forwardLogs() {
  const send = (level, values) => post({ cs: FROM_FRAME.LOG, level, text: withoutToken(values.map(describe).join(' ')).slice(0, 2000) })

  for (const level of ['warn', 'error']) {
    const original = console[level].bind(console)

    console[level] = (...values) => {
      send(level, values)
      original(...values)
    }
  }

  addEventListener('error', event => send('error', [`${event.message} @${event.lineno}`]))
  addEventListener('unhandledrejection', event => send('error', ['unhandled: ', event.reason]))
}

// GB Studio's player keeps the cartridge's RAM under this key, as a JSON array of its bytes.
const SAVE_KEY = 'extram'
// The most a browser sends after its document is gone.
const KEEPALIVE_BYTES = 64 * 1024

function memoryStorage(seed = {}, written = () => {}) {
  const items = new Map(Object.entries(seed))

  return {
    getItem: key => (items.has(String(key)) ? items.get(String(key)) : null),
    setItem: (key, value) => {
      items.set(String(key), String(value))
      written(String(key), String(value))
    },
    removeItem: key => {
      items.delete(String(key))
    },
    clear: () => items.clear(),
    key: index => [...items.keys()][index] ?? null,
    get length() {
      return items.size
    }
  }
}

function keepSave(key, value) {
  const body = key === SAVE_KEY ? Uint8Array.from(JSON.parse(value)) : []

  if (body.length) {
    fetch('./codex-save', { method: 'POST', body, keepalive: body.length <= KEEPALIVE_BYTES }).catch(() => {})
  }
}

/** `save`: a library game's battery save in base64 (empty without one), undefined for any other frame. */
export function installStorage(params, defaultColor, colorKey, save) {
  const asked = params.get('color') || ''
  const color = /^[a-z0-9-]{1,40}$/.test(asked) ? asked : defaultColor
  const seed = { [colorKey]: color }

  if (save) {
    seed[SAVE_KEY] = JSON.stringify(Array.from(atob(save), character => character.charCodeAt(0)))
  }

  const local = save === undefined ? memoryStorage(seed) : memoryStorage(seed, keepSave)

  Object.defineProperty(window, 'localStorage', { value: local, configurable: true })
  Object.defineProperty(window, 'sessionStorage', { value: memoryStorage(), configurable: true })
}

/** Same-origin requests can never succeed from an opaque origin: send them as CORS requests. */
export function installFetch() {
  const realFetch = window.fetch.bind(window)

  window.fetch = (input, init) => {
    if (init && init.mode === 'same-origin') {
      init = { ...init, mode: 'cors', credentials: 'omit' }
    }

    if (input instanceof Request && input.mode === 'same-origin') {
      input = new Request(input, { mode: 'cors', credentials: 'omit' })
    }

    return realFetch(input, init)
  }
}
