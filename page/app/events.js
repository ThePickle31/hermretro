export function createEvents() {
  const declared = new Map()
  const listeners = new Map()

  const known = name => {
    if (!declared.has(name)) {
      throw new Error(`unknown page event "${name}": declare it in the owning page's index.js (events: { '${name}': '...' })`)
    }
  }

  return {
    declare(name, owner, doc) {
      if (declared.has(name)) {
        throw new Error(`page event "${name}" is declared by both ${declared.get(name).owner} and ${owner}: one page owns each event`)
      }

      declared.set(name, { owner, doc })
    },
    declared: () => new Map(declared),
    on(name, fn) {
      known(name)

      const set = listeners.get(name) ?? new Set()

      listeners.set(name, set)
      set.add(fn)

      return () => set.delete(fn)
    },
    emit(name, payload) {
      known(name)

      for (const fn of [...(listeners.get(name) ?? [])]) {
        try {
          fn(payload)
        } catch (error) {
          console.error(`[hermretro] a listener of "${name}" failed:`, error)
        }
      }
    }
  }
}

export const PAGE_EVENTS = createEvents()

export const on = (name, fn) => PAGE_EVENTS.on(name, fn)

export const emit = (name, payload) => PAGE_EVENTS.emit(name, payload)

// Each watcher owns one set of listeners. Replacement takes over its live state, while
// disposing the current registration also releases that state. Old callbacks may arrive late.
export function createRegistration() {
  let current

  function stopAll(stops) {
    for (const stop of stops.splice(0)) {
      try {
        stop()
      } catch {
        // The host may already have removed a subscription.
      }
    }
  }

  return (ctx, dispose) => {
    const previous = current
    const stops = []
    current = stops
    if (previous) stopAll(previous)

    const active = () => current === stops
    ctx.onDispose?.(() => {
      if (!active()) return
      current = null
      stopAll(stops)
      dispose?.()
    })

    return {
      active,
      add(stop) {
        if (typeof stop === 'function') stops.push(stop)
      }
    }
  }
}
