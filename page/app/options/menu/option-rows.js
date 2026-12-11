import { jsx, jsxs, useLayoutEffect, useRef } from '#sdk'

const HINTS = [
  ['↑↓', 'Move', (rows, tabs, hidden) => rows.length + (tabs ? 1 : 0) > (hidden ? 0 : 1)],
  ['←→', 'Change', rows => rows.some(row => row.change)],
  ['↵', 'Open', rows => rows.some(row => row.open ?? row.screen)],
  ['↵', rows => rows.find(row => row.pick).verb, rows => rows.some(row => row.pick)],
  ['Esc', 'Back', () => true]
]

export function footHints(rows, tabs = false, hidden = false) {
  return HINTS.filter(([, , shows]) => shows(rows, tabs, hidden)).map(([key, label]) => [key, typeof label === 'function' ? label(rows) : label])
}

function Value({ row }) {
  const tone = row.tone ? `cs-opt-${row.tone}` : undefined

  if (row.pick && typeof row.picked === 'boolean') {
    return jsx('span', { className: row.picked ? 'cs-opt-picked' : 'cs-opt-dim', children: row.picked ? `✓ ${row.value}` : row.value })
  }

  if (row.open) {
    const open = event => {
      event.stopPropagation()
      row.open()
    }

    return jsxs('span', { className: tone, children: [row.value, jsx('button', { 'aria-label': row.value || row.label, onClick: open, type: 'button', children: '▶︎' })] })
  }

  if (!row.change) {
    return jsx('span', { className: tone, children: row.value })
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

  return jsxs('span', { className: tone, children: [step(-1, '◀︎', 'Previous'), row.value, step(1, '▶︎', 'Next')] })
}

const cancel = keys => event => keys.includes(event.key) && event.preventDefault()

export function OptionRows({ rows, at, onPoint, onHover, onLeave }) {
  const list = useRef(null)

  useLayoutEffect(() => {
    const shown = list.current
    const row = shown?.querySelector('.on')

    if (row && row.offsetTop < shown.scrollTop) {
      shown.scrollTop = row.offsetTop
    } else if (row && row.offsetTop + row.offsetHeight > shown.scrollTop + shown.clientHeight) {
      shown.scrollTop = row.offsetTop + row.offsetHeight - shown.clientHeight
    }
  }, [at, rows[at]?.note])

  return jsx('div', {
    className: 'cs-opt-list',
    ref: list,
    role: 'list',
    children: rows.flatMap((row, index) => [
      row.gap ? jsx('div', { className: 'cs-opt-gap' }, `${row.id}-gap`) : null,
      jsxs('div', {
        'aria-current': index === at || undefined,
        className: ['cs-opt-row', row.pick ? 'pick' : '', index === at ? 'on' : ''].filter(Boolean).join(' '),
        onClick: () => {
          onPoint(index)
          if (row.pick) row.pick()
          else if (row.screen) row.open()
        },
        onKeyDown: index === at ? undefined : cancel(['Enter', ' ']),
        onKeyUp: index === at ? undefined : cancel([' ']),
        onPointerMove: event => event.pointerType === 'mouse' && index !== at && onHover(index, event.currentTarget),
        onPointerLeave: event => event.pointerType === 'mouse' && index === at && onLeave(event.currentTarget),
        role: 'listitem',
        title: row.title,
        children: [jsx('i', { children: '▶︎' }), jsxs('b', { children: [row.label, row.note && jsx('small', { children: row.note })] }), jsx(Value, { row })]
      }, row.id)
    ])
  })
}
