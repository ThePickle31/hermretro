import { useLayoutEffect } from '#sdk'

const asked = []
const listeners = new Set()

const changed = () => {
  for (const listener of listeners) listener()
}

export function wantedBackground() {
  return asked.length ? asked[asked.length - 1].id : null
}

export function onBackgroundChange(listener) {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

export function Background({ id }) {
  useLayoutEffect(() => {
    const entry = { id }

    asked.push(entry)
    changed()

    return () => {
      asked.splice(asked.indexOf(entry), 1)
      changed()
    }
  }, [id])

  return null
}
