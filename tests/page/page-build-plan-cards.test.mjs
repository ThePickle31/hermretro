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

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, key, mount, page, scenario, settle, typeInto }) => {
  buildScenario({ selected: 'fff666fff666' })
  const sent = []
  let plan = session({ shown: 'brief', cards: { brief } })
  const publish = () => { scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, stages: plan })], device: { hardwareEnabled: false, skipped: true } }) }
  publish()
  scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
    { role: 'user', content: 'a frog delivers the post', timestamp: 1000 }, { role: 'assistant', content: `Here is the brief.\nMEDIA:${art('Frog', 'sprite').path}`, timestamp: 1010 }] })
  scenario.byMethod['plugin.hermretro.asset'] = ({ path }) => ({ ok: true, path, name: path.split('/').at(-1), kind: 'sprite', width: 16, height: 16, versionId: '1', dataUrl: 'data:image/png;base64,AA==' })
  scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => ({ ok: true, path, kind: 'sprite', versions: [{ id: '1', current: true }] })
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
  const rail = () => Object.fromEntries([...view.node.querySelectorAll('.cs-b-pm-rail [role="tab"]')].map(tab => [tab.firstChild.textContent, tab.lastChild.textContent]))
  const tiles = () => [...view.node.querySelectorAll('.cs-b-pm-tile')].map(tile => tile.textContent)
  const pondNoted = () => Boolean([...view.node.querySelectorAll('.cs-b-pm-tile')].find(tile => tile.textContent === 'Pond')?.querySelector('em[aria-label="Noted"]'))
  check('the art card counts its pieces on a rail', () => {
    assert.deepEqual(rail(), { All: '3', Sprites: '2', Backgrounds: '1', Interface: '0', New: '0', Noted: '0' })
  })
  await click('Backgrounds', view.node)
  check('a category shows its own pieces', () => assert.deepEqual(tiles(), ['Pond']))
  await act(async () => find('.cs-b-pm-tile').click())
  await settle()
  const popup = () => find('.cs-v')
  check('clicking a piece opens the art popup over the whole page body, on that piece, to note it', () => {
    assert.ok(popup().closest('.cs-b-body').contains(find('.cs-b-plan')))
    assert.equal(popup().querySelector('.cs-v-name').textContent, 'Pond')
    assert.deepEqual([...popup().querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['Sprites', 'Backgrounds'])
    assert.equal(popup().querySelector('.cs-v-input').placeholder, 'Note on this piece')
  })
  await typeInto(popup().querySelector('.cs-v-input'), 'More reeds')
  await click('Save note', popup())
  check('a saved note marks its piece in the list and on the card, and Approve becomes Send', () => {
    assert.ok(popup().querySelector('.cs-v-row.on em'))
    assert.equal(rail().Noted, '1')
    assert.ok(pondNoted())
    assert.equal([...view.node.querySelectorAll('.cs-b-pm-review button')].some(button => button.textContent === 'Approve'), false)
  })
  await key('keydown', 'ArrowUp', popup())
  await key('keydown', 'ArrowDown', popup())
  check('the note is there again when its piece comes back', () => assert.equal(popup().querySelector('.cs-v-input').value, 'More reeds'))
  await typeInto(popup().querySelector('.cs-v-input'), '')
  await click('Save note', popup())
  check('saving it empty removes the note', () => {
    assert.equal(rail().Noted, '0')
    assert.equal(pondNoted(), false)
  })
  await typeInto(popup().querySelector('.cs-v-input'), 'More reeds')
  await act(async () => { popup().querySelector('.cs-v-input').form.requestSubmit() })
  await key('keydown', 'Escape', popup())
  check('Escape closes the popup and the note stays', () => {
    assert.ok(!popup())
    assert.ok(dom.window.document.activeElement === find('.cs-b-pm-tile'))
    assert.equal(rail().Noted, '1')
    assert.ok(pondNoted())
  })
  await act(async () => find('button[aria-label="Look closer at Frog.png"]').click())
  await settle()
  check('a picture in the chat opens to note it too while the art is shown', () => assert.equal(popup().querySelector('.cs-v-input').placeholder, 'Note on this piece'))
  await key('keydown', 'Escape', popup())
  await click('Send 1 note', view.node)
  await settle()
  check('the notes go to the agent with each piece’s file', () => {
    assert.equal(sent.at(-1), 'Notes on the art:\n- Pond (/home/u/games/FrogPost/assets/background/Pond.png): More reeds')
  })
  await view.close()
})
