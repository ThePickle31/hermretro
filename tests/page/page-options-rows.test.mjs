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
const { actionRow, choiceRow, infoRow, itemRow, screenRow, toggleRow } = await import('#app/options/rows.js')
const { footHints, OptionRows } = await import('#app/options/menu/option-rows.js')
const { OptionsMenu } = await import('#app/options/menu/options-menu.js')

const SIZES = [{ id: 1, label: 'Small' }, { id: 2, label: 'Medium' }, { id: 3, label: 'Large' }]
const labels = (rows, tabs) => footHints(rows, tabs).map(([key, label]) => `${key} ${label}`)

test('choiceRow shows the current choice and its arrows step through the choices, wrapping round', () => {
  const chosen = []
  const row = choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 3, choose: id => chosen.push(id) })

  assert.equal(row.value, 'Large')
  row.change(1)
  row.change(-1)
  assert.deepEqual(chosen, [1, 2])
})

test('choiceRow falls back to the first choice and changes nothing when locked or with one choice', () => {
  assert.equal(choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 9, choose: () => {} }).value, 'Small')
  assert.equal(choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 2, choose: () => {}, locked: true }).change, null)
  assert.equal(choiceRow({ id: 'size', label: 'Size', choices: SIZES.slice(0, 1), current: 1, choose: () => {} }).change, null)
  assert.equal(choiceRow({ id: 'size', label: 'Size', choices: [], current: 1, choose: () => {} }).value, '')
})

test('toggleRow is On or Off and sets the other', () => {
  const set = []
  const on = toggleRow({ id: 'fast', label: 'Fast', on: true, set: value => set.push(value) })

  assert.equal(on.value, 'On')
  assert.equal(toggleRow({ id: 'fast', label: 'Fast', on: false, set: () => {} }).value, 'Off')
  on.change(1)
  assert.deepEqual(set, [false])
  assert.equal(toggleRow({ id: 'fast', label: 'Fast', on: true, set: () => {}, locked: true }).change, null)
})

test('actionRow runs its action, and without one shows no ▶', () => {
  const run = () => {}

  assert.deepEqual(actionRow({ id: 'skins', label: 'Your skins', value: 'Open folder', run }), { id: 'skins', label: 'Your skins', value: 'Open folder', gap: false, tone: undefined, note: undefined, open: run })
  assert.equal(actionRow({ id: 'skins', label: 'Your skins' }).open, null)
  assert.equal(actionRow({ id: 'skins', label: 'Your skins' }).value, '')
})

test('screenRow carries its screen, infoRow only its value, and every kind takes gap, tone and note', () => {
  const screen = { title: 'Model', useRows: () => ({ rows: [] }) }

  assert.equal(screenRow({ id: 'model', label: 'Model', screen }).screen, screen)
  assert.deepEqual(infoRow({ id: 'version', label: 'Version', value: '1.0' }), { id: 'version', label: 'Version', value: '1.0', gap: false, tone: undefined, note: undefined })
  for (const make of [choiceRow, toggleRow, actionRow, screenRow, infoRow, itemRow]) {
    const row = make({ id: 'x', label: 'X', choices: SIZES, current: 1, choose: () => {}, set: () => {}, gap: true, tone: 'warn', note: 'Why' })

    assert.deepEqual([row.gap, row.tone, row.note], [true, 'warn', 'Why'], make.name)
  }
})

test('itemRow is a list entry: picked or not, chosen as a whole', () => {
  const choose = () => {}
  const row = itemRow({ id: 'a:m', label: 'M', title: 'm-1', value: 'A', picked: true, choose })

  assert.deepEqual([row.picked, row.pick, row.title, row.value], [true, choose, 'm-1', 'A'])
})

test('itemRow names its ↵ verb, changes through choices as choiceRow does, and carries a tone', () => {
  const switched = []
  const row = itemRow({ id: 'p', label: 'P', value: 'Add key', tone: 'good', verb: 'Add key', choose: () => {}, choices: SIZES, current: 3, switchTo: id => switched.push(id) })

  assert.equal(row.verb, 'Add key')
  row.change(1)
  row.change(-1)
  assert.deepEqual(switched, [1, 2])
  assert.deepEqual([row.picked, row.tone, row.value], [undefined, 'good', 'Add key'])
  assert.equal(itemRow({ id: 'p', label: 'P', choose: () => {} }).verb, 'Choose')
  assert.equal(itemRow({ id: 'p', label: 'P', choose: () => {} }).change, undefined)
  assert.equal(itemRow({ id: 'p', label: 'P', choose: () => {}, choices: SIZES.slice(0, 1), current: 1, switchTo: () => {} }).change, null)
  assert.deepEqual(labels([row], true), ['↑↓ Move', '←→ Change', '↵ Add key', 'Esc Back'])
})

test('the hints name only what the rows shown do, in a fixed order', () => {
  const choice = choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {} })
  const locked = toggleRow({ id: 'fast', label: 'Fast', on: true, locked: true })
  const screen = screenRow({ id: 'model', label: 'Model', screen: {} })
  const action = actionRow({ id: 'skins', label: 'Your skins', run: () => {} })
  const item = itemRow({ id: 'm', label: 'M', value: 'A', picked: false, choose: () => {} })

  assert.deepEqual(labels([screen, choice]), ['↑↓ Move', '←→ Change', '↵ Open', 'Esc Back'])
  assert.deepEqual(labels([choice], true), ['↑↓ Move', '←→ Change', 'Esc Back'])
  assert.deepEqual(labels([action, item]), ['↑↓ Move', '↵ Open', '↵ Choose', 'Esc Back'])
  assert.deepEqual(labels([locked, infoRow({ id: 'v', label: 'V' }), actionRow({ id: 'r', label: 'R' })]), ['↑↓ Move', 'Esc Back'])
})

test('↑↓ Move shows only where there is somewhere to move: a second row, or the tab bar above a tab', () => {
  const item = itemRow({ id: 'm', label: 'M', value: 'A', picked: false, choose: () => {} })

  assert.deepEqual(labels([item]), ['↵ Choose', 'Esc Back'])
  assert.deepEqual(labels([]), ['Esc Back'])
  assert.deepEqual(labels([], true), ['Esc Back'])
  assert.deepEqual(labels([item], true), ['↑↓ Move', '↵ Choose', 'Esc Back'])
})

test('↑↓ shows on a single row while the cursor is hidden, since a key brings it back', () => {
  const item = itemRow({ id: 'm', label: 'M', value: 'A', picked: false, choose: () => {} })

  assert.deepEqual(footHints([item], false, true).map(([key]) => key), ['↑↓', '↵', 'Esc'])
  assert.deepEqual(footHints([], false, true).map(([key]) => key), ['Esc'])
})

const mount = async element => {
  const node = document.createElement('div')
  const root = createRoot(node)

  document.body.append(node)
  await act(async () => root.render(element))

  return { node, unmount: () => act(async () => root.unmount()) }
}

test('a tone colours a choice, a plain value and an unpicked entry, and a picked entry keeps its ✓', async () => {
  const rows = [
    choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {}, tone: 'warn' }),
    infoRow({ id: 'version', label: 'Version', value: '1.0', tone: 'good' }),
    actionRow({ id: 'reset', label: 'Reset', run: () => {}, tone: 'danger' }),
    { ...itemRow({ id: 'p', label: 'P', value: 'Ready', choose: () => {}, tone: 'good' }), picked: undefined },
    itemRow({ id: 'm', label: 'M', value: 'A', picked: true, choose: () => {}, tone: 'warn' }),
    itemRow({ id: 'n', label: 'N', value: 'B', picked: false, choose: () => {} })
  ]
  const { node, unmount } = await mount(jsx(OptionRows, { at: 0, onPoint: () => {}, rows }))
  const values = [...node.querySelectorAll('.cs-opt-row > span')].map(span => [span.className, span.textContent.replace(/[◀▶︎]/g, '')])

  assert.deepEqual(values, [['cs-opt-warn', 'Small'], ['cs-opt-good', '1.0'], ['cs-opt-danger', ''], ['cs-opt-good', 'Ready'], ['cs-opt-picked', '✓ A'], ['cs-opt-dim', 'B']])
  await unmount()
})

test('a note is drawn inside its row\'s label, and a row without one draws none', async () => {
  const rows = [
    choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {}, note: 'Deleted with Games' }),
    infoRow({ id: 'version', label: 'Version', value: '1.0' })
  ]
  const { node, unmount } = await mount(jsx(OptionRows, { at: 0, onPoint: () => {}, rows }))
  const notes = [...node.querySelectorAll('.cs-opt-row > b')].map(label => label.querySelector('small')?.textContent)

  assert.deepEqual(notes, ['Deleted with Games', undefined])
  await unmount()
})

test('changing a row with its arrows points the cursor at that row first', async () => {
  const chosen = []
  const tab = {
    id: 'form',
    label: 'Form',
    useRows: () => ({
      rows: [infoRow({ id: 'v', label: 'V' }), choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: id => chosen.push(id) })]
    })
  }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => {}, tabs: [tab] }))

  await act(async () => node.querySelector('button[aria-label="Next Size"]').click())

  assert.deepEqual([chosen, node.querySelector('.cs-opt-row.on b').textContent], [[2], 'Size'])
  await unmount()
})

test('keys pressed inside a dialog stay the dialog\'s: the menu neither moves, changes nor closes', async () => {
  const chosen = []
  let closed = 0
  const tab = {
    id: 'form',
    label: 'Form',
    useRows: () => ({
      rows: [choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: id => chosen.push(id) }), infoRow({ id: 'v', label: 'V' })],
      dialog: jsx('input', { 'aria-label': 'Key' })
    })
  }
  const { node, unmount } = await mount(jsx(OptionsMenu, { ctx: {}, studio: {}, onClose: () => { closed += 1 }, tabs: [tab, { ...tab, id: 'other', label: 'Other' }] }))
  const input = node.querySelector('.cs-opt-dlg-slot input')
  const press = async key => {
    const event = new dom.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
    await act(async () => { input.dispatchEvent(event) })
    return event.defaultPrevented
  }

  input.focus()
  const taken = [await press('ArrowRight'), await press('ArrowLeft'), await press('ArrowDown'), await press('Escape')]

  assert.deepEqual(taken, [false, false, false, false])
  assert.deepEqual([chosen, closed, node.querySelector('.cs-opt-row.on b')?.textContent], [[], 0, undefined])
  assert.equal(node.querySelector('.cs-opt-tabs [aria-selected="true"]').textContent, 'Form')
  await unmount()
})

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
  await act(async () => arrow.click())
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
  arrow.focus()
  await act(async () => arrow.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })))
  await leave(row, null)
  assert.deepEqual(lit(node), [])
  assert.ok(document.activeElement === node.querySelector('.cs-opt-box'), 'focus back on the menu')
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
