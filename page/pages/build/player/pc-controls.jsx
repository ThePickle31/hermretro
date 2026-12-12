import { Codicon, useEffect, useState } from '#sdk'
import { BUTTON_KEYS } from '#shared/player/keys.js'
import { FROM_FRAME } from '#shared/player/protocol.js'

const directions = ['Left', 'Up', 'Down', 'Right']
const buttons = ['A', 'B', 'Start', 'Select']

function rows(controls, bindings) {
  const labels = new Map(Object.entries(controls ?? {}).filter(([, label]) => typeof label === 'string' && label.trim())
    .map(([button, label]) => [button.toLowerCase().trim(), label.trim().charAt(0).toUpperCase() + label.trim().slice(1)]))
  const action = button => labels.get(button.toLowerCase())
  const groups = new Map()

  for (const name of directions) {
    if (!bindings[name].length) continue
    const label = action(name) || action('D-pad')
    if (!groups.has(label)) groups.set(label, [])
    groups.get(label).push(name)
  }

  const movement = [...groups].flatMap(([label, names]) => {
    const standard = names.every(name => bindings[name].join() === BUTTON_KEYS[name].join())
    if (!standard) return names.map(button => ({ label, button, keys: [bindings[button]] }))
    return {
      label, button: names.length === 4 ? 'D-pad' : names.join(' / '),
      keys: [0, 1].map(i => names.map(name => bindings[name][i])),
      pad: names.length === 4
    }
  })

  return [...movement, ...buttons.filter(name => bindings[name].length).map(name => ({
    button: name.length === 1 ? name + ' button' : name, label: action(name), keys: [bindings[name]]
  }))]
}

export function PcControls({ controls, bindings = BUTTON_KEYS, frameRef, active, stacked }) {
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

  return <aside className={stacked ? 'cs-pc stacked' : 'cs-pc'} aria-label="PC controls">
    <div className="cs-pc-inner">
      <div className="cs-pc-heading"><Codicon name="record-keys" size={16} />PC controls</div>
      {rows(controls, bindings).map(({ label, button, keys, pad }) =>
        <div className="cs-pc-row" key={button}>
          <div className="cs-pc-name">{stacked ? button : label || button}
            {!stacked && label && label !== button ? <span>{button}</span> : null}
          </div>
          <div className="cs-pc-caps">
            {keys.map(group =>
              <div className={pad ? 'cs-pc-pad' : ''} key={group[0]}>
                {group.map(key => <kbd className={active && held.includes(key) ? 'held' : ''} key={key}>{key}</kbd>)}
              </div>
            )}
          </div>
          {stacked && label && label !== button ? <div className="cs-pc-action">{label}</div> : null}
        </div>
      )}
    </div>
  </aside>
}
