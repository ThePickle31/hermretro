import { useCallback, useState } from '#sdk'
import { SCALES } from './scale.js'

const KEY = 'inlinePlayer'

const DEFAULTS = { view: 'screen', scale: 'fit', finish: '', panel: true }

function clean(saved) {
  const value = { ...DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}) }

  return {
    view: value.view === 'device' ? 'device' : 'screen',
    scale: SCALES.includes(value.scale) ? value.scale : 'fit',
    finish: /^[a-z0-9-]{1,40}$/.test(String(value.finish)) ? value.finish : DEFAULTS.finish,
    panel: value.panel !== false
  }
}

export function usePlayerPrefs(ctx) {
  const [prefs, setPrefs] = useState(() => clean(ctx.storage.get(KEY, null)))

  const update = useCallback(
    partial =>
      setPrefs(current => {
        const next = clean({ ...current, ...partial })

        ctx.storage.set(KEY, next)

        return next
      }),
    []
  )

  return [prefs, update]
}
