import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { OptionRows } from './option-rows.js'
import { OPTION_TABS } from './tabs.js'

const HINTS = [['↑↓', 'Move'], ['←→', 'Change'], ['↵', 'Open'], ['Esc', 'Back']]
const TABS_ROW = -1

function nextTab(id, dir) {
  const index = OPTION_TABS.findIndex(tab => tab.id === id)

  return OPTION_TABS[(index + dir + OPTION_TABS.length) % OPTION_TABS.length].id
}

function TabBody({ tab, ctx, studio, at, setAt, keys, onTab, onClose }) {
  const { rows, preview, aside } = tab.useOptions({ ctx, studio })
  const row = rows[at]

  keys.current = (key, onBox) => {
    if (key === 'Escape') onClose()
    else if (key === 'ArrowUp') setAt(Math.max(TABS_ROW, at - 1))
    else if (key === 'ArrowDown') setAt(Math.min(rows.length - 1, at + 1))
    else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const dir = key === 'ArrowLeft' ? -1 : 1

      if (at === TABS_ROW) onTab(nextTab(tab.id, dir))
      else row?.change?.(dir)
    } else if (key === 'Enter' && onBox) row?.open?.()
    else return false

    return true
  }

  return jsxs('div', {
    className: aside ? 'cs-opt-body aside' : 'cs-opt-body',
    role: 'tabpanel',
    children: [jsx(OptionRows, { at, onPoint: setAt, rows }), preview]
  })
}

export function OptionsMenu({ ctx, studio, onClose }) {
  const [tab, setTab] = useState(OPTION_TABS[0].id)
  const [at, setAt] = useState(0)
  const box = useRef(null)
  const keys = useRef(null)
  const shown = OPTION_TABS.find(item => item.id === tab)

  useEffect(() => box.current?.focus?.({ preventScroll: true }), [])

  const pick = (id, cursor) => {
    setTab(id)
    setAt(cursor)
  }

  const switchTab = id => {
    pick(id, TABS_ROW)
    box.current?.focus?.({ preventScroll: true })
  }

  const press = event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return
    }

    if (keys.current?.(event.key, event.target === event.currentTarget)) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return jsx('div', {
    className: 'cs-opt',
    children: jsxs('section', {
      'aria-label': 'Options',
      className: 'cs-opt-box',
      onKeyDown: press,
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
        jsx(TabBody, { at, ctx, keys, onClose, onTab: switchTab, setAt, studio, tab: shown }, tab),
        jsx('div', {
          className: 'cs-opt-foot',
          children: HINTS.map(([key, label]) => jsxs('span', { children: [jsx('kbd', { children: key }), label] }, label))
        })
      ]
    })
  })
}
