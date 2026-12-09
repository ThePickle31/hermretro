// State that outlives its component: held under a key while the page lives, so what a view had is there when it
// mounts again (a draft, a fold).
import { useState } from '#sdk'

const kept = new Map()

/** `useState` remembered under `key`, a string no other use shares. A null key remembers nothing. */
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
