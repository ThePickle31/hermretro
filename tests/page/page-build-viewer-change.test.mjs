import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, emit, holdTimers, key, mount, page, scenario, settle, typeInto }) => {
  const id = 'fff666fff666'
  const root = '/home/u/games/FrogPost'
  const first = `${root}/assets/ui/frame.png`
  const second = `${root}/assets/ui/icons.png`
  const session = 'rt-of-st-frog'
  const publish = (type, payload = {}) => act(async () => emit({ type, session_id: session, payload }))

  holdTimers()
  buildScenario({ selected: id })
  scenario.games = answered({ games: [{ id, title: 'Frog Post', source: true, projectRoot: root, kind: 'gbstudio', state: 'ready',
    session: { storedId: 'st-frog' } }], device: { hardwareEnabled: false, skipped: true } })
  const report = { title: 'Frog Post', changes: [
    { kind: 'changed', text: 'Frame', asset: first }, { kind: 'changed', text: 'Icons', asset: second }
  ] }
  scenario.byMethod['session.resume'] = params => ({ session_id: session, running: false, messages: params.omit_messages ? [] : [
    { role: 'user', content: 'Edit the pictures', timestamp: 1000 },
    { role: 'assistant', content: '', timestamp: 1001, tool_calls: [{ id: 'r1', function: { name: 'chromatic_build_report', arguments: JSON.stringify(report) } }] },
    { role: 'tool', tool_call_id: 'r1', timestamp: 1005, content: JSON.stringify({ ok: true, report, reportedAt: 1_004_000 }) },
    { role: 'assistant', content: 'Done', timestamp: 1010 }
  ] })
  const live = new Map([[first, '2'], [second, '2']])
  const imageRequests = []
  scenario.byMethod['plugin.hermretro.asset'] = ({ path, version, at }) => {
    const versionId = version ?? (at ? '2' : live.get(path))
    imageRequests.push({ path, version, at, versionId })

    return { ok: true, path, kind: 'ui', name: path.split('/').at(-1), width: 16, height: 16, versionId,
      dataUrl: `data:image/png;base64,${Buffer.from(`${path}#${versionId}`).toString('base64')}` }
  }
  const walk = { slot: 0, name: 'Walk', frames: [[{ sliceX: 0 }], [{ sliceX: 8 }]] }
  const jump = { slot: 1, name: 'Jump', frames: [[{ sliceX: 0 }]] }
  let gone = false
  let held = null
  const infoRequests = []
  const describe = ({ path }) => gone && path === first ? { ok: false, code: 'MISSING' } : path === first && live.get(first) !== '2'
    ? { ok: true, path, kind: 'sprite', versions: [{ id: live.get(first), current: true }], sprite: { name: 'Frame', id: 'frame', canvasWidth: 16, canvasHeight: 16, animations: live.get(first) === '3' ? [walk, jump] : [walk] } }
    : { ok: true, path, kind: 'ui', versions: ['2', live.get(path)].map(id => ({ id, current: id === live.get(path) })) }
  scenario.byMethod['plugin.hermretro.asset_info'] = params => {
    infoRequests.push(params.path)
    return held ? held.then(() => describe(params)) : describe(params)
  }
  const submits = []
  let admit
  const receipt = new Promise(resolve => { admit = resolve })
  scenario.byMethod['prompt.submit'] = params => { submits.push(params); return receipt }

  const view = await mount(page)
  const dialog = () => view.node.querySelector('.cs-v')
  const send = () => [...dialog().querySelectorAll('button')].find(button => button.textContent === 'Send')
  const shownPath = () => dialog().querySelector('.cs-v-name').title
  await settle()
  const card = view.node.querySelector('.cs-b-bc')
  await click('Details', card)
  await settle()
  const opener = card.querySelector('.cs-b-bc-changes button[aria-label="Look closer at frame.png"]')
  assert.ok(opener)
  await act(async () => opener.click())
  await settle()
  check('the report\u2019s pictures are this turn\u2019s', () => {
    assert.deepEqual([...dialog().querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['This turn'])
    assert.deepEqual([...dialog().querySelectorAll('.cs-v-row')].map(node => node.textContent), ['frame.png', 'icons.png'])
  })
  await publish('message.start', { turn_id: 'unrelated-turn' })
  check('Send is disabled during an unrelated Build turn', () => assert.equal(send().disabled, true))
  await publish('message.complete', { text: 'Finished the other work.' })
  check('Send is available again after the unrelated turn', () => assert.equal(send().disabled, false))

  await typeInto(dialog().querySelector('.cs-v-input'), 'Redraw the frame')
  await click('Send', dialog())
  check('the change is asked for its own picture, which shows the agent working on it', () => {
    assert.ok(dialog().querySelector('.cs-v-working'))
    assert.equal(submits.length, 1)
    assert.match(submits[0].text, /frame\.png:\nRedraw the frame$/)
  })
  await key('keydown', 'ArrowDown', dialog())
  check('another picture stays reachable, with Send disabled during the change', () => {
    assert.equal(shownPath(), second)
    assert.equal(send().disabled, true)
    assert.ok(!dialog().querySelector('.cs-v-working'))
  })
  await act(async () => admit({ status: 'queued' }))
  await publish('message.start', { turn_id: 'frame-change' })
  await key('keydown', 'Enter', dialog().querySelector('.cs-v-input'))
  check('an admitted change still prevents another one during the turn', () => {
    assert.equal(send().disabled, true)
    assert.equal(submits.length, 1)
  })

  live.set(first, '3')
  await publish('message.complete', { text: 'Redrew the frame.' })
  check('the other picture can be changed again once the turn ends', () => assert.equal(send().disabled, false))
  await key('keydown', 'ArrowUp', dialog())
  await settle()
  check('returning to the changed picture shows its new version', () => {
    assert.equal(shownPath(), first)
    assert.ok(imageRequests.some(request => request.path === first && !request.at && !request.version && request.versionId === '3'))
  })
  check('its row in the list shows the new version too', () => {
    assert.equal(dialog().querySelector('.cs-v-row img').src, `data:image/png;base64,${Buffer.from(`${first}#3`).toString('base64')}`)
  })

  await settle()
  await click('Jump', dialog().querySelector('.cs-v-list'))
  check('a state of the redrawn sprite can be picked', () => assert.equal(dialog().querySelector('.cs-v-name').textContent, 'Frame Jump'))
  await typeInto(dialog().querySelector('.cs-v-input'), 'Drop the jump')
  await click('Send', dialog())
  live.set(first, '4')
  await publish('message.start', { turn_id: 'jump-change' })
  await publish('message.complete', { text: 'Dropped the jump.' })
  await settle()
  check('a sprite that loses the picked state falls back to one it still has', () => assert.equal(dialog().querySelector('.cs-v-tag')?.textContent, 'Frame 1 / 2'))

  gone = true
  await key('keydown', 'ArrowDown', dialog())
  await settle()
  check('the current version of a picture can be changed', () => assert.equal(send().disabled, false))
  await key('keydown', 'ArrowUp', dialog())
  await settle()
  check('a picture whose file is gone cannot be changed', () => assert.equal(send().disabled, true))
  gone = false
  await key('keydown', 'Escape', dialog())
  await act(async () => view.node.querySelector('button[aria-label="Look closer at frame.png"]').click())
  await settle()
  check('opened again, the report shows its own version, which cannot be changed', () => {
    assert.equal(send().disabled, true)
    assert.equal(dialog().querySelector('.cs-v-row img').src, `data:image/png;base64,${Buffer.from(`${first}#2`).toString('base64')}`)
  })

  await key('keydown', 'ArrowDown', dialog())
  await settle()
  check('the other picture of the report is still current', () => assert.equal(send().disabled, false))
  let release
  held = new Promise(resolve => { release = resolve })
  const asked = infoRequests.length
  live.set(second, '3')
  await publish('message.start', { turn_id: 'chat-redraw' })
  await publish('message.complete', { text: 'Redrew the icons.' })
  await settle()
  check('when any turn ends, the picture is looked at again, and cannot be changed until the answer comes', () => {
    assert.ok(infoRequests.slice(asked).includes(second))
    assert.equal(send().disabled, true)
  })
  held = null
  await act(async () => release())
  await settle()
  check('a picture redrawn by the turn cannot be changed from its old version', () => assert.equal(send().disabled, true))
  await view.close()
})
