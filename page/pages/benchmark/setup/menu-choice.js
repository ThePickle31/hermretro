import { Codicon, jsx, jsxs } from '#sdk'

export function MenuChoice({ on, disabled, onClick, children }) {
  return jsxs('button', {
    'aria-checked': on,
    disabled,
    onClick,
    role: 'menuitemradio',
    type: 'button',
    children: [jsx('span', { className: 'cs-bm-tick', children: on ? jsx(Codicon, { name: 'check', size: 13 }) : null }, 'tick'), children]
  })
}
