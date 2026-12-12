import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogPost, reportedRobinBuild, resumeConversation, robinBuildReport } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle, typeInto }) => {
  const frog = frogPost({
    rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' },
    card: { controls: { 'D-pad': 'Fly', A: 'Flap', Start: 'Pause' } }, session: { storedId: 'st-play' }
  })
  buildScenario({ selected: frog.id })
  scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
  scenario.games = answered({ games: [frog] })
  scenario.player = answered({
    url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html',
    romSha256: 'w1', buildId: 'frog-build', title: 'Frog Post', skins: []
  })
  scenario.byMethod['session.resume'] = resumeConversation(() => reportedRobinBuild('Try flying around.', {
    ...robinBuildReport(), untested: ['Sound', 'Landing', 'Takeoff', 'Tail'],
    questions: [{ check: 'Sound', question: 'Can you hear the wings?', works: 'Clearly', issues: ['Too quiet', 'Silent'] }]
  }))
  const prompts = []
  scenario.byMethod['prompt.submit'] = args => { prompts.push(args); return { ok: true } }
  const capture = 'plugin.hermretro.capture_image'
  scenario.byMethod[capture] = () => ({ error: 'No space' })
  const view = await mount(page)
  await settle(100)
  const composer = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
  await typeInto(composer(), 'Keep this draft')
  await act(async () => { view.node.querySelector('.cs-b-pc-go').click() })
  await settle()
  const ip = () => view.node.querySelector('.cs-ip')
  const press = async label => {
    const button = [...ip().querySelectorAll('button')].find(node => (node.getAttribute('aria-label') ?? node.textContent.trim()) === label)
    assert.ok(button && !button.disabled, 'missing or disabled: ' + label)
    await act(async () => { button.click() })
    await settle()
  }
  const frame = ip().querySelector('iframe').contentWindow
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
  const commands = []
  frame.postMessage = cmd => {
    commands.push(cmd.type)
    if (cmd.type === 'snap') post({ cs: 'snap', id: cmd.id, url: 'data:image/png;base64,AAAA' })
  }
  await act(async () => { post({ cs: 'state' }) })
  await act(async () => { post({ cs: 'keys', keys: ['Z'] }) })
  check('game actions sit beside the physical keys and active keys light up', () => {
    assert.match(ip().querySelector('.cs-pc').textContent, /FlyD-pad.*FlapA buttonZB buttonXPauseStartEnter/)
    assert.equal(ip().querySelector('kbd.held')?.textContent, 'Z')
  })
  await press('Playtest')
  const resize = async width => {
    Object.defineProperty(ip(), 'clientWidth', { configurable: true, value: width })
    await act(async () => { dom.window.dispatchEvent(new dom.window.Event('resize')) })
  }
  await resize(880)
  await act(async () => { post({ cs: 'state', controls: { start: [' '] } }) })
  await act(async () => { post({ cs: 'keys', keys: ['Space'] }) })
  check('Playtest pairs buttons with their keys above the game actions in the sidebar', () => {
    const rows = [...ip().querySelectorAll('.cs-ip-stage + .cs-pc.stacked .cs-pc-row')]
    assert.deepEqual(rows.map(row => row.querySelector('.cs-pc-name').textContent), ['D-pad', 'A button', 'B button', 'Start', 'Select'])
    assert.deepEqual(rows.map(row => row.querySelector('.cs-pc-action')?.textContent), ['Fly', 'Flap', undefined, 'Pause', undefined])
    assert.equal(rows[3].textContent, 'StartSpacePause')
    assert.equal(ip().querySelector('kbd.held')?.textContent, 'Space')
  })
  await resize(480)
  check('narrow Playtest keeps the action-first reference below the game', () => {
    assert.match(ip().querySelector('.cs-ip-body + .cs-pc:not(.stacked)').textContent, /FlyD-pad.*FlapA buttonZB buttonXPauseStartSpace/)
  })
  await press('Skip')
  await press('Skip')
  await press('Skip')
  await press('Skip')
  assert.ok(ip().querySelector('.cs-pt-footer'))
  await press('Playtest')
  assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Can you hear the wings?')
  await press('Too quiet')
  assert.ok(!ip().querySelector('textarea'))
  await press('Add note')
  await typeInto(ip().querySelector('textarea'), 'On landing')
  await press('Silent')
  assert.equal(ip().querySelector('textarea').value, 'On landing')
  await press('Too quiet')
  await press('Pinpoint')
  await press('Place pin')
  await press('Use frame')
  await press('Save & next')
  await press('Works')
  await press('Save & next')
  await press('Other')
  await typeInto(ip().querySelector('textarea'), 'A neutral observation')
  await press('Save & next')
  await press('Works')
  await press('Review (4)')
  check('pinning holds and releases the same frame and leaves chat alone', () => {
    assert.ok(commands.includes('hold') && commands.includes('release'))
    assert.ok(ip().querySelector('iframe').contentWindow === frame)
    assert.ok(ip().querySelector('.cs-pt-thumb .cs-pt-pin'))
    assert.equal(scenario.storage.playtest, undefined)
    assert.equal(prompts.length, 0)
  })
  await press('Edit Can you hear the wings?')
  await typeInto(ip().querySelector('textarea'), 'After landing')
  await press('Review')
  await press('Remove Landing')
  await press('Back to free play')
  await press('Report issue')
  await typeInto(ip().querySelector('textarea'), 'The bird is stuck')
  await press('Remove frame')
  await press('Review')
  await press('Edit Report issue')
  await typeInto(ip().querySelector('textarea'), 'Discard this edit')
  await press('Cancel')
  assert.match(ip().querySelector('.cs-pt-list').textContent, /The bird is stuck/)
  await press('Send feedback')
  check('an unsaved frame keeps the answers for another try', () => {
    assert.equal(ip().querySelectorAll('.cs-pt-answer').length, 4)
    assert.equal(scenario.storage.playtest, undefined)
    assert.equal(prompts.length, 0)
  })
  scenario.byMethod[capture] = () => ({ path: '/captures/wings.png' })
  await press('Send feedback')
  check('one accepted submission carries the edited replies, screenshot and exact pin', () => {
    assert.equal(prompts.length, 1)
    assert.equal(prompts[0].session_id, 'rt-of-st-play')
    assert.match(prompts[0].text, /\/captures\/wings.png.*Frog Post.*Build #1.*1\. Can you hear the wings\?.*x=80, y=72.*Too quiet · After landing.*2\. Takeoff.*A neutral observation.*3\. Tail.*Works.*4\. Report issue.*The bird is stuck/s)
    assert.doesNotMatch(prompts[0].text, /Landing|Discard this edit/)
    assert.deepEqual(scenario.storage.playtest[frog.id][1], { ticks: { tail: true }, reported: { sound: 'Sound' } })
    assert.equal(composer().value, 'Keep this draft')
  })
  delete globalThis.getComputedStyle
  await view.close()
})
