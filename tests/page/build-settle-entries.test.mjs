// Which entry animations a conversation ends when it comes on screen (page/pages/build/transcript/reading-place.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { justSent, settleEntries } = await import('../../page/pages/build/transcript/reading-place.js')

function conversation() {
  const turns = [{ contains: target => target === 'old' }, { contains: target => target === 'new' }]
  const animations = ['old', 'new', 'spinner'].map(target => ({
    animationName: target === 'spinner' ? 'cs-b-spin' : 'cs-b-in', effect: { target }, finished: false,
    finish() { this.finished = true }
  }))

  return { animations, element: { querySelectorAll: () => turns, getAnimations: () => animations } }
}
const finished = animations => animations.filter(animation => animation.finished).map(animation => animation.effect.target)

test('a conversation that opens ends every entry animation and no other', () => {
  const { animations, element } = conversation()

  settleEntries(element)
  assert.deepEqual(finished(animations), ['old', 'new'])
})

test('a message sent just now keeps its entry while what was there is settled', () => {
  const { animations, element } = conversation()

  settleEntries(element, true)
  assert.deepEqual(finished(animations), ['old'])
})

test('only a message sent from here within the last second counts as arriving', () => {
  assert.equal(justSent([{ kind: 'user', at: 9_500, submission: 'a' }], 10_000), true)
  assert.equal(justSent([{ kind: 'user', at: 5_000, submission: 'a' }], 10_000), false)
  assert.equal(justSent([{ kind: 'user', at: 9_500 }], 10_000), false)
  assert.equal(justSent([], 10_000), false)
  settleEntries(null)
})
