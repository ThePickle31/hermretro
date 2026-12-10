import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { OptionRows } from './option-rows.js'
import { OPTION_TABS } from './tabs.js'

const HINTS = [['↑↓', 'Move'], ['←→', 'Change'], ['↵', 'Open'], ['Esc', 'Back']]
const TYPING = 'input, textarea, select, [contenteditable]'
const TABS_ROW = -1

function nextTab(id, dir) {
  const index = OPTION_TABS.findIndex(tab => tab.id === id)

  return OPTION_TABS[(index + dir + OPTION_TABS.length) % OPTION_TABS.length].id
}

function useMenuKeys(act) {
  const latest = useRef(act)
  latest.current = act

  useEffect(() => {
    const press = event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.target?.closest?.(TYPING)) {
        return
      }

      if (latest.current(event.key)) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    window.addEventListener('keydown', press, true)

    return () => window.removeEventListener('keydown', press, true)
  }, [])
}

function TabBody({ tab, ctx, at, setAt, onTab, onClose }) {
  const { rows, preview, aside } = tab.useOptions({ ctx })
  const row = rows[at]

  useMenuKeys(key => {
    if (key === 'Escape') onClose()
    else if (key === 'ArrowUp') setAt(Math.max(TABS_ROW, at - 1))
    else if (key === 'ArrowDown') setAt(Math.min(rows.length - 1, at + 1))
    else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const dir = key === 'ArrowLeft' ? -1 : 1

      if (at === TABS_ROW) onTab(nextTab(tab.id, dir))
      else row?.change?.(dir)
    } else if (key === 'Enter') row?.open?.()
    else return false

    return true
  })

  return jsxs('div', {
    className: aside ? 'cs-opt-body aside' : 'cs-opt-body',
    role: 'tabpanel',
    children: [jsx(OptionRows, { at, onPoint: setAt, rows }), preview]
  })
}

export function OptionsMenu({ ctx, onClose }) {
  const [tab, setTab] = useState(OPTION_TABS[0].id)
  const [at, setAt] = useState(0)
  const box = useRef(null)
  const shown = OPTION_TABS.find(item => item.id === tab)

  useEffect(() => box.current?.focus?.({ preventScroll: true }), [])

  const pick = (id, cursor) => {
    setTab(id)
    setAt(cursor)
  }

  return jsx('div', {
    className: 'cs-opt',
    children: jsxs('section', {
      'aria-label': 'Options',
      className: 'cs-opt-box',
      ref: box,
      tabIndex: -1,
      children: [
        jsx('h2', { children: 'Options' }),
        jsx('div', {
          'aria-label': 'Options tabs',
          className: at === TABS_ROW ? 'cs-opt-tabs at' : 'cs-opt-tabs',
          role: 'tablist',
          children: OPTION_TABS.map(item =>
            jsx('button', { 'aria-selected': item.id === tab, onClick: () => pick(item.id, 0), role: 'tab', type: 'button', children: item.label }, item.id)
          )
        }),
        jsx(TabBody, { at, ctx, onClose, onTab: id => pick(id, TABS_ROW), setAt, tab: shown }, tab),
        jsx('div', {
          className: 'cs-opt-foot',
          children: HINTS.map(([key, label]) => jsxs('span', { children: [jsx('kbd', { children: key }), label] }, label))
        })
      ]
    })
  })
}
