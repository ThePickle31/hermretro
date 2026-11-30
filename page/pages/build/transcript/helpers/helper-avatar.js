// A helper's face: a robot with a dot for its status (working pulses).
import { Codicon, jsx, jsxs } from '#sdk'

export function HelperAvatar({ status }) {
  return jsxs('span', {
    'aria-hidden': true,
    className: 'cs-b-hp-av',
    children: [jsx(Codicon, { name: 'hubot', size: 13 }), jsx('i', { className: 'cs-b-hp-dot', 'data-status': status })]
  })
}
