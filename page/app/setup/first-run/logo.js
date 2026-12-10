import { jsx, jsxs } from '#sdk'
import { providerLogo } from '#shared/art/providers/index.js'

export function ProviderLogo({ id, label }) {
  const logo = providerLogo(id)
  return logo ? jsxs('span', { className: 'cs-fr-logo', 'aria-hidden': true, children: [
    jsx('img', { alt: '', src: logo.light }), jsx('img', { alt: '', src: logo.dark ?? logo.light })
  ] }) : jsx('b', { 'aria-hidden': true, children: label.slice(0, 1) })
}
