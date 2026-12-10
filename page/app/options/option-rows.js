import { jsx, jsxs, useLayoutEffect, useRef } from '#sdk'

function Value({ row }) {
  if (row.pick) {
    return jsx('span', { className: row.picked ? 'cs-opt-picked' : 'cs-opt-dim', children: row.picked ? `✓ ${row.value}` : row.value })
  }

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
  const list = useRef(null)

  useLayoutEffect(() => {
    list.current?.querySelector('.on')?.scrollIntoView?.({ block: 'nearest' })
  }, [at])

  return jsx('div', {
    className: 'cs-opt-list',
    ref: list,
    role: 'list',
    children: rows.flatMap((row, index) => [
      row.gap ? jsx('div', { className: 'cs-opt-gap' }, `${row.id}-gap`) : null,
      jsxs('div', {
        'aria-current': index === at || undefined,
        className: index === at ? 'cs-opt-row on' : 'cs-opt-row',
        onClick: () => (row.pick ? row.pick() : onPoint(index)),
        role: 'listitem',
        children: [jsx('i', { children: '▶︎' }), jsx('b', { children: row.label }), jsx(Value, { row })]
      }, row.id)
    ])
  })
}
