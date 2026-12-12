// The page forwards these keys and the frame reports the same keys for live hints.
export const BUTTON_KEYS = {
  Up: ['↑', 'W'],
  Down: ['↓', 'S'],
  Left: ['←', 'A'],
  Right: ['→', 'D'],
  A: ['Z'],
  B: ['X'],
  Start: ['Enter'],
  Select: ['P']
}

const arrows = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' }
const caps = new Set(Object.values(BUTTON_KEYS).flat())

export function gameKey(key) {
  if (typeof key !== 'string') return null
  const cap = key.length === 1 ? key.toUpperCase() : arrows[key] ?? key

  return caps.has(cap) ? cap : null
}
