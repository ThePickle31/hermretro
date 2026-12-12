import { useEffect, useRef, useState } from '#sdk'
import { moveFocus } from '#shared/ui/arrow-keys.js'

export const MENU_ITEM = '[role^=menuitem]'

export function usePop() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const closings = useRef(0)
  const close = () => {
    setOpen(false)
    root.current?.querySelector('button')?.focus()
  }

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const node = root.current
    const away = event => {
      if (!node.contains(event.target)) {
        setOpen(false)
      }
    }
    const left = event => {
      if (event.relatedTarget && !node.contains(event.relatedTarget)) {
        setOpen(false)
      }
    }
    const escape = event => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        close()
      }
    }

    ;(node.querySelector('[aria-checked=true]') ?? node.querySelector(MENU_ITEM))?.focus()
    window.addEventListener('pointerdown', away, true)
    window.addEventListener('keydown', escape, true)
    node.addEventListener('focusout', left)

    return () => {
      closings.current += 1
      window.removeEventListener('pointerdown', away, true)
      window.removeEventListener('keydown', escape, true)
      node.removeEventListener('focusout', left)
    }
  }, [open])

  const opening = () => {
    const now = closings.current

    return () => closings.current === now
  }

  return { open, root, toggle: () => setOpen(!open), close, opening }
}

export const menuKeys = event => (event.target.matches(MENU_ITEM) ? moveFocus(event, event.currentTarget, MENU_ITEM) : null)
