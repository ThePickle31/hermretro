import { atom, useCallback, useValue } from '#sdk'

const KEY = 'background'

export const LOOKS = [
  { id: 'platformer', label: 'Nous Platformer' },
  { id: 'blank', label: 'Blank' }
]

const LOOK = atom(null)

function stored(ctx) {
  try {
    const id = ctx.storage.get(KEY, null)

    return LOOKS.some(look => look.id === id) ? id : LOOKS[0].id
  } catch {
    return LOOKS[0].id
  }
}

export function useLook(ctx) {
  const look = useValue(LOOK) ?? stored(ctx)

  const choose = useCallback(id => {
    ctx.storage.set(KEY, id)
    LOOK.set(id)
  }, [])

  return [look, choose]
}
