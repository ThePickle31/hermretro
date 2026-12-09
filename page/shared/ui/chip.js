import { jsx, jsxs } from '#sdk'

export function Chip({ tone = '', children }) {
  return jsxs('span', { className: `cs-chip ${tone}`, children: [jsx('i', {}), children] })
}
