import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { OptionRows } from './option-rows.js'
import { OPTION_TABS } from './tabs.js'

const HINTS = [['↑↓', 'Move'], ['←→', 'Change'], ['↵', 'Open'], ['Esc', 'Back']]
const SCREEN_HINTS = [['↑↓', 'Move'], ['↵', 'Choose'], ['Esc', 'Back']]
const TABS_ROW = -1

function nextTab(id, dir) {
  const index = OPTION_TABS.findIndex(tab => tab.id === id)

  return OPTION_TABS[(index + dir + OPTION_TABS.length) % OPTION_TABS.length].id
}

function OptionsBody({ view, ctx, studio, at, setAt, keys, onTab, onBack, onOpen }) {
  const { rows: listed, preview, aside, start = 0 } = view.useOptions({ ctx, studio, back: onBack })
  const rows = listed.map(row => (row.screen ? { ...row, open: () => onOpen(row.screen) } : row))
  const here = onTab ? at : at == null ? start : Math.max(0, rows.findIndex(item => item.id === at))
  const row = rows[here]
  const point = index => setAt(onTab ? index : rows[index]?.id)
  const next = step => Math.max(onTab ? TABS_ROW : 0, Math.min(rows.length - 1, here + step))
  const move = step => next(step) !== here && point(next(step))

  keys.current = (key, onBox) => {
    if (key === 'Escape') onBack()
    else if (key === 'ArrowUp') move(-1)
    else if (key === 'ArrowDown') move(1)
    else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const dir = key === 'ArrowLeft' ? -1 : 1

      if (here === TABS_ROW) onTab(dir)
      else row?.change?.(dir)
    } else if (key === 'Enter' && onBox) (row?.pick ?? row?.open)?.()
    else return false

    return true
  }

  return jsxs('div', {
    className: aside ? 'cs-opt-body aside' : 'cs-opt-body',
    role: onTab ? 'tabpanel' : undefined,
    children: [jsx(OptionRows, { at: here, onPoint: point, rows }), preview]
  })
}

function Title({ screens }) {
  if (!screens.length) {
    return jsx('h2', { children: 'Options' })
  }

  const titles = ['Options', ...screens.map(screen => screen.title)]

  return jsxs('h2', { children: [jsx('em', { children: `${titles.slice(0, -1).join(' › ')} › ` }), titles.at(-1)] })
}

export function OptionsMenu({ ctx, studio, onClose }) {
  const [tab, setTab] = useState(OPTION_TABS[0].id)
  const [at, setAt] = useState(0)
  const [screens, setScreens] = useState([])
  const box = useRef(null)
  const keys = useRef(null)
  const shown = OPTION_TABS.find(item => item.id === tab)
  const screen = screens.at(-1)

  useEffect(() => box.current?.focus?.({ preventScroll: true }), [screens.length])

  const pick = (id, cursor) => {
    setTab(id)
    setAt(cursor)
  }

  const switchTab = id => {
    pick(id, TABS_ROW)
    box.current?.focus?.({ preventScroll: true })
  }

  const body = screen
    ? { at: screen.at, onBack: () => setScreens(screens.slice(0, -1)), setAt: next => setScreens([...screens.slice(0, -1), { ...screen, at: next }]), view: screen }
    : { at, onBack: onClose, onTab: dir => switchTab(nextTab(tab, dir)), setAt, view: shown }

  const press = event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return
    }

    if (keys.current?.(event.key, event.target === event.currentTarget)) {
      event.preventDefault()
      event.stopPropagation()

      if (event.key.startsWith('Arrow')) {
        box.current?.focus?.({ preventScroll: true })
      }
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
        jsx(Title, { screens }),
        screen ? jsx('div', { className: 'cs-opt-gap' }) : jsx('div', {
          'aria-label': 'Options tabs',
          className: at === TABS_ROW ? 'cs-opt-tabs at' : 'cs-opt-tabs',
          role: 'tablist',
          children: OPTION_TABS.map(item =>
            jsx('button', { 'aria-selected': item.id === tab, onClick: () => pick(item.id, 0), role: 'tab', type: 'button', children: item.label }, item.id)
          )
        }),
        jsx(OptionsBody, { ...body, ctx, keys, onOpen: next => setScreens([...screens, { ...next, at: null }]), studio }, screen ? screens.map(item => item.title).join('/') : tab),
        jsx('div', {
          className: 'cs-opt-foot',
          children: (screen ? SCREEN_HINTS : HINTS).map(([key, label]) => jsxs('span', { children: [jsx('kbd', { children: key }), label] }, label))
        })
      ]
    })
  })
}
