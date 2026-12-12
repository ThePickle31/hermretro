// As screen readers and keyboard users expect: the arrows move, Home and End jump to the ends, and the group wraps.

export const ARROW_STEP = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

export function moveFocus(event, container, selector) {
  const items = [...(container?.querySelectorAll(selector) ?? [])].filter(item => !item.disabled)
  const at = items.indexOf(event.target)
  const target =
    event.key === 'Home' ? items[0] : event.key === 'End' ? items.at(-1) : ARROW_STEP[event.key] && items.length ? items[(at + ARROW_STEP[event.key] + items.length) % items.length] : null

  if (!target) {
    return null
  }

  event.preventDefault()
  target.focus()

  return target
}

/** `current` is the shown choice, which already includes a change still on its way. */
export function radioProps(keys, current, index, pick, disabled) {
  return {
    'data-key': keys[index],
    tabIndex: (keys.includes(current) ? keys[index] === current : index === 0) ? 0 : -1,
    onKeyDown: event => {
      const step = ARROW_STEP[event.key]

      if (!step || disabled) {
        return
      }

      event.preventDefault()

      // From the radio that has focus (the one the key was pressed on), not from the last confirmed choice.
      const next = keys[(index + step + keys.length) % keys.length]

      pick(next)
      event.currentTarget.parentElement?.querySelector(`[data-key="${next}"]`)?.focus?.()
    }
  }
}
