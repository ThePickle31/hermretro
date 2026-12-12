import { jsx, useTheme } from '#sdk'
import { useProviderLogo } from '#app/art.js'

export function ProviderMark({ slug, letters, className, fallback }) {
  const logo = useProviderLogo(slug)
  const dark = useTheme().renderedMode === 'dark'

  if (!logo) {
    return fallback ?? jsx('span', { 'aria-hidden': true, className, children: letters })
  }

  return jsx('span', {
    'aria-hidden': true,
    // A mark with no version for this theme sits on a plate in the text colour (light on dark, dark on light).
    className: `${className} cs-b-logo${logo.plate === (dark ? 'dark' : 'light') ? ' plate' : ''}`,
    'data-brand': logo.name,
    children: jsx('img', { alt: '', draggable: false, src: dark ? logo.dark : logo.light })
  })
}
