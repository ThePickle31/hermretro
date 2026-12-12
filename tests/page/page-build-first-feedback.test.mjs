import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogPost, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
  const game = frogPost({
    rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' },
    card: { controls: { Left: 'Steer', Right: 'Steer', A: 'Accelerate' } }
  })
  buildScenario({ selected: game.id })
  scenario.games = answered({ games: [game] })
  scenario.player = { isPending: true, isFetching: true }
  const stored = 'st-fresh-feedback'
  scenario.byMethod['session.create'] = { session_id: 'rt-of-' + stored, stored_session_id: stored, messages: [] }
  scenario.byMethod['session.resume'] = resumeConversation()
  scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
  scenario.byMethod['plugin.hermretro.build'] = () => {
    scenario.games = answered({ games: [{ ...game, session: { storedId: stored } }] })
    return { ok: true }
  }
  scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [{ name: 'Frog sprite', path: '/project/frog.png', kind: 'sprite' }] })
  scenario.byMethod['prompt.submit'] = () => { throw new Error('Unavailable') }
  let view = await mount(page)
  await settle(100)
  const composer = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
  const press = selector => act(async () => { view.node.querySelector(selector).click() })
  await press('[aria-label="Mention an asset"]')
  await settle()
  await press('.cs-b-mention-row')
  await typeInto(composer(), 'Keep this for later')
  await press('.cs-b-pc-go')
  await settle()
  check('a pending player accepts no transient drafts', () => {
    assert.ok(view.node.querySelector('.cs-ip'))
    assert.ok(!view.node.querySelector('.cs-pt-footer'))
  })
  scenario.player = answered({
    url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html', romSha256: 'w1', buildId: 'frog-build', skins: []
  })
  await view.rerender()
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const ready = async () => {
    const frame = view.node.querySelector('.cs-ip iframe').contentWindow
    const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
    frame.postMessage = cmd => {
      if (cmd.type === 'snap') post({ cs: 'snap', id: cmd.id, url: '' })
    }
    await act(async () => { post({ cs: 'state', controls: { a: ['u'] } }) })
  }
  await ready()
  const ip = () => view.node.querySelector('.cs-ip')
  check('custom A and partial directions use the loaded bindings and only the supplied actions', () => {
    const controls = ip().querySelector('.cs-pc').textContent
    assert.match(controls, /SteerLeft \/ Right.*Up \/ Down.*AccelerateA buttonU/)
    assert.doesNotMatch(controls, /Move|buttonZ/)
  })
  await click('Report issue', ip())
  await typeInto(ip().querySelector('textarea'), 'First draft')
  await press('[aria-label="Back to free play"]')
  await press('[aria-label="Playtest"]')
  await typeInto(ip().querySelector('textarea'), 'Discard me')
  await click('Cancel', ip())
  await click('Review (1)', ip())
  check('Cancel on a game without checks restores its previous issue', () => {
    assert.match(ip().textContent, /First draft/)
    assert.doesNotMatch(ip().textContent, /Discard me/)
  })
  await press('[aria-label="Remove Report issue"]')
  await click('Cancel', ip())
  check('Cancel after removing the last issue leaves it removed', () => {
    assert.doesNotMatch(ip().textContent, /Review/)
  })
  await click('Report issue', ip())
  assert.equal(ip().querySelector('textarea').value, '')
  await typeInto(ip().querySelector('textarea'), 'Engine cuts out')
  await press('.cs-pt-panel .go')
  await press('.cs-pt-panel .go')
  await settle(100)
  check('a failed first submission has one retry owner', () => {
    assert.match(view.node.textContent, /Unavailable/)
    assert.doesNotMatch(view.node.textContent, /Try again/)
    assert.match(ip().textContent, /Review \(1\)/)
  })
  await view.close()
  view = await mount(page)
  await settle(100)
  check('the newly bound conversation owns the existing text and attachment after reopening', () => {
    assert.equal(composer().value, 'Keep this for later')
    assert.ok(view.node.querySelector('[aria-label="Remove Frog sprite"]'))
  })
  if (!ip()) await press('.cs-b-pc-go')
  await settle()
  await ready()
  await click('Review (1)', ip())
  assert.match(ip().textContent, /Engine cuts out/)
  const retries = []
  scenario.byMethod['prompt.submit'] = params => { retries.push(params); return { ok: true } }
  await press('.cs-pt-panel .go')
  await settle()
  check('retry submits the retained report once to the new conversation', () => {
    assert.equal(retries.length, 1)
    assert.equal(retries[0].session_id, 'rt-of-' + stored)
    assert.match(retries[0].text, /Engine cuts out/)
  })
  delete globalThis.getComputedStyle
  await view.close()
})
