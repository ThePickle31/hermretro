import { jsx, jsxs } from '#sdk'

export function ImageKeyForm({ row, keys, setKeys, busy, onSave }) {
  return jsxs('form', { className: 'cs-fr-key', onSubmit: event => { event.preventDefault(); void onSave() }, children: [
    ...row.keys.map(name => jsx('input', { type: 'password', autoComplete: 'off', placeholder: name, 'aria-label': name, disabled: busy,
      value: keys[name] ?? '', onChange: event => setKeys({ ...keys, [name]: event.target.value }) }, name)),
    jsx('button', { type: 'submit', disabled: busy || !row.keys.some(name => keys[name]?.trim()), children: 'Save' })
  ] })
}
