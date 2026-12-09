import { useEffect, useRef, useState } from '#sdk'
import { moveFocus } from '#pages/build/index.js'

export const MENU_ITEM = '[role^=menuitem]'

export function usePop() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const away = event => {
      if (!root.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    const escape = event => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        root.current?.querySelector('button')?.focus()
      }
    }

    ;(root.current?.querySelector('[aria-checked=true]') ?? root.current?.querySelector(MENU_ITEM))?.focus()
    window.addEventListener('pointerdown', away, true)
    window.addEventListener('keydown', escape, true)

    return () => {
      window.removeEventListener('pointerdown', away, true)
      window.removeEventListener('keydown', escape, true)
    }
  }, [open])

  return { open, root, toggle: () => setOpen(!open), close: () => setOpen(false) }
}

export const menuKeys = event => (event.target.matches(MENU_ITEM) ? moveFocus(event, event.currentTarget, MENU_ITEM) : null)
