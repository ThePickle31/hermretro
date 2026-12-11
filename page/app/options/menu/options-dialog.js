import { jsx, jsxs, useEffect, useRef } from '#sdk'

export function OptionsDialog({ title, onCancel, onSubmit, actions, children }) {
  const box = useRef(null)

  useEffect(() => {
    const before = box.current?.ownerDocument.activeElement
    box.current?.querySelector('input, button')?.focus()

    return () => before?.focus?.({ preventScroll: true })
  }, [])

  const buttons = jsx('div', {
    className: 'cs-opt-dlg-acts',
    children: actions.map(action =>
      jsx('button', { className: action.danger ? 'danger' : undefined, disabled: action.disabled, onClick: action.run, type: 'button', children: action.label }, action.label)
    )
  })

  return jsx('div', {
    className: 'cs-opt-dlg',
    onKeyDown: event => event.key === 'Escape' && onCancel(),
    children: jsxs('div', {
      'aria-label': title,
      className: 'cs-opt-dlg-box',
      ref: box,
      role: 'dialog',
      children: [
        jsx('h3', { children: title }),
        onSubmit
          ? jsxs('form', { onSubmit: event => { event.preventDefault(); onSubmit() }, children: [children, buttons] })
          : children,
        onSubmit ? null : buttons
      ]
    })
  })
}
