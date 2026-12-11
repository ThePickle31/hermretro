import { atom, useCallback, useValue } from '#sdk'
import { stored } from '#shared/storage.js'

const KEY = 'background'

export const LOOKS = [
  { id: 'platformer', label: 'Nous Platformer' },
  { id: 'blank', label: 'Blank' }
]

const LOOK = atom(null)

function storedLook(ctx) {
  const id = stored(ctx, KEY)

  return LOOKS.some(look => look.id === id) ? id : LOOKS[0].id
}

export function useLook(ctx) {
  const look = useValue(LOOK) ?? storedLook(ctx)

  const choose = useCallback(id => {
    ctx.storage.set(KEY, id)
    LOOK.set(id)
  }, [])

  return [look, choose]
}
