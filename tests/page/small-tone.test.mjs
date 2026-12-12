import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { Small } = await import('#shared/ui/text.js')

test('Small accepts plain and warn tones and rejects unknown tones at runtime', () => {
  assert.equal(Small({ children: 'plain' }).props.className, 'cs-small')
  assert.equal(Small({ children: 'plain', tone: undefined }).props.className, 'cs-small')
  assert.equal(Small({ children: 'warn', tone: 'warn' }).props.className, 'cs-small cs-warn')
  assert.throws(() => Small({ children: 'bad', tone: 'bad' }), RangeError)
})
