import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { OPTION_TABS } from '#app/options/tabs.js'
import { footHints, OptionRows } from './option-rows.js'

const TABS_ROW = -1

function nextTab(tabs, id, dir) {
  const index = tabs.findIndex(tab => tab.id === id)

  return tabs[(index + dir + tabs.length) % tabs.length].id
}

function OptionsBody({ view, ctx, studio, bar, at, setAt, lit, setLit, keys, onTab, onBack, onOpen, onRun, onHover, onLeave }) {
  const { rows: listed, beside, below, dialog, start = 0 } = view.useRows({ ctx, studio, back: onBack })
  const rows = listed.filter(Boolean).map((row, index) => {
    const run = row.screen ? () => onOpen(row.screen) : row.open
    const change = row.change && (dir => { point(index); row.change(dir) })

    return { ...row, change, open: run && (() => { point(index); run(); onRun() }) }
  })
  const here = onTab ? at : at == null ? start : Math.max(0, rows.findIndex(item => item.id === at))
  const row = rows[here]
  const point = index => {
    setAt(onTab ? index : rows[index]?.id)
    setLit(true)
  }
  const next = step => Math.max(onTab ? TABS_ROW : 0, Math.min(rows.length - 1, here + step))
  const move = step => next(step) !== here && point(next(step))

  keys.current = (key, onBox) => {
    if (key === 'Escape') onBack()
    else if (!lit) return key === 'ArrowUp' || key === 'ArrowDown'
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

  return [
    jsxs('div', {
      className: 'cs-opt-main',
      inert: Boolean(dialog) || undefined,
      children: [
        bar,
        jsxs('div', {
          className: beside ? 'cs-opt-body aside' : 'cs-opt-body',
          role: onTab ? 'tabpanel' : undefined,
          children: [jsx(OptionRows, { at: lit ? here : null, onHover: (index, row) => { point(index); onHover(row) }, onLeave: row => { setLit(false); onLeave(row) }, onPoint: point, rows }), beside && jsx('div', { className: 'cs-opt-aside', children: beside }), below]
        }),
        jsx('div', {
          className: 'cs-opt-foot',
          children: footHints(rows, Boolean(onTab), !lit).map(([key, label]) => jsxs('span', { children: [jsx('kbd', { children: key }), label] }, label))
        })
      ]
    }, 'main'),
    dialog && jsx('div', { className: 'cs-opt-dlg-slot', onKeyDown: event => event.stopPropagation(), children: dialog }, 'dialog')
  ]
}

function Title({ screens }) {
  if (!screens.length) {
    return jsx('h2', { children: 'Options' })
  }

  const titles = ['Options', ...screens.map(screen => screen.title)]

  return jsxs('h2', { children: [jsx('em', { children: `${titles.slice(0, -1).join(' › ')} › ` }), titles.at(-1)] })
}

export function OptionsMenu({ ctx, studio, onClose, tabs = OPTION_TABS }) {
  const [tab, setTab] = useState(tabs[0].id)
  const [at, setAt] = useState(0)
  const [{ screens, lit }, setStack] = useState({ screens: [], lit: false })
  const box = useRef(null)
  const keys = useRef(null)
  const clicked = useRef(false)
  const pointing = useRef(false)
  const pointerFocus = useRef(null)
  const shown = tabs.find(item => item.id === tab)
  const screen = screens.at(-1)

  useEffect(() => box.current?.focus?.({ preventScroll: true }), [screens.length])

  const pick = (id, cursor) => {
    setTab(id)
    setAt(cursor)
    setLit(false)
  }

  const setLit = shown => setStack(stack => ({ ...stack, lit: shown }))
  const setScreens = change => setStack(stack => ({ ...stack, screens: change(stack.screens) }))

  const turn = change => {
    const shown = !clicked.current

    setStack(stack => {
      const next = change(stack.screens)

      return next === stack.screens ? stack : { screens: next, lit: shown }
    })
  }

  const switchTab = id => {
    pick(id, TABS_ROW)
    box.current?.focus?.({ preventScroll: true })
  }

  const body = screen
    ? { at: screen.at, onBack: () => turn(list => (list.at(-1)?.key === screen.key ? list.slice(0, -1) : list)), setAt: next => setScreens(list => [...list.slice(0, -1), { ...list.at(-1), at: next }]), view: screen }
    : { at, onBack: onClose, onTab: dir => switchTab(nextTab(tabs, tab, dir)), setAt, view: shown }

  const press = event => {
    clicked.current = false
    pointing.current = false

    if (!lit && (event.key === 'Enter' || event.key === ' ') && event.target.closest('.cs-opt-row')) {
      event.preventDefault()
      return
    }

    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return
    }

    if (keys.current?.(event.key, event.target === event.currentTarget)) {
      setLit(true)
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
      onClickCapture: event => { clicked.current = event.detail > 0 },
      onFocus: event => { pointerFocus.current = pointing.current ? event.target : null },
      onKeyDown: press,
      onPointerDown: () => { pointing.current = true },
      ref: box,
      tabIndex: -1,
      children: [
        jsx(Title, { screens }),
        jsx(OptionsBody, {
          ...body,
          bar: screen ? jsx('div', { className: 'cs-opt-gap' }) : jsx('div', {
            'aria-label': 'Options tabs',
            className: lit && at === TABS_ROW ? 'cs-opt-tabs at' : 'cs-opt-tabs',
            role: 'tablist',
            children: tabs.map(item =>
              jsx('button', { 'aria-selected': item.id === tab, onClick: () => pick(item.id, 0), role: 'tab', type: 'button', children: item.label }, item.id)
            )
          }),
          ctx,
          keys,
          lit,
          onHover: row => {
            const focused = box.current?.querySelector('button:focus')

            if (focused && !row.contains(focused)) box.current.focus({ preventScroll: true })
          },
          onLeave: row => {
            const focused = row.ownerDocument.activeElement

            if (focused === pointerFocus.current && row.contains(focused)) box.current.focus({ preventScroll: true })
          },
          onRun: () => box.current?.focus?.({ preventScroll: true }),
          onOpen: next => turn(list => [...list, { ...next, at: null, key: Symbol(next.title) }]),
          setLit,
          studio
        }, screen ? screens.map(item => item.title).join('/') : tab)
      ]
    })
  })
}
