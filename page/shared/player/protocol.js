export const TO_FRAME = 'cmd'

export const CMD = Object.freeze({
  KEY: 'key',
  SNAP: 'snap',
  HOLD: 'hold',
  RELEASE: 'release',
  THEME: 'theme',
  VIEW: 'view',
  PRESS: 'press',
  FINISH: 'finish',
  ANNOTATE: 'annotate',
  MARK_COLOR: 'mark-color',
  MARK_REMOVE: 'mark-remove',
  MARKS_TAKE: 'marks-take',
  FLUSH: 'flush',
  RESUME: 'resume'
})

export const FROM_FRAME = Object.freeze({
  LISTENING: 'listening',
  LOG: 'log',
  FOCUS: 'focus',
  KEYS: 'keys',
  SNAP: 'snap',
  NOTE: 'annotate',
  STATE: 'state',
  MARKS: 'marks',
  TAKEN: 'marks-taken',
  FLUSHED: 'flushed'
})

export const VIEWS = Object.freeze(['full', 'screen', 'device'])

/** The player's own buttons the page may press (their `data-action` in the engine's view). */
export const PRESSABLE = Object.freeze(['play', 'sound', 'restart', 'history', 'screenshot', 'record-video', 'annotate'])

export const SCREEN_W = 160
export const SCREEN_H = 144

/** The handheld art (engine view.js `.cgv-handheld`): 850 × 1440, the screen 62.1177% of its width. */
export const DEVICE_RATIO = 850 / 1440
export const DEVICE_SCREEN_SHARE = 0.621177
