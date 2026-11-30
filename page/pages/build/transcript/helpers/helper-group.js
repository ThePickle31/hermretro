// A turn's helpers, from every hand-off of the turn: "3 helpers · 2 working · 1 finished" with their faces and time,
// opening to one row per helper (one helper is just its row). Settled, the group fades until hovered.
import { Codicon, jsx, jsxs, useState, useValue } from '#sdk'
import { BUILD_HELPER_PANEL, openHelperPanel } from '#pages/build/chat/store.js'
import { useNow } from '#shared/ui/time.js'
import { HelperAvatar } from './helper-avatar.js'
import { isPicked } from './helper-groups.js'
import { HelperRow } from './helper-row.js'
import { elapsedWords, groupElapsed } from './helper-words.js'

function Summary({ helpers }) {
  const count = status => helpers.filter(helper => helper.status === status).length
  const working = count('working')
  const rest = [[count('done'), 'finished'], [count('failed'), 'failed'], [count('stopped'), 'stopped']]
    .filter(([n]) => n)
    .map(([n, word]) => `${n} ${word}`)
    .join(' · ')

  return jsx('span', {
    className: 'cs-b-hp-sum',
    children: working ? jsxs('span', { children: [jsx('b', { children: `${working} working` }), rest ? ` · ${rest}` : ''] }) : rest
  })
}

export function HelperGroup({ helpers, stored }) {
  const [open, setOpen] = useState(false)
  const panel = useValue(BUILD_HELPER_PANEL)
  const working = helpers.some(helper => helper.status === 'working')
  const now = useNow(working)
  const rows = helpers.map(helper =>
    jsx(HelperRow, {
      helper,
      now,
      onOpen: () => openHelperPanel(stored, helper),
      selected: panel?.stored === stored && isPicked(panel, helper)
    }, helper.key)
  )

  return jsxs('div', {
    className: 'cs-b-hp-group',
    'data-settled': working ? undefined : 'true',
    children: helpers.length === 1
      ? rows
      : [
          jsxs('button', {
            'aria-expanded': open,
            className: 'cs-b-hp-head',
            onClick: () => setOpen(!open),
            type: 'button',
            children: [
              jsx('span', { className: 'cs-b-hp-stack', children: helpers.map(helper => jsx(HelperAvatar, { status: helper.status }, helper.key)) }),
              jsxs('span', { className: 'cs-b-hp-main', children: [jsx('span', { className: 'cs-b-hp-title', children: `${helpers.length} helpers` }), jsx(Summary, { helpers })] }),
              jsx('span', { className: 'cs-b-hp-time', children: elapsedWords(groupElapsed(helpers, now)) }),
              jsx('span', { className: 'cs-b-hp-chev', children: jsx(Codicon, { name: open ? 'chevron-up' : 'chevron-down', size: 12 }) })
            ]
          }, 'head'),
          ...(open ? rows : [])
        ]
  })
}
