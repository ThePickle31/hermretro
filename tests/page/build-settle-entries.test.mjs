// Which entry animations a conversation ends when it comes on screen (page/pages/build/transcript/reading-place.js).
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { firstSend, settleEntries } = await import('../../page/pages/build/transcript/reading-place.js')

test('a conversation that opens ends every entry animation and no other', () => {
  const animations = ['old', 'new', 'spinner'].map(target => ({
    animationName: target === 'spinner' ? 'cs-b-spin' : 'cs-b-in', effect: { target }, finished: false,
    finish() { this.finished = true }
  }))

  settleEntries({ getAnimations: () => animations })
  assert.deepEqual(animations.filter(animation => animation.finished).map(animation => animation.effect.target), ['old', 'new'])
  settleEntries(null)
})

test('only the one message that opened an empty conversation a moment ago arrives', () => {
  const sent = { kind: 'user', at: 9_500, submission: 'a' }

  assert.equal(firstSend([sent], 10_000), true)
  assert.equal(firstSend([{ ...sent, at: 5_000 }], 10_000), false)
  assert.equal(firstSend([{ kind: 'user', at: 9_500 }], 10_000), false)
  assert.equal(firstSend([{ kind: 'user', at: 1 }, { kind: 'assistant', at: 2 }, { ...sent, followup: true }], 10_000), false)
  assert.equal(firstSend([], 10_000), false)
})
