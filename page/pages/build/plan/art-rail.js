import { jsx, jsxs } from '#sdk'

const ENTRIES = [
  ['all', 'All'],
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface'],
  null,
  ['new', 'New'],
  ['noted', 'Noted']
]

export function ArtRail({ lists, shown, onPick }) {
  return jsx('nav', {
    className: 'cs-b-pm-rail',
    role: 'tablist',
    children: ENTRIES.map((entry, position) => {
      if (!entry) {
        return jsx('hr', {}, position)
      }

      const [filter, label] = entry
      const count = lists[filter].length

      return jsxs('button', {
        'aria-selected': filter === shown,
        className: filter === shown ? 'on' : '',
        disabled: !count,
        onClick: () => onPick(filter),
        role: 'tab',
        type: 'button',
        children: [label, jsx('i', { children: count })]
      }, filter)
    })
  })
}
