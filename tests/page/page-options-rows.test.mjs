import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { actionRow, choiceRow, infoRow, itemRow, screenRow, toggleRow } = await import('#app/options/rows.js')
const { footHints } = await import('#app/options/menu/option-rows.js')

const SIZES = [{ id: 1, label: 'Small' }, { id: 2, label: 'Medium' }, { id: 3, label: 'Large' }]
const labels = rows => footHints(rows).map(([key, label]) => `${key} ${label}`)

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

  assert.deepEqual(actionRow({ id: 'skins', label: 'Your skins', value: 'Open folder', run }), { id: 'skins', label: 'Your skins', value: 'Open folder', gap: false, tone: undefined, open: run })
  assert.equal(actionRow({ id: 'skins', label: 'Your skins' }).open, null)
  assert.equal(actionRow({ id: 'skins', label: 'Your skins' }).value, '')
})

test('screenRow carries its screen, infoRow only its value, and every kind takes gap and tone', () => {
  const screen = { title: 'Model', useRows: () => ({ rows: [] }) }

  assert.equal(screenRow({ id: 'model', label: 'Model', screen }).screen, screen)
  assert.deepEqual(infoRow({ id: 'version', label: 'Version', value: '1.0' }), { id: 'version', label: 'Version', value: '1.0', gap: false, tone: undefined })
  for (const make of [choiceRow, toggleRow, actionRow, screenRow, infoRow, itemRow]) {
    const row = make({ id: 'x', label: 'X', choices: SIZES, current: 1, choose: () => {}, set: () => {}, gap: true, tone: 'warn' })

    assert.deepEqual([row.gap, row.tone], [true, 'warn'], make.name)
  }
})

test('itemRow is a list entry: picked or not, chosen as a whole', () => {
  const choose = () => {}
  const row = itemRow({ id: 'a:m', label: 'M', title: 'm-1', value: 'A', picked: true, choose })

  assert.deepEqual([row.picked, row.pick, row.title, row.value], [true, choose, 'm-1', 'A'])
})

test('the hints name only what the rows shown do, in a fixed order', () => {
  const choice = choiceRow({ id: 'size', label: 'Size', choices: SIZES, current: 1, choose: () => {} })
  const locked = toggleRow({ id: 'fast', label: 'Fast', on: true, locked: true })
  const screen = screenRow({ id: 'model', label: 'Model', screen: {} })
  const action = actionRow({ id: 'skins', label: 'Your skins', run: () => {} })
  const item = itemRow({ id: 'm', label: 'M', value: 'A', picked: false, choose: () => {} })

  assert.deepEqual(labels([screen, choice]), ['↑↓ Move', '←→ Change', '↵ Open', 'Esc Back'])
  assert.deepEqual(labels([choice]), ['↑↓ Move', '←→ Change', 'Esc Back'])
  assert.deepEqual(labels([action]), ['↑↓ Move', '↵ Open', 'Esc Back'])
  assert.deepEqual(labels([item]), ['↑↓ Move', '↵ Choose', 'Esc Back'])
  assert.deepEqual(labels([locked, infoRow({ id: 'v', label: 'V' }), actionRow({ id: 'r', label: 'R' })]), ['↑↓ Move', 'Esc Back'])
  assert.deepEqual(labels([]), ['↑↓ Move', 'Esc Back'])
})
