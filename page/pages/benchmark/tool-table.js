import { Codicon, jsx, jsxs, useState } from '#sdk'
import { toolKinds } from './tool-kinds.js'

const heat = (used, most) => (used ? { background: `color-mix(in srgb, var(--ui-accent) ${Math.round(8 + (used / most) * 46)}%, transparent)` } : undefined)

function kindRows({ kind, runs, most, open, onToggle }) {
  return [
    jsxs('tr', {
      className: 'cs-bm-kind',
      children: [
        jsx('th', {
          scope: 'row',
          children: jsxs('button', {
            'aria-expanded': open,
            onClick: onToggle,
            type: 'button',
            children: [jsx(Codicon, { name: open ? 'chevron-down' : 'chevron-right', size: 12 }), kind.name]
          })
        }),
        ...kind.counts.map((used, index) => jsx('td', { children: jsx('span', { style: heat(used, most), children: used || '' }) }, runs[index].folder))
      ]
    }, kind.name),
    ...(open
      ? kind.tools.map(tool =>
          jsxs('tr', {
            className: 'cs-bm-kind-tool',
            children: [
              jsx('th', { scope: 'row', children: jsx('code', { children: tool.name.replace(/^chromatic_/, '') }) }),
              ...tool.counts.map((used, index) => jsx('td', { children: jsx('span', { children: used || '' }) }, runs[index].folder))
            ]
          }, tool.name)
        )
      : [])
  ]
}

export function ToolTable({ runs, labels }) {
  const [open, setOpen] = useState([])
  const kinds = toolKinds(runs)
  const most = Math.max(...kinds.flatMap(kind => kind.counts))
  const toggle = name => setOpen(now => (now.includes(name) ? now.filter(other => other !== name) : [...now, name]))

  return kinds.length
    ? jsx('div', {
        className: 'cs-bm-scroll',
        children: jsxs('table', {
          className: 'cs-bm-kinds',
          style: { '--cs-bm-runs': runs.length },
          children: [
            jsx('thead', {
              children: jsxs('tr', {
                children: [
                  jsx('th', { scope: 'col', children: 'Tool calls' }),
                  ...runs.map(run => jsx('th', { scope: 'col', title: labels.get(run.folder), children: labels.get(run.folder) }, run.folder))
                ]
              })
            }),
            jsx('tbody', {
              children: kinds.flatMap(kind => kindRows({ kind, runs, most, open: open.includes(kind.name), onToggle: () => toggle(kind.name) }))
            })
          ]
        })
      })
    : null
}
