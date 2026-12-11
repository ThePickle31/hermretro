import { jsx, jsxs } from '#sdk'
import { useProviderLogo } from '#app/art.js'

export function ProviderLogo({ id, label }) {
  const logo = useProviderLogo(id)
  return logo ? jsxs('span', { className: 'cs-fr-logo', 'aria-hidden': true, children: [
    jsx('img', { alt: '', src: logo.light }), jsx('img', { alt: '', src: logo.dark })
  ] }) : jsx('b', { 'aria-hidden': true, children: label.slice(0, 1) })
}
