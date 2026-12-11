import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><div id="root"></div>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { jsx } = await import('react/jsx-runtime')
const { actionRow, choiceRow, infoRow, screenRow } = await import('#app/options/rows.js')
const { OptionRows } = await import('#app/options/menu/option-rows.js')
const { OptionsMenu } = await import('#app/options/menu/options-menu.js')

const SIZES = [{ id: 1, label: 'Small' }, { id: 2, label: 'Medium' }, { id: 3, label: 'Large' }]

const mount = async element => {
  const node = document.createElement('div')
  const root = createRoot(node)

  document.body.append(node)
  await act(async () => root.render(element))

  return { node, unmount: () => act(async () => root.unmount()) }
}

const hover = (row, type = 'pointermove', pointerType = 'mouse') => act(async () => { row.dispatchEvent(new dom.window.PointerEvent(type, { bubbles: true, pointerType })) })

test('moving the mouse over a row points the cursor at it, the keys carry on from there, and a row merely entered or touched is not pointed', async () => {
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), infoRow({ id: 'b', label: 'B' }), infoRow({ id: 'c', label: 'C' })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const rows = node.querySelectorAll('.cs-opt-row')
  const on = () => node.querySelector('.cs-opt-row.on b')?.textContent ?? null

  await hover(rows[2], 'pointerover')
  await hover(rows[2], 'pointerenter')
  await hover(rows[2], 'pointermove', 'touch')
  assert.equal(on(), null)
  await hover(rows[1])
  assert.equal(on(), 'B')
  await act(async () => { node.querySelector('.cs-opt-box').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })) })
  assert.equal(on(), 'C')
  await unmount()
})

test('moving the mouse over the row already pointed does not point it again', async () => {
  const hovered = []
  const rows = [infoRow({ id: 'a', label: 'A' }), infoRow({ id: 'b', label: 'B' })]
  const { node, unmount } = await mount(jsx(OptionRows, { at: 1, onHover: index => hovered.push(index), onPoint: () => {}, rows }))
  const [first, second] = node.querySelectorAll('.cs-opt-row')

  await hover(second)
  await hover(first)
  assert.deepEqual(hovered, [0])
  await unmount()
})

test('Enter after a click on a row\'s arrow and a move of the mouse runs the hovered row, not the clicked one', async () => {
  const chosen = []
  let ran = 0
  const tab = {
    id: 'form',
    label: 'Form',
    useRows: () => ({
      rows: [choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: id => chosen.push(id) }), actionRow({ id: 'go', label: 'Go', run: () => { ran += 1 } })]
    })
  }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const arrow = node.querySelector('button[aria-label="Next Size"]')

  arrow.focus()
  await act(async () => arrow.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })))
  await hover(node.querySelectorAll('.cs-opt-row')[1])
  await act(async () => { document.activeElement.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })) })

  assert.deepEqual([chosen, ran], [[2], 1])
  await unmount()
})

test('a button keeps its focus when the mouse moves over its own row', async () => {
  const tab = {
    id: 'form',
    label: 'Form',
    useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {} })] })
  }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const arrow = node.querySelector('button[aria-label="Next Size"]')

  arrow.focus()
  await hover(node.querySelectorAll('.cs-opt-row')[1])

  assert.equal(node.querySelector('.cs-opt-row.on b').textContent, 'Size')
  assert.ok(document.activeElement === arrow, 'the hovered row\'s own button keeps its focus')
  await unmount()
})

test('a text field in the menu keeps its focus when the mouse moves over a row', async () => {
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), infoRow({ id: 'b', label: 'B' })], below: jsx('input', { 'aria-label': 'Key' }) }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const input = node.querySelector('input')

  input.focus()
  await hover(node.querySelectorAll('.cs-opt-row')[1])

  assert.equal(node.querySelector('.cs-opt-row.on b').textContent, 'B')
  assert.ok(document.activeElement === input, 'the text field keeps its focus')
  await unmount()
})

const leave = (row, to, pointerType = 'mouse') => act(async () => { row.dispatchEvent(new dom.window.PointerEvent('pointerout', { bubbles: true, pointerType, relatedTarget: to })) })
const key = async (node, name) => {
  const event = new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })
  await act(async () => { node.querySelector('.cs-opt-box').dispatchEvent(event) })
  return event.defaultPrevented
}
const fire = async (target, type, name) => {
  const event = new dom.window.KeyboardEvent(type, { key: name, bubbles: true, cancelable: true, shiftKey: name === 'Shift' })
  await act(async () => { target.dispatchEvent(event) })
  return event.defaultPrevented
}
const activate = async (target, name) => {
  const held = await fire(target, 'keydown', name)
  const released = name === ' ' && await fire(target, 'keyup', name)
  if (!held && !released && target.tagName === 'BUTTON' && (name === 'Enter' || name === ' ')) await act(async () => target.click())
  return held || released
}
const mouseClick = async button => {
  await act(async () => { button.dispatchEvent(new dom.window.PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' })) })
  button.focus()
  await act(async () => button.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })))
}
const lit = node => [...node.querySelectorAll('.cs-opt-row.on, .cs-opt-row[aria-current], .cs-opt-tabs.at')].map(item => item.querySelector('b')?.textContent ?? 'tabs')
const threeRows = { id: 'form', label: 'Form', useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), infoRow({ id: 'b', label: 'B', gap: true }), infoRow({ id: 'c', label: 'C' })], beside: jsx('img', { alt: '' }) }) }

test('nothing is highlighted when the menu opens, nor on a screen a click opens', async () => {
  const screen = { title: 'Inner', useRows: () => ({ rows: [infoRow({ id: 'x', label: 'X' })] }) }
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), screenRow({ id: 'in', label: 'In', screen })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab, { ...tab, id: 'other', label: 'Other' }] }))

  assert.deepEqual(lit(node), [])
  await hover(node.querySelectorAll('.cs-opt-row')[1])
  await act(async () => node.querySelectorAll('.cs-opt-row')[1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })))
  assert.deepEqual([node.querySelector('h2').textContent, lit(node)], ['Options › Inner', []])
  await unmount()
})

test('the highlight goes the moment the mouse leaves its row, to the gap, the aside or out of the menu, and comes with the next row', async () => {
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [threeRows] }))
  const rows = node.querySelectorAll('.cs-opt-row')

  await hover(rows[0])
  await leave(rows[0], node.querySelector('.cs-opt-gap'))
  assert.deepEqual(lit(node), [])
  await hover(rows[1])
  assert.deepEqual(lit(node), ['B'])
  await leave(rows[1], node.querySelector('.cs-opt-aside img'))
  assert.deepEqual(lit(node), [])
  await hover(rows[2])
  await leave(rows[2], rows[1])
  await hover(rows[1])
  assert.deepEqual(lit(node), ['B'])
  await leave(rows[1], null)
  assert.deepEqual(lit(node), [])
  await unmount()
})

test('while nothing is highlighted ↑ or ↓ shows the remembered row without moving, then moves, and Enter, ← and → do nothing', async () => {
  const chosen = []
  let ran = 0
  const tab = {
    id: 'form',
    label: 'Form',
    useRows: () => ({ rows: [choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: id => chosen.push(id) }), actionRow({ id: 'go', label: 'Go', run: () => { ran += 1 } }), infoRow({ id: 'v', label: 'V' })] })
  }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const rows = node.querySelectorAll('.cs-opt-row')

  assert.deepEqual([await key(node, 'ArrowRight'), await key(node, 'ArrowLeft'), await key(node, 'Enter')], [false, false, false])
  assert.deepEqual([await key(node, 'ArrowDown'), lit(node)], [true, ['Size']])
  await key(node, 'ArrowDown')
  assert.deepEqual(lit(node), ['Go'])
  await leave(rows[0], null)
  assert.deepEqual(lit(node), ['Go'], 'leaving a row the keys left keeps the keys\' highlight')
  await hover(rows[1])
  await leave(rows[1], null)
  await key(node, 'Enter')
  await key(node, 'ArrowRight')
  assert.deepEqual([chosen, ran], [[], 0])
  await key(node, 'ArrowUp')
  assert.deepEqual(lit(node), ['Go'])
  await key(node, 'Enter')
  await key(node, 'ArrowUp')
  await key(node, 'ArrowRight')
  assert.deepEqual([chosen, ran, lit(node)], [[2], 1, ['Size']])
  await unmount()
})

test('hover then Enter runs the hovered row', async () => {
  const ran = []
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: ['a', 'b'].map(id => actionRow({ id, label: id, run: () => ran.push(id) })) }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))

  await hover(node.querySelectorAll('.cs-opt-row')[1])
  assert.equal(await key(node, 'Enter'), true)
  assert.deepEqual(ran, ['b'])
  await unmount()
})

test('the tab bar is highlighted only while the keys put the cursor there', async () => {
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [threeRows, { ...threeRows, id: 'other', label: 'Other' }] }))

  await key(node, 'ArrowUp')
  await key(node, 'ArrowUp')
  assert.deepEqual(lit(node), ['tabs'])
  await key(node, 'ArrowRight')
  assert.deepEqual([node.querySelector('[aria-selected="true"]').textContent, lit(node)], ['Other', ['tabs']])
  await act(async () => node.querySelector('[role="tab"]').click())
  assert.deepEqual([node.querySelector('[aria-selected="true"]').textContent, lit(node)], ['Form', []])
  await unmount()
})

test('a tap highlights its row and a touch leaving it does not take the highlight away', async () => {
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [threeRows] }))
  const rows = node.querySelectorAll('.cs-opt-row')

  await act(async () => rows[2].click())
  await leave(rows[2], null, 'touch')
  assert.deepEqual(lit(node), ['C'])
  await unmount()
})

test('a one-row screen a click opens offers ↑↓ until the key shows its row', async () => {
  const screen = { title: 'Inner', useRows: () => ({ rows: [actionRow({ id: 'r', label: 'Refresh', run: () => {} })] }) }
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [screenRow({ id: 'in', label: 'In', screen })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const hints = () => [...node.querySelectorAll('.cs-opt-foot kbd')].map(item => item.textContent)

  await act(async () => node.querySelector('.cs-opt-row').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })))
  assert.deepEqual(hints(), ['↑↓', '↵', 'Esc'])
  await key(node, 'ArrowDown')
  assert.deepEqual([lit(node), hints()], [['Refresh'], ['↵', 'Esc']])
  await unmount()
})

const sizeRows = { id: 'form', label: 'Form', useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {} })] }) }

test('a button the mouse clicked gives its focus back to the menu when the mouse leaves its row, so Enter acts on nothing hidden', async () => {
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [sizeRows] }))
  const arrow = node.querySelector('button[aria-label="Next Size"]')
  const row = node.querySelectorAll('.cs-opt-row')[1]

  await hover(row)
  await mouseClick(arrow)
  await leave(row, null)
  assert.deepEqual(lit(node), [])
  assert.ok(document.activeElement === node.querySelector('.cs-opt-box'), 'focus back on the menu')
  await unmount()
})

test('a key that moves no focus, Shift say, leaves the mouse\'s focus to be given back, and Enter then changes nothing', async () => {
  const chosen = []
  const tab = { ...sizeRows, useRows: () => ({ rows: [infoRow({ id: 'a', label: 'A' }), choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: id => chosen.push(id) })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const arrow = node.querySelector('button[aria-label="Next Size"]')
  const row = node.querySelectorAll('.cs-opt-row')[1]

  await hover(row)
  await mouseClick(arrow)
  await activate(arrow, 'Shift')
  await leave(row, null)
  assert.ok(document.activeElement === node.querySelector('.cs-opt-box'), 'focus back on the menu')
  await activate(document.activeElement, 'Enter')
  assert.deepEqual(chosen, [2])
  await unmount()
})

test('Enter and Space on a button the keys focused do nothing while its row is hidden, and work once a key shows it', async () => {
  const ran = []
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [actionRow({ id: 'go', label: 'Go', value: 'Go', run: () => ran.push('go') }), infoRow({ id: 'v', label: 'V' })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const button = node.querySelector('button[aria-label="Go"]')

  await key(node, 'Tab')
  button.focus()
  await activate(button, 'Enter')
  await activate(button, ' ')
  assert.deepEqual([ran, document.activeElement === button], [[], true])
  await activate(button, 'ArrowDown')
  button.focus()
  await activate(button, 'Enter')
  button.focus()
  await activate(button, ' ')
  assert.deepEqual(ran, ['go', 'go'])
  await unmount()
})

const startRows = chosen => ({ id: 'form', label: 'Form', useRows: () => ({ rows: [choiceRow({ id: 'start', label: 'Start with', choices: SIZES, current: 1, choose: id => chosen.push(id) }), actionRow({ id: 'model', label: 'Model', value: 'Model', run: () => {} })] }) })

test('Space released after the mouse took the highlight off its row is cancelled', async () => {
  const chosen = []
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [startRows(chosen)] }))
  const arrow = node.querySelector('button[aria-label="Next Start with"]')
  const row = node.querySelectorAll('.cs-opt-row')[0]

  await key(node, 'Tab')
  arrow.focus()
  await hover(row)
  const held = await fire(arrow, 'keydown', ' ')
  await leave(row, null)
  assert.deepEqual([held, await fire(arrow, 'keyup', ' ')], [false, true])
  await unmount()
})

test('Enter on a button the keys focused in a row other than the hovered one is cancelled', async () => {
  const chosen = []
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [startRows(chosen)] }))
  const arrow = node.querySelector('button[aria-label="Next Start with"]')

  await hover(node.querySelectorAll('.cs-opt-row')[1])
  await key(node, 'Tab')
  arrow.focus()
  assert.equal(await activate(arrow, 'Enter'), true)
  assert.deepEqual([chosen, lit(node)], [[], ['Model']])
  await unmount()
})

test('a click with no mouse behind it, as assistive tools send, acts on a row whose highlight is hidden', async () => {
  const chosen = []
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [startRows(chosen)] }))

  await act(async () => node.querySelector('button[aria-label="Next Start with"]').click())
  assert.deepEqual([chosen, lit(node)], [[2], ['Start with']])
  await unmount()
})

test('a button the keys focused keeps its focus when the mouse leaves its row', async () => {
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [sizeRows] }))
  const arrow = node.querySelector('button[aria-label="Next Size"]')
  const row = node.querySelectorAll('.cs-opt-row')[1]

  await key(node, 'Tab')
  arrow.focus()
  await hover(row)
  await leave(row, null)
  assert.ok(document.activeElement === arrow, 'the keys\' focus stays')
  await unmount()
})

test('a screen opener\'s ▶ opens its screen highlighted when Enter clicks it, and unhighlighted when the mouse does', async () => {
  const screen = { title: 'Inner', useRows: () => ({ rows: [infoRow({ id: 'x', label: 'X' })] }) }
  const tab = { id: 'form', label: 'Form', useRows: () => ({ rows: [screenRow({ id: 'in', label: 'In', value: 'Go', screen })] }) }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))
  const opened = async detail => {
    await act(async () => node.querySelector('button[aria-label="Go"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail })))
    const shown = lit(node)
    await key(node, 'Escape')
    return shown
  }

  assert.deepEqual([await opened(0), await opened(1)], [['X'], []])
  await unmount()
})
