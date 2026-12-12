import { useState } from '#sdk'

const kept = new Map()

// A game without a chat acquires a stored ID on its first message.
export function moveKeptState(from, to) {
  if (from === to || !kept.has(from)) return
  kept.set(to, kept.get(from))
  kept.delete(from)
}

/** `key` is a string no other use shares. A null key remembers nothing. */
export function useKeptState(key, initial) {
  const [value, setValue] = useState(() => (key != null && kept.has(key) ? kept.get(key) : initial))
  const set = next =>
    setValue(current => {
      const value = typeof next === 'function' ? next(current) : next

      if (key != null) {
        kept.set(key, value)
      }

      return value
    })

  return [value, set]
}
