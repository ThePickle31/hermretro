// A helper's face: its provider's logo (helper-provider.js), else a robot, with a dot for its status (working pulses).
import { Codicon, jsx, jsxs } from '#sdk'
import { providerLogo } from '#shared/art/providers/index.js'
import { ProviderMark } from '#pages/build/composer/provider-logo.js'
import { useHelperProvider } from './helper-provider.js'

export function HelperAvatar({ status, model = null }) {
  const slug = useHelperProvider(model)

  return jsxs('span', {
    'aria-hidden': true,
    className: 'cs-b-hp-av',
    children: [
      providerLogo(slug) ? jsx(ProviderMark, { className: 'cs-b-hp-logo', slug }) : jsx(Codicon, { name: 'hubot', size: 13 }),
      jsx('i', { className: 'cs-b-hp-dot', 'data-status': status })
    ]
  })
}
