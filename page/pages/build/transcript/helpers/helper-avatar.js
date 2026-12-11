import { Codicon, jsx, jsxs } from '#sdk'
import { useProviderLogo } from '#app/art.js'
import { ProviderMark } from '#pages/build/composer/provider-logo.js'
import { useHelperProvider } from './helper-provider.js'

export function HelperAvatar({ status, model = null }) {
  const slug = useHelperProvider(model)
  const logo = useProviderLogo(slug)

  return jsxs('span', {
    'aria-hidden': true,
    className: 'cs-b-hp-av',
    children: [
      logo ? jsx(ProviderMark, { className: 'cs-b-hp-logo', slug }) : jsx(Codicon, { name: 'hubot', size: 13 }),
      jsx('i', { className: 'cs-b-hp-dot', 'data-status': status })
    ]
  })
}
