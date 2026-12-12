import { Codicon, useEffect, useState } from '#sdk'
import { BUTTON_KEYS } from '#shared/player/keys.js'
import { FROM_FRAME } from '#shared/player/protocol.js'

const directions = ['Left', 'Up', 'Down', 'Right']
const buttons = ['A', 'B', 'Start', 'Select']

function rows(controls) {
  const labels = new Map(Object.entries(controls ?? {}).filter(([, label]) => typeof label === 'string' && label.trim())
    .map(([button, label]) => [button.toLowerCase().trim(), label.trim().charAt(0).toUpperCase() + label.trim().slice(1)]))
  const action = button => labels.get(button.toLowerCase())
  const groups = new Map()

  for (const name of directions) {
    const label = action(name) || action('D-pad') || 'Move'
    if (!groups.has(label)) groups.set(label, [])
    groups.get(label).push(name)
  }

  const movement = [...groups].map(([label, names]) => ({
    label, button: names.length === 4 ? 'D-pad' : names.join(' / '),
    keys: [0, 1].map(i => names.map(name => BUTTON_KEYS[name][i]))
  }))

  return [...movement, ...buttons.map(name => ({
    button: name.length === 1 ? name + ' button' : name, label: action(name), keys: [BUTTON_KEYS[name]]
  }))]
}

export function PcControls({ controls, frameRef, active }) {
  const [held, setHeld] = useState([])

  useEffect(() => {
    if (!active) {
      setHeld([])
      return undefined
    }

    const listen = event => {
      if (!frameRef.current || event.source !== frameRef.current.contentWindow) return
      const data = event.data
      if (data?.cs === FROM_FRAME.KEYS && Array.isArray(data.keys)) setHeld(data.keys.slice(0, 12))
      if (data?.cs === FROM_FRAME.LISTENING) setHeld([])
    }

    window.addEventListener('message', listen)
    return () => window.removeEventListener('message', listen)
  }, [active, frameRef])

  return <aside className="cs-pc" aria-label="PC controls">
    <div className="cs-pc-inner">
      <div className="cs-pc-heading"><Codicon name="record-keys" size={16} />PC controls</div>
      {rows(controls).map(({ label, button, keys }) =>
        <div className="cs-pc-row" key={button}>
          <div className="cs-pc-name">{label || button}
            {label && label !== button ? <span>{button}</span> : null}
          </div>
          <div className="cs-pc-caps">
            {keys.map(group =>
              <div className={group.length === 4 ? 'cs-pc-pad' : ''} key={group[0]}>
                {group.map(key => <kbd className={active && held.includes(key) ? 'held' : ''} key={key}>{key}</kbd>)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </aside>
}
