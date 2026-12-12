import { Codicon, useEffect, useRef, useState } from '#sdk'
import { SCREEN_H, SCREEN_W } from '#shared/player/protocol.js'

const position = (x, y) => ({
  x: Math.max(0, Math.min(SCREEN_W - 1, Math.floor(x))),
  y: Math.max(0, Math.min(SCREEN_H - 1, Math.floor(y)))
})

export function Pin({ point }) {
  if (!point) return null

  return <span className="cs-pt-pin" style={{ left: (point.x + 0.5) / SCREEN_W * 100 + '%', top: (point.y + 0.5) / SCREEN_H * 100 + '%' }}>
    <span className="cs-ip-n">1</span>
  </span>
}

export function PinEditor({ capture, cancel }) {
  const [point, setPoint] = useState(capture.pin)
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus() }, [])

  const place = event => {
    const rect = event.currentTarget.getBoundingClientRect()
    setPoint(event.detail === 0 ? point ?? position(80, 72) : position(
      SCREEN_W * (event.clientX - rect.left) / rect.width, SCREEN_H * (event.clientY - rect.top) / rect.height
    ))
  }
  const move = event => {
    if (event.key === 'Escape') cancel()
    if (!event.key.startsWith('Arrow')) return
    event.preventDefault()
    const { x, y } = point ?? position(80, 72)
    setPoint(position(x + (event.key === 'ArrowRight') - (event.key === 'ArrowLeft'), y + (event.key === 'ArrowDown') - (event.key === 'ArrowUp')))
  }

  return <div className="cs-pt-editor" onKeyDown={move}>
    <button ref={ref} type="button" aria-label="Place pin" className="cs-pt-image" onClick={place}>
      <img alt="" src={capture.image} /><Pin point={point} />
    </button>
    <div className="cs-pt-row">
      <button type="button" className="cs-ip-btn" onClick={() => setPoint(point ? null : position(80, 72))}>
        <Codicon name="location" size={14} />{point ? 'Remove pin' : 'Pinpoint'}
      </button>
      <span className="cs-grow" />
      <button type="button" className="cs-ip-btn" onClick={cancel}>Cancel</button>
      <button type="button" className="cs-b-pm-btn go" onClick={() => { capture.apply(point); cancel() }}>Use frame</button>
    </div>
  </div>
}
