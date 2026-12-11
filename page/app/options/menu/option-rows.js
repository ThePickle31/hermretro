import { jsx, jsxs, useLayoutEffect, useRef } from '#sdk'

const HINTS = [['↑↓', 'Move'], ['←→', 'Change', row => row.change], ['↵', 'Open', row => row.open ?? row.screen], ['↵', 'Choose', row => row.pick], ['Esc', 'Back']]

export function footHints(rows) {
  return HINTS.filter(([, , shows]) => !shows || rows.some(shows)).map(([key, label]) => [key, label])
}

function Value({ row }) {
  if (row.pick) {
    return jsx('span', { className: row.picked ? 'cs-opt-picked' : 'cs-opt-dim', children: row.picked ? `✓ ${row.value}` : row.value })
  }

  const tone = row.tone ? `cs-opt-${row.tone}` : undefined

  if (row.open) {
    const open = event => {
      event.stopPropagation()
      row.open()
    }

    return jsxs('span', { className: tone, children: [row.value, jsx('button', { 'aria-label': row.value, onClick: open, type: 'button', children: '▶︎' })] })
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

  return jsxs('span', { children: [step(-1, '◀︎', 'Previous'), row.value, step(1, '▶︎', 'Next')] })
}

export function OptionRows({ rows, at, onPoint }) {
  const list = useRef(null)

  useLayoutEffect(() => {
    const shown = list.current
    const row = shown?.querySelector('.on')

    if (row && row.offsetTop < shown.scrollTop) {
      shown.scrollTop = row.offsetTop
    } else if (row && row.offsetTop + row.offsetHeight > shown.scrollTop + shown.clientHeight) {
      shown.scrollTop = row.offsetTop + row.offsetHeight - shown.clientHeight
    }
  }, [at])

  return jsx('div', {
    className: 'cs-opt-list',
    ref: list,
    role: 'list',
    children: rows.flatMap((row, index) => [
      row.gap ? jsx('div', { className: 'cs-opt-gap' }, `${row.id}-gap`) : null,
      jsxs('div', {
        'aria-current': index === at || undefined,
        className: ['cs-opt-row', row.pick ? 'pick' : '', index === at ? 'on' : ''].filter(Boolean).join(' '),
        onClick: () => (row.pick ?? (row.screen ? row.open : null) ?? (() => onPoint(index)))(),
        role: 'listitem',
        title: row.title,
        children: [jsx('i', { children: '▶︎' }), jsx('b', { children: row.label }), jsx(Value, { row })]
      }, row.id)
    ])
  })
}
