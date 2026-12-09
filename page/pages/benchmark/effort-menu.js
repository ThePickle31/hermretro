import { Codicon, jsx, jsxs } from '#sdk'
import { EFFORTS } from '#pages/build/index.js'
import { MenuChoice } from './menu-choice.js'
import { menuKeys, usePop } from './pop.js'

export function EffortMenu({ effort, onChange }) {
  const pop = usePop()
  const label = EFFORTS.find(([key]) => key === effort)?.[1] ?? effort
  const choose = key => {
    pop.close()
    onChange(key)
  }

  return jsxs('span', {
    className: 'cs-bm-pop',
    ref: pop.root,
    children: [
      jsxs('button', {
        'aria-expanded': pop.open,
        'aria-haspopup': 'menu',
        'aria-label': `Effort: ${label}`,
        className: 'cs-bm-pill',
        onClick: pop.toggle,
        type: 'button',
        children: [jsx('span', { children: effort === 'none' ? 'Effort off' : `${label} effort` }), jsx(Codicon, { name: 'chevron-down', size: 12 })]
      }),
      pop.open
        ? jsx('div', {
            className: 'cs-bm-menu up',
            onKeyDown: menuKeys,
            role: 'menu',
            children: EFFORTS.map(([key, name]) => jsx(MenuChoice, { on: key === effort, onClick: () => choose(key), children: name }, key))
          })
        : null
    ]
  })
}
