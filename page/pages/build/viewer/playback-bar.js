import { Codicon, jsx, jsxs } from '#sdk'

const SPEEDS = [['½×', 0.5], ['1×', 1], ['2×', 2]]

function Scrubber({ frame, frames, onFrame }) {
  const seek = event => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = box.width ? (event.clientX - box.left) / box.width : 0

    onFrame(Math.max(0, Math.min(frames - 1, Math.floor(at * frames))))
  }

  return jsx('div', {
    'aria-label': 'Frame',
    'aria-valuemax': frames,
    'aria-valuemin': 1,
    'aria-valuenow': frame + 1,
    className: 'cs-v-time',
    onPointerDown: event => {
      event.currentTarget.setPointerCapture?.(event.pointerId)
      seek(event)
    },
    onPointerMove: event => {
      if (event.buttons & 1) {
        seek(event)
      }
    },
    role: 'slider',
    children: jsxs('div', { children: [jsx('i', { style: { width: `${((frame + 1) / frames) * 100}%` } }), jsx('b', { style: { left: `${((frame + 0.5) / frames) * 100}%` } })] })
  })
}

export function PlaybackBar({ frame, frames, playing, speed, onFrame, onPlaying, onSpeed, onStep }) {
  return jsxs('div', {
    className: 'cs-v-bar',
    children: [
      jsx('button', { 'aria-label': playing ? 'Pause' : 'Play', className: `cs-v-b${playing ? ' on' : ''}`, onClick: () => onPlaying(!playing), type: 'button', children: jsx(Codicon, { name: playing ? 'debug-pause' : 'play', size: 14 }) }),
      jsx('button', { 'aria-label': 'Previous frame', className: 'cs-v-b', onClick: () => onStep(-1), type: 'button', children: jsx(Codicon, { name: 'debug-step-back', size: 14 }) }),
      jsx('button', { 'aria-label': 'Next frame', className: 'cs-v-b', onClick: () => onStep(1), type: 'button', children: jsx(Codicon, { name: 'debug-step-over', size: 14 }) }),
      jsx(Scrubber, { frame, frames, onFrame }),
      jsx('span', {
        className: 'cs-v-seg',
        children: SPEEDS.map(([label, value]) => jsx('button', { 'aria-pressed': value === speed, className: `cs-v-b${value === speed ? ' on' : ''}`, onClick: () => onSpeed(value), type: 'button', children: label }, label))
      })
    ]
  })
}
