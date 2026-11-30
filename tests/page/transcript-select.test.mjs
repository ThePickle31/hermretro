// The Build chat's words can be selected and copied inside Hermes Desktop, which turns selection off for its whole
// window (body { user-select: none }) and back on only in its own chat (page/pages/build/transcript/transcript.css.js).
import assert from 'node:assert/strict'
import test from 'node:test'

import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { PAGES } = await import('#pages/index.js')
const { composeStyles } = await import('../../page/app/style.js')

const DESKTOP = 'body { user-select: none; } button { user-select: none; }'

test('the messages, questions and card text are selectable; their buttons are not', () => {
  const dom = new JSDOM(`<!doctype html><style>${DESKTOP}</style><style>${composeStyles(PAGES)}</style><body><div class="cs-page">
    <div class="cs-b-user" id="user"><span>hello</span></div>
    <div class="cs-b-agent" id="agent"><p>a reply</p><button id="button">Retry</button></div>
    <div class="cs-b-card bad"><p id="card">Something failed</p></div>
    <p class="cs-b-qt" id="question">How should the bird fly?</p>
  </div></body>`)
  const selection = id => dom.window.getComputedStyle(dom.window.document.getElementById(id)).getPropertyValue('user-select')
  assert.deepEqual(
    ['user', 'agent', 'card', 'question', 'button'].map(selection),
    ['text', 'text', 'text', 'text', 'none']
  )
})
