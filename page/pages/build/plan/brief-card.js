import { jsx, jsxs } from '#sdk'

const KEYS = {
  'D-pad': ['←', '↑', '↓', '→'],
  Up: ['↑', 'W'],
  Down: ['↓', 'S'],
  Left: ['←', 'A'],
  Right: ['→', 'D'],
  A: ['Z'],
  B: ['X'],
  Start: ['Enter'],
  Select: ['Shift']
}

const keys = names => names.map(name => jsx('kbd', { children: name }, name))

function Controls({ controls }) {
  return jsxs('table', {
    className: 'cs-b-pm-ctl',
    children: [
      jsx('thead', { children: jsxs('tr', { children: [jsx('th', {}), jsx('th', { children: 'Keyboard' }), jsx('th', { children: 'Chromatic' })] }) }),
      jsxs('tbody', {
        children: [
          ...controls.map((control, index) =>
            jsxs('tr', { children: [jsx('td', { children: control.action }), jsx('td', { children: keys(KEYS[control.button] ?? []) }), jsx('td', { children: keys([control.button]) })] }, index)
          ),
          jsxs('tr', { children: [jsx('td', { children: 'Mouse' }), jsx('td', { className: 'wide', colSpan: 2, children: 'Click the buttons on the emulator’s Chromatic' })] }, 'mouse')
        ]
      })
    ]
  })
}

const part = (name, body) => jsxs('div', { className: 'cs-b-pm-part', children: [jsx('span', { className: 'cs-b-pm-eyebrow', children: name }), body] }, name)

export function BriefCard({ brief }) {
  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-brief',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: 'Brief' }),
      jsx('h3', { children: brief.title }),
      jsx('p', { children: brief.summary }),
      part('How it plays', jsx('ul', { children: brief.plays.map((line, index) => jsx('li', { children: line }, index)) })),
      brief.controls.length ? part('Controls', jsx(Controls, { controls: brief.controls })) : null,
      brief.details.length
        ? jsx('dl', { className: 'cs-b-pm-rows', children: brief.details.flatMap((row, index) => [jsx('dt', { children: row.name }, `n${index}`), jsx('dd', { children: row.text }, `t${index}`)]) })
        : null
    ]
  })
}
