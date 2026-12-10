import { jsx, jsxs } from '#sdk'

function Value({ row }) {
  if (row.open) {
    return jsxs('span', { children: [row.value, jsx('button', { 'aria-label': row.value, onClick: row.open, type: 'button', children: '▶︎' })] })
  }

  if (!row.change) {
    return jsx('span', { children: row.value })
  }

  const step = (dir, mark, label) => jsx('button', {
    'aria-label': `${label} ${row.label}`,
    onClick: event => {
      event.stopPropagation()
      row.change(dir)
    },
    type: 'button',
    children: mark
  })

  return jsxs('span', { children: [step(-1, '◀︎', 'Previous'), row.value, step(1, '▶︎', 'Next')] })
}

export function OptionRows({ rows, at, onPoint }) {
  return jsx('div', {
    role: 'list',
    children: rows.flatMap((row, index) => [
      row.gap ? jsx('div', { className: 'cs-opt-gap' }, `${row.id}-gap`) : null,
      jsxs('div', {
        'aria-current': index === at || undefined,
        className: index === at ? 'cs-opt-row on' : 'cs-opt-row',
        onClick: () => onPoint(index),
        role: 'listitem',
        children: [jsx('i', { children: '▶︎' }), jsx('b', { children: row.label }), jsx(Value, { row })]
      }, row.id)
    ])
  })
}
