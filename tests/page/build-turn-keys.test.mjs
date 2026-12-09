// A turn keeps its key when what came before it changes (page/pages/build/transcript/turns.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { deriveTurns } = await import('../../page/pages/build/transcript/turns.js')
const { keepPlace, placeLimit, returnToPlace } = await import('../../page/pages/build/transcript/reading-place.js')

test('dropping a thought from an earlier turn leaves every turn its key', () => {
  const held = { kind: 'thought', text: 'hm', held: true }
  const items = [{ kind: 'user', text: 'one' }, held, { kind: 'assistant', text: 'done' }, { kind: 'end' }, { kind: 'user', text: 'two' }, { kind: 'assistant', text: 'ok' }]
  const keys = list => deriveTurns(list).map(turn => turn.key)

  assert.deepEqual(keys(items), ['t0', 't1'])
  assert.deepEqual(keys(items.filter(item => item !== held)), keys(items))
})

const box = (top, bottom) => ({ getBoundingClientRect: () => ({ top, bottom }) })

// A scroller showing 100–500 px, with turns as [key, top, bottom, parts as [top, bottom]].
function view(turns) {
  const nodes = turns.map(([key, top, bottom, parts = []]) => {
    const turn = { ...box(top, bottom), dataset: { turn: key }, closest: () => turn }

    turn.querySelectorAll = () => parts.map(([partTop, partBottom]) => ({ ...box(partTop, partBottom), closest: () => turn }))
    turn.parts = turn.querySelectorAll()
    turn.querySelectorAll = () => turn.parts

    return turn
  })

  return { ...box(100, 500), scrollTop: 0, querySelectorAll: () => nodes }
}
const turns = count => Array.from({ length: count }, (_, index) => ({ key: `t${index}` }))

test('a conversation left above its end is returned to the part of the turn its reader was at', () => {
  keepPlace('st-a', view([['t3', -200, 40, [[-200, 40]]], ['t4', 60, 700, [[60, 90], [130, 700]]]]), false)
  assert.equal(placeLimit('st-a', turns(50), 40), 46, 'enough turns to draw the one they read')
  assert.equal(placeLimit('st-a', turns(6), 40), 40)

  const later = view([['t4', 400, 1040, [[400, 430], [470, 1040]]]])

  returnToPlace('st-a', later)
  assert.equal(later.scrollTop, 340, 'the part that started the view is back where it was, whatever was added since')
})

test('a turn that grew shorter while away is still what the reader comes back to', () => {
  keepPlace('st-c', view([['t4', -500, 900, []]]), false)

  const folded = view([['t4', 300, 500, []], ['t5', 500, 2000, []]])

  returnToPlace('st-c', folded)
  assert.equal(folded.scrollTop, 336, 'its last 64 px are at the top of the view, not the turn after it')
})

test('one followed to its end, or whose turn is gone, opens at its end', () => {
  keepPlace('st-a', view([['t4', 60, 300, []]]), true)
  assert.equal(placeLimit('st-a', turns(50), 40), null)
  keepPlace('st-b', view([['t9', 60, 300, []]]), false)
  assert.equal(placeLimit('st-b', turns(3), 40), null)
})
