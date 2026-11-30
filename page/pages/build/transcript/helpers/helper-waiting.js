// "Waiting on N helpers" while the agent waits on helpers that still work, with Stop.
import { Button, jsx, jsxs, useState } from '#sdk'
import { stopHelpers } from '#pages/build/chat/helper-actions.js'

export function HelperWaiting({ helpers, stored }) {
  const [stopping, setStopping] = useState(false)
  const ids = helpers.map(helper => helper.id).filter(Boolean)
  const stop = async () => {
    setStopping(true)

    try {
      await stopHelpers(stored, ids)
    } finally {
      setStopping(false)
    }
  }

  return jsxs('div', {
    className: 'cs-b-hp-wait',
    children: [
      jsx('i', { className: 'cs-b-spin' }),
      jsx('span', { children: `Waiting on ${helpers.length} ${helpers.length === 1 ? 'helper' : 'helpers'}` }),
      ids.length ? jsx(Button, { disabled: stopping, onClick: () => void stop(), size: 'sm', variant: 'outline', children: 'Stop' }) : null
    ]
  })
}
