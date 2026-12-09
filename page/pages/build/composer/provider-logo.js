import { jsx, useTheme } from '#sdk'
import { providerLogo } from '#shared/art/providers/index.js'

export function ProviderMark({ slug, letters, className }) {
  const logo = providerLogo(slug)
  const dark = useTheme().renderedMode === 'dark'

  if (!logo) {
    return jsx('span', { 'aria-hidden': true, className, children: letters })
  }

  return jsx('span', {
    'aria-hidden': true,
    // A mark with no version for this theme sits on a plate in the text colour (light on dark, dark on light).
    className: `${className} cs-b-logo${logo.plate === (dark ? 'dark' : 'light') ? ' plate' : ''}`,
    'data-brand': logo.name,
    children: jsx('img', { alt: '', draggable: false, src: dark ? logo.dark : logo.light })
  })
}
