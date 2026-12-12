import { atom, useCallback, useValue } from '#sdk'
import { SCALES } from '#shared/player/scale.js'

const KEY = 'inlinePlayer'

const DEFAULTS = { view: 'screen', scale: 'fit', finish: '', panel: false }

const PREFS = atom(null)

function clean(saved) {
  const value = { ...DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}) }

  return {
    view: value.view === 'device' ? 'device' : 'screen',
    scale: SCALES.includes(value.scale) ? value.scale : 'fit',
    finish: /^[a-z0-9-]{1,40}$/.test(String(value.finish)) ? value.finish : DEFAULTS.finish,
    panel: value.panel === true
  }
}

const current = ctx => PREFS.get() ?? clean(ctx.storage.get(KEY, null))

export function usePlayerPrefs(ctx) {
  const prefs = useValue(PREFS) ?? current(ctx)

  const update = useCallback(partial => {
    const next = clean({ ...current(ctx), ...partial })

    ctx.storage.set(KEY, next)
    PREFS.set(next)
  }, [])

  return [prefs, update]
}
