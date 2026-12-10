import { Codicon, jsx, jsxs } from '#sdk'

export function SettingsButton({ open, onToggle }) {
  return jsxs('button', {
    'aria-pressed': open,
    className: 'cs-opt-gear',
    onClick: onToggle,
    type: 'button',
    children: [jsx(Codicon, { name: 'settings-gear', size: 14 }), 'Settings']
  })
}
