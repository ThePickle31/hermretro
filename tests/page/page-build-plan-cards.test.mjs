import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
const session = fields => ({ all: STAGES, approved: [], shown: null, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
const brief = {
  title: 'Frog Post', summary: 'A frog carries letters across a pond.', plays: ['Hop between lily pads', 'Deliver every letter before dusk'],
  controls: [{ action: 'Hop', button: 'A' }, { action: 'Move', button: 'D-pad' }], details: [{ name: 'Level 1', text: 'The pond' }]
}
const art = (name, kind) => ({ name, kind, path: `/home/u/games/FrogPost/assets/${kind}/${name}.png`, modifiedAt: 1 })

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) => {
  buildScenario({ selected: 'fff666fff666' })
  const sent = []
  let plan = session({ shown: 'brief', cards: { brief } })
  const publish = () => { scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, stages: plan })], device: { hardwareEnabled: false, skipped: true } }) }
  publish()
  scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
    { role: 'user', content: 'a frog delivers the post', timestamp: 1000 }, { role: 'assistant', content: 'Here is the brief.', timestamp: 1010 }] })
  scenario.byMethod['prompt.submit'] = params => { sent.push(params.text); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = params => (params.action === 'plan' ? { ok: true, plan } : { ok: true })
  scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [art('Frog', 'sprite'), art('Heron', 'sprite'), art('Pond', 'background')] })

  const view = await mount(page)
  await settle(50)
  const find = selector => view.node.querySelector(selector)

  check('the brief says what will be built and how it plays', () => {
    const card = find('.cs-b-pm-brief')
    assert.match(card.textContent, /Frog PostA frog carries letters across a pond\.How it playsHop between lily padsDeliver every letter before dusk/)
    assert.match(card.textContent, /Level 1The pond/)
  })
  check('its controls name the keyboard, the mouse and the Chromatic', () => {
    const rows = [...find('.cs-b-pm-ctl').querySelectorAll('tbody tr')].map(row => [...row.children].map(cell => cell.textContent))
    assert.deepEqual([...find('.cs-b-pm-ctl').querySelectorAll('th')].map(head => head.textContent), ['', 'Keyboard', 'Chromatic'])
    assert.deepEqual(rows.slice(0, 2), [['Hop', 'Z', 'A'], ['Move', '←↑↓→', 'D-pad']])
    assert.equal(rows[2][0], 'Mouse')
  })
  await click('Approve', view.node)
  await settle()
  check('approving the brief needs no pick', () => assert.equal(sent.at(-1), 'Approved: brief.'))

  plan = session({ approved: ['brief', 'style'], shown: 'art' })
  publish()
  await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'The art is ready.' } }))
  await settle(50)
  const tabs = () => [...view.node.querySelectorAll('.cs-b-pm-tabs [role="tab"]')]
  const tiles = () => [...view.node.querySelectorAll('.cs-b-pm-asset')].map(tile => tile.textContent)
  check('the art is grouped in tabs', () => {
    assert.deepEqual(tabs().map(tab => tab.textContent), ['Sprites2', 'Backgrounds1'])
    assert.deepEqual(tiles(), ['Frog', 'Heron'])
  })
  await click('Backgrounds', view.node)
  check('a tab shows its own pieces', () => assert.deepEqual(tiles(), ['Pond']))
  find('.cs-b-tx').getBoundingClientRect = () => ({ bottom: 600, right: 700 })
  await act(async () => { find('.cs-b-pm-asset').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, clientX: 650, clientY: 500 })) })
  check('a note near the transcript’s edges opens inside them', () => {
    assert.equal(find('.cs-b-pm-note').style.top, '324px'); assert.equal(find('.cs-b-pm-note').style.left, '428px')
  })
  await click('Cancel', view.node)
  await act(async () => { find('.cs-b-pm-asset').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, clientX: 120, clientY: 90 })) })
  check('clicking a piece opens its note where it was clicked', () => {
    assert.match(find('.cs-b-pm-note').textContent, /Note on Pond/)
    assert.equal(find('.cs-b-pm-note').style.left, '120px'); assert.equal(find('.cs-b-pm-note').style.top, '90px')
  })
  await typeInto(find('.cs-b-pm-note textarea'), 'More reeds')
  await click('Add note', view.node)
  check('a noted piece is counted and Approve becomes Send', () => {
    assert.ok(!find('.cs-b-pm-note'))
    assert.match(tabs()[1].textContent, /1 · 1 noted/)
    assert.equal([...view.node.querySelectorAll('.cs-b-pm-review button')].some(button => button.textContent === 'Approve'), false)
  })
  await click('Send 1 note', view.node)
  await settle()
  check('the notes go to the agent with each piece’s file', () => {
    assert.equal(sent.at(-1), 'Notes on the art:\n- Pond (/home/u/games/FrogPost/assets/background/Pond.png): More reeds')
  })
  await view.close()
})
