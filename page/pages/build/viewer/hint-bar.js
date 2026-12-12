import { jsx, jsxs } from '#sdk'

export function HintBar({ hints }) {
  return jsx('div', {
    className: 'cs-v-keys',
    children: hints.map(([keys, words]) => jsxs('span', { children: [jsx('kbd', { children: keys }), words] }, keys))
  })
}
