// What the player frame forwards to the page as logs never carries the token in the frame's own address.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { withoutToken } from '../../page/frame/post.js'

test('the frame\'s token is struck out of what it forwards', () => {
  const token = 'ab'.repeat(32)
  const pathname = `/${token}/rom-${'0'.repeat(64)}/index.html`
  const stack = `Error: boot failed\n    at http://127.0.0.1:1/${token}/rom-x/js/script.js:156\n    at http://127.0.0.1:1/${token}/js/x.js:1`

  assert.equal(withoutToken(stack, pathname), stack.replaceAll(token, '…'))
  assert.ok(!withoutToken(stack, pathname).includes(token))
  assert.equal(withoutToken('nothing to strike', '/'), 'nothing to strike')
})
