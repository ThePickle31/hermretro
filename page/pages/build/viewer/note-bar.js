import { jsx, jsxs, useState } from '#sdk'

export function NoteBar({ action, disabled, initial = '', inputRef, placeholder, onSubmit }) {
  const [text, setText] = useState(initial)

  const submit = async () => {
    if (!disabled && (await onSubmit(text.trim()))) {
      setText('')
    }
  }

  return jsxs('form', {
    className: 'cs-v-bar',
    onSubmit: event => {
      event.preventDefault()
      void submit()
    },
    children: [
      jsx('input', { 'aria-label': placeholder, className: 'cs-v-input', disabled, onChange: event => setText(event.target.value), placeholder, ref: inputRef, value: text }),
      jsx('button', { className: 'cs-v-b go', disabled, type: 'submit', children: action })
    ]
  })
}
