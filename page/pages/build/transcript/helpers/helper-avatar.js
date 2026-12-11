import { Codicon, jsx, jsxs } from '#sdk'
import { ProviderMark } from '#pages/build/composer/provider-logo.js'
import { useHelperProvider } from './helper-provider.js'

export function HelperAvatar({ status, model = null }) {
  const slug = useHelperProvider(model)

  return jsxs('span', {
    'aria-hidden': true,
    className: 'cs-b-hp-av',
    children: [
      jsx(ProviderMark, { className: 'cs-b-hp-logo', slug, fallback: jsx(Codicon, { name: 'hubot', size: 13 }) }),
      jsx('i', { className: 'cs-b-hp-dot', 'data-status': status })
    ]
  })
}
