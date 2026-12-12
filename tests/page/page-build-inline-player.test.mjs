import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogJumpMessages, frogPost, reportedRobinBuild, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, frameAnswersWait, holdTimers, mount, page, scenario, settle, typeInto }) => {
  const clock = holdTimers()
  const frog = frogPost({
    rom: { sha256: 'w1' },
    web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' }
  })
  buildScenario({ selected: frog.id })
  scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
  const showConversation = storedId => {
    scenario.games = answered({ games: [{ ...frog, session: { storedId } }], device: { hardwareEnabled: false, skipped: true } })
  }
  showConversation('st-old')
  const skins = [{ id: 'hermes-midnight', name: 'Nous Black', swatch: '#15171c' }, { id: 'hermes-blue', name: 'Nous Blue', swatch: '#0053fd' }]
  scenario.player = answered({
    url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html',
    romSha256: 'w1', buildId: 'frog-build', title: 'Frog Post', skins, skin: 'hermes-midnight'
  })
  scenario.byMethod['prompt.submit'] = () => ({ ok: true })
  scenario.byMethod['session.resume'] = resumeConversation(frogJumpMessages)
  // Leave a newer live reply after the resumed build: the game still rests beside that build.
  const firstVisit = await mount(page)
  await settle(100)
  const runtime = 'rt-of-st-old'
  await typeInto(firstVisit.node.querySelector('textarea[aria-label="Message Hermes"]'), 'make it green')
  await click('Send', firstVisit.node.querySelector('.cs-b-comp'))
  await settle()
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Greener now.' } }) })
  await settle()
  await firstVisit.close()

  // The game plays inside the conversation while the agent is idle.
  const openTabs = () => scenario.workspaces.filter(tab => !tab.closed).length
  const tabsBefore = openTabs()
  const conversation = await mount(page)
  await settle(100)
  const inlineFrame = () => conversation.node.querySelector('.cs-ip iframe')
  const framePlay = () => conversation.node.querySelector('.cs-b-pc-go')
  const closeGame = () => act(async () => { conversation.node.querySelector('.cs-ip button[aria-label="Close the game"]').click() })
  check('the newest build rests as its picture with Play, though a later reply follows it; nothing plays until asked', () => {
    assert.equal(framePlay()?.textContent, 'Play'); assert.ok(!inlineFrame())
    assert.ok(conversation.node.querySelector('.cs-b-turn:not(:last-of-type) .cs-b-bc[data-build="1"] .cs-b-pc-go'))
  })
  await act(async () => { framePlay().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('Play opens the real player right in the conversation', () => {
    assert.match(inlineFrame()?.getAttribute('src') ?? '', /tok\/fff666fff666\/index\.html/)
    assert.ok(conversation.node.querySelector('.cs-b-turn .cs-ip') && !conversation.node.querySelector('.cs-b-bc .cs-ip'), 'it plays under the build line'); assert.ok(!framePlay())
  })
  const playingFrame = inlineFrame()
  scenario.games = answered({ games: [{ ...frog, webExport: false, web: null, session: { storedId: 'st-old' } }] })
  await conversation.rerender()
  check('the newest Build reply retains its active frame after a source edit', () => {
    assert.ok(inlineFrame() === playingFrame, 'editing keeps the playing iframe')
    assert.ok(!framePlay())
  })
  showConversation('st-old')
  await conversation.rerender()
  await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'how do I jump?')
  await click('Send', conversation.node.querySelector('.cs-b-comp'))
  await settle()
  check('sending a normal message hides the open player while Hermes works', () => {
    assert.equal([...conversation.node.querySelectorAll('.cs-b-turn .cs-b-user')].at(-1).textContent, 'how do I jump?')
    assert.ok(!inlineFrame())
  })
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Press A to jump.' } }) })
  await settle()
  check('a reply without a presentation brings the manually opened player back', () => assert.ok(inlineFrame()))
  scenario.games = answered({ games: [{ ...frog, webExport: false, web: null, session: { storedId: 'st-old' } }] })
  await conversation.rerender()
  assert.ok(inlineFrame(), 'the stale direct frame is still running')
  await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'where is the next ledge?')
  await click('Send', conversation.node.querySelector('.cs-b-comp'))
  await settle()
  assert.ok(!inlineFrame(), 'the busy turn unmounts the frame')
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'It is above you.' } }) })
  await settle()
  check('an idle transcript does not remount a stale frame after a question', () => {
    assert.ok(!inlineFrame())
    assert.ok(!framePlay())
  })
  showConversation('st-old')
  await conversation.rerender()
  assert.ok(inlineFrame(), 'a playable build can honor the remembered Play request')

  const comet = frogPost({ id: 'aaa111aaa111', title: 'Comet Drift' })
  const frogPlayer = scenario.player
  scenario.player = key => key[3] === comet.id
    ? answered({ url: `http://127.0.0.1:4567/tok/${comet.id}/index.html` })
    : frogPlayer
  await act(async () => {
    emit({ type: 'tool.complete', session_id: 'rt-comet', payload: {
      tool_id: 'present-comet', name: 'chromatic_present_game', args: {},
      result: { ok: true, studio: { gameId: comet.id, title: comet.title, presentedAt: 98 } }
    } })
  })
  const otherTab = scenario.workspaces.at(-1)
  assert.equal(otherTab?.id, `hermretro.emulator.${comet.id}`)
  const other = await mount({ render: otherTab.options.render })
  check("a different game's side tab displaces Build's frame while the chat stays idle", () => {
    assert.match(other.node.querySelector('iframe')?.getAttribute('src') ?? '', new RegExp(comet.id))
    assert.ok(!inlineFrame())
    assert.ok(conversation.node.querySelector('.cs-ip .cs-rp-away'))
  })
  scenario.games = answered({ games: [{ ...frog, webExport: false, web: null, session: { storedId: 'st-old' } }] })
  await conversation.rerender()
  const beforeRelease = scenario.queries.length
  await other.close()
  await act(async () => { otherTab.close() })
  await settle()
  check('releasing another game does not ask for an edited direct build that lost its frame', () => {
    assert.ok(!conversation.node.querySelector('.cs-ip'))
    assert.ok(!scenario.queries.slice(beforeRelease).some(query => query.key === 'player'
      && query.queryKey[2] === 'build' && query.enabled))
  })
  scenario.player = frogPlayer
  showConversation('st-old')
  await conversation.rerender()
  assert.ok(inlineFrame(), 'a playable build can honor the request after the handoff')
  await closeGame()

  scenario.player = answered({ ok: false, error: 'This game has no playable build yet.' })
  await act(async () => { framePlay().click() })
  await settle()
  assert.ok(conversation.node.querySelector('.cs-ip .cs-rp-msg'))
  assert.ok(!inlineFrame())
  scenario.games = answered({ games: [{ ...frog, webExport: false, web: null, session: { storedId: 'st-old' } }] })
  await conversation.rerender()
  check('Build drops a failed initial Play after the shelf reports no playable build', () => {
    assert.ok(!conversation.node.querySelector('.cs-ip'))
  })
  scenario.player = frogPlayer
  showConversation('st-old')
  await conversation.rerender()
  await closeGame()
  assert.ok(!inlineFrame(), 'the presentation starts with the player closed')
  await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'make it rain')
  await click('Send', conversation.node.querySelector('.cs-b-comp'))
  await settle()
  check('starting a turn takes the game away from the previous build, which stays in the conversation', () => {
    assert.ok(!inlineFrame())
    assert.match(conversation.node.querySelector('.cs-b-bc[data-build="1"] .cs-b-bc-meta').textContent, /Playable again when HermRetro finishes/)
    assert.ok(!conversation.node.querySelector('.cs-b-pc-go'))
  })
  scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
  await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'and make it snow after')
  await click('Send', conversation.node.querySelector('.cs-b-comp'))
  await settle()
  scenario.byMethod['prompt.submit'] = () => ({ ok: true })
  check('a message Hermes queues while it works waits under the conversation, marked queued', () => {
    const queued = conversation.node.querySelector('.cs-b-user.queued')
    assert.match(queued?.textContent ?? '', /Queued · HermRetro reads this when it finishes.*and make it snow after/)
    assert.equal([...conversation.node.querySelectorAll('.cs-b-turn .cs-b-user')].at(-1).textContent, 'make it rain')
  })
  await act(async () => { emit({ type: 'tool.start', session_id: runtime, payload: { tool_id: 'p0', name: 'chromatic_rom_build', args: {} } }) })
  await act(async () => { emit({ type: 'tool.complete', session_id: runtime, payload: { tool_id: 'p0', name: 'chromatic_rom_build', args: {}, result: { result: 'Completed.' } } }) })
  await act(async () => { emit({ type: 'tool.complete', session_id: runtime, payload: { tool_id: 'p1', name: 'chromatic_present_game', args: {},
    result: { ok: true, studio: { gameId: 'fff666fff666', title: 'Frog Post', note: 'Try the rain', presentedAt: 99 } } } }) })
  await settle()
  await clock.fire()
  check('presenting from a Build conversation opens no tab beside the chat, and the game waits for the turn to end', () => {
    assert.equal(openTabs(), tabsBefore); assert.ok(!inlineFrame())
    assert.ok(!conversation.node.querySelector('.cs-b-pc'), 'no game frame while the agent works')
    assert.ok(conversation.node.querySelector('.cs-b-bc[data-build="1"]'))
  })
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Done.' } }) })
  await settle()
  check('when the turn ends the newest build opens in the newest reply, with the agent\'s note; the older one is one line', () => {
    assert.ok(inlineFrame()); assert.match(conversation.node.querySelector('.cs-ip').textContent, /Try the rain/)
    const turnsNow = [...conversation.node.querySelectorAll('.cs-b-turn')]
    assert.ok(turnsNow.at(-1).querySelector('.cs-ip'), turnsNow.map(node => node.textContent.slice(0, 60)).join(' | '))
    assert.match(turnsNow.at(-1).querySelector('.cs-b-bc-meta').textContent, /Build #2/); assert.ok(conversation.node.querySelector('.cs-b-bc.line[data-build="1"]'))
  })
  await act(async () => { emit({ type: 'message.start', session_id: runtime, payload: { turn_id: 'Q' } }) })
  await settle()
  check('when its turn starts the queued message joins the conversation as the newest one', () => {
    assert.ok(!conversation.node.querySelector('.cs-b-user.queued'))
    assert.equal([...conversation.node.querySelectorAll('.cs-b-turn .cs-b-user')].at(-1).textContent, 'and make it snow after')
    assert.ok(!inlineFrame(), 'the game rests while the agent works again')
  })
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Snowing.' } }) })
  await settle()
  check('a game the user had open comes back when the agent is done', () => { assert.ok(inlineFrame()) })
  await closeGame()
  check('closing the game puts the frame and its Play back', () => { assert.ok(!inlineFrame()); assert.ok(framePlay()) })
  // A turn that only presents the game: no build, no report.
  await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'show me the snow')
  await click('Send', conversation.node.querySelector('.cs-b-comp'))
  await settle()
  await act(async () => { emit({ type: 'tool.complete', session_id: runtime, payload: { tool_id: 'p2', name: 'chromatic_present_game', args: {},
    result: { ok: true, studio: { gameId: 'fff666fff666', title: 'Frog Post', note: 'Walk left to see the snow', presentedAt: 100 } } } }) })
  await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Here it is.' } }) })
  await settle()
  await clock.fire()
  assert.match(conversation.node.querySelector('.cs-ip')?.textContent ?? '', /Walk left to see the snow/)
  await closeGame()
  check('a presentation without a build keeps what the agent said to try beside the resting game', () => {
    const last = [...conversation.node.querySelectorAll('.cs-b-turn')].at(-1)
    assert.ok(last.querySelector('.cs-b-bc .cs-b-pc-go')); assert.equal(last.querySelector('.cs-b-bc .cs-b-bc-note')?.textContent, 'Walk left to see the snow')
  })
  await conversation.close()
  // The inline player itself: one bar, whole-number sizes, and the play-test panel from the build report.
  showConversation('st-play')
  scenario.byMethod['session.resume'] = resumeConversation(() => reportedRobinBuild('Try flying around.'))
  const controls = await mount(page)
  await settle(100)
  const ipPlay = controls.node.querySelector('.cs-b-pc-go')
  check('the reported build offers Play in its game frame', () => assert.ok(ipPlay))
  await act(async () => { ipPlay.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  const ip = () => controls.node.querySelector('.cs-ip')
  check('the inline player loads the bare screen in the Nous Black finish, with the player\'s own controls hidden', () => {
    assert.match(ip().querySelector('iframe').getAttribute('src'), /index\.html\?view=screen&color=hermes-midnight$/)
    assert.equal(ip().querySelector('.cs-ip-screen').dataset.view, 'screen')
  })
  check('free play has a compact toolbar, keyboard reference and one pending check', () => {
    for (const label of ['Show the Chromatic around the game', 'Close the game', 'More']) assert.ok(ip().querySelector(`.cs-ip-bar button[aria-label="${label}"]`), label)
    assert.ok(ip().querySelector('.cs-ip-bar button[aria-label^="Annotate"]'))
    assert.equal(ip().querySelector('.cs-pt-badge').textContent, '1')
    assert.ok(!ip().querySelector('.cs-pt-panel'))
    assert.match(ip().querySelector('.cs-pc').textContent, /A buttonZB buttonXStartEnterSelectP/)
  })
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: ip().querySelector('iframe').contentWindow, data: { cs: 'state' } })) })
  delete globalThis.getComputedStyle
  await act(async () => { ip().querySelector('[aria-label="More"]').click() })
  assert.deepEqual([...ip().querySelectorAll('[role=menuitemradio]')].map(node => [node.textContent, node.getAttribute('aria-checked')]), [['Fit', 'true'], ['2×', 'false'], ['3×', 'false'], ['4×', 'false']])
  await act(async () => { ip().querySelector('[aria-label="More"]').click() })
  let notifyPanel
  globalThis.ResizeObserver = class {
    constructor(callback) { this.callback = callback }
    observe(node) { if (node.matches('.cs-pt-panel')) notifyPanel = this.callback }
    disconnect() {}
  }
  await act(async () => { ip().querySelector('[aria-label="Playtest"]').click() })
  delete globalThis.ResizeObserver
  check('Playtest opens on the untested item, with simple replies for an older report', () => {
    assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Sound')
    assert.deepEqual([...ip().querySelectorAll('.cs-b-sugg-chip')].map(node => node.textContent), ['Works', 'Something’s wrong', 'Other'])
  })
  // jsdom has no layout. Supply the measured chat, toolbar and reply sizes, then resize the chat.
  const transcript = ip().closest('.cs-b-tx')
  const fit = ip().querySelector('.cs-ip-fit')
  const resize = async (width, height) => {
    Object.defineProperty(ip(), 'clientWidth', { configurable: true, value: width })
    Object.defineProperty(transcript, 'clientHeight', { configurable: true, value: height })
    await act(async () => { dom.window.dispatchEvent(new dom.window.Event('resize')) })
  }
  Object.defineProperty(ip(), 'offsetHeight', { configurable: true, value: 685 })
  Object.defineProperty(ip().querySelector('.cs-ip-body'), 'offsetHeight', { configurable: true, value: 464 })
  await resize(896, 920)
  check('Playtest fits a 4× game beside the PC controls with room for replies', () => {
    assert.equal(fit.style.width, '640px')
    assert.equal(fit.style.height, '576px')
    assert.ok(ip().querySelector('.cs-ip-body .cs-pc'))
  })
  const reply = ip().parentElement
  reply.getBoundingClientRect = () => ({ bottom: 82 })
  await resize(896, 920)
  assert.equal(fit.style.height, '432px', 'two rows of suggestions below the game leave the toolbar visible')
  delete reply.getBoundingClientRect
  await resize(896, 800)
  assert.equal(fit.style.height, '432px', 'a shorter chat leaves room for the question')
  await resize(736, 920)
  assert.equal(fit.style.width, '480px', 'the controls still have their own space in a narrower chat')
  check('only a growing game follows previously visible replies', () => {
    const panel = ip().querySelector('.cs-pt-panel')
    let scrolls = 0
    panel.scrollIntoView = () => { scrolls++ }
    transcript.getBoundingClientRect = () => ({ top: 0, bottom: 920 })
    const grow = top => {
      Object.defineProperty(ip(), 'offsetHeight', { configurable: true, value: 541 })
      notifyPanel([{ target: panel }])
      scrolls = 0
      Object.defineProperty(ip(), 'offsetHeight', { configurable: true, value: 829 })
      panel.getBoundingClientRect = () => ({ top: top + 288, bottom: top + 288 + 181 })
      notifyPanel([{ target: ip() }])
      return scrolls
    }
    assert.equal(grow(710), 1, 'the larger game pushed all replies below the composer')
    assert.equal(grow(960), 0, 'the reader was already above the player')
    assert.equal(grow(-420), 0, 'the reader was already below the player')
    // Fit drops from 4× to 3×. The transcript has already kept the later turn in place.
    Object.defineProperty(ip(), 'offsetHeight', { configurable: true, value: 685 })
    panel.getBoundingClientRect = () => ({ top: -211, bottom: -30 })
    notifyPanel([{ target: ip() }])
    assert.equal(scrolls, 0, 'shrinking the game above a later turn preserves the reading position')
    delete transcript.getBoundingClientRect
    delete panel.getBoundingClientRect
    delete panel.scrollIntoView
  })
  await click('All checks (3)', ip())
  check('all checks remain accessible without checkboxes', () => {
    assert.deepEqual([...ip().querySelectorAll('.cs-pt-check')].map(node => node.textContent), ['Sound', 'Robin faces where it flies', 'Camera follows'])
    assert.ok(!ip().querySelector('input[type=checkbox]'))
  })
  await click('Robin faces where it flies', ip())
  await click('Works', ip())
  assert.equal(scenario.storage.playtest, undefined)
  await act(async () => { ip().querySelector('[aria-label="Back to free play"]').click() })
  await act(async () => { ip().querySelector('.cs-ip-bar button[aria-label="Show the Chromatic around the game"]').click() })
  await settle()
  check('Chromatic shows the handheld around the game and is remembered for every game', () => {
    assert.equal(ip().querySelector('.cs-ip-screen').dataset.view, 'device')
    assert.equal(scenario.storage.inlinePlayer.view, 'device')
  })
  const options = async change => {
    await act(async () => { controls.node.querySelector('.cs-opt-gear').click() })
    await act(async () => { [...controls.node.querySelectorAll('.cs-opt-tabs button')].find(tab => tab.textContent === 'Player').click() })
    await act(async () => { controls.node.querySelector(`.cs-opt-box [aria-label="${change} Playtest panel"]`).click() })
    await act(async () => { controls.node.querySelector('.cs-opt-box').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })) })
  }
  await options('Next')
  check('Open in Settings opens the panel', () => {
    assert.equal(scenario.storage.inlinePlayer.panel, true)
    assert.ok(ip().querySelector('.cs-pt-panel'))
  })
  await options('Next')
  check('Closed in Settings folds the panel', () => {
    assert.equal(scenario.storage.inlinePlayer.panel, false)
    assert.ok(ip().querySelector('[aria-label="Playtest"]'))
  })
  scenario.optionSkins = answered({ ok: true, url: 'http://127.0.0.1:4567/tok/demo/index.html', skins: [...skins, { id: 'mine', name: 'Mine', swatch: '#123456' }], skin: 'hermes-midnight' })
  const finishShown = () => ip().querySelector('.cs-ip-bar button[aria-label="Chromatic finish"] .cs-ip-lbl')?.textContent
  const pickSkin = async () => {
    await act(async () => { controls.node.querySelector('.cs-opt-gear').click() })
    await act(async () => { [...controls.node.querySelectorAll('.cs-opt-tabs button')].find(tab => tab.textContent === 'Player').click() })
    await act(async () => { controls.node.querySelector('.cs-opt-box [aria-label="Next Skin"]').click() })
    await act(async () => { controls.node.querySelector('.cs-opt-box').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })) })
  }
  const firstPlayer = scenario.player
  const finishSent = []
  ip().querySelector('iframe').contentWindow.postMessage = message => message.type === 'finish' && finishSent.push(message.id)
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: ip().querySelector('iframe').contentWindow, data: { cs: 'state' } })) })
  delete globalThis.getComputedStyle
  finishSent.length = 0
  await pickSkin()
  check('a finish the open player has switches it at once', () => {
    assert.equal(scenario.storage.inlinePlayer.finish, 'hermes-blue')
    assert.equal(finishShown(), 'Nous Blue')
    assert.deepEqual(finishSent, ['hermes-blue'])
  })
  await pickSkin()
  check('a finish added since the player opened is saved for its next open, and the open player keeps its finish', () => {
    assert.equal(scenario.storage.inlinePlayer.finish, 'mine')
    assert.equal(finishShown(), 'Nous Blue')
    assert.deepEqual(finishSent, ['hermes-blue'])
  })
  const nextFrame = async (url, frameSkins) => {
    scenario.player = answered({ ...firstPlayer.data, url: `http://127.0.0.1:4567/tok/${url}/index.html`, skins: frameSkins })
    await controls.rerender()
  }
  const frameColor = () => ip().querySelector('iframe').getAttribute('src').match(/color=([^&]*)/)[1]
  await nextFrame('withmine', [...skins, { id: 'mine', name: 'Mine', swatch: '#123456' }])
  check('a new frame that has the saved finish opens in it', () => {
    assert.equal(frameColor(), 'mine')
    assert.equal(finishShown(), 'Mine')
  })
  await nextFrame('withoutmine', skins)
  check('a new frame without the saved finish opens in the default and keeps its finish picker', () => {
    assert.equal(frameColor(), 'hermes-midnight')
    assert.equal(finishShown(), 'Nous Black')
  })
  await pickSkin()
  scenario.player = firstPlayer
  await controls.rerender()
  scenario.optionSkins = undefined
  const sentKeys = []
  const visibility = []
  const frame = ip().querySelector('iframe').contentWindow
  frame.postMessage = message => {
    if (message.type === 'key') sentKeys.push(`${message.key}:${message.down ? 'down' : 'up'}`)
    if (message.type === 'release' || message.type === 'hold') visibility.push(message.type)
  }
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window) // the bridge reads the app's colours for the frame
  await act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data: { cs: 'listening' } })) })
  delete globalThis.getComputedStyle
  check('an iframe listening before ready receives the latest visibility', () => assert.deepEqual(visibility, ['release']))
  const keyOn = async (target, type, keyName) => act(async () => { target.dispatchEvent(new dom.window.KeyboardEvent(type, { key: keyName, bubbles: true, cancelable: true })) })
  await act(async () => { ip().querySelector('.cs-ip-stage').dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
  await keyOn(ip().querySelector('.cs-ip-stage'), 'keydown', 'ArrowUp')
  await keyOn(ip().querySelector('.cs-ip-bar button[aria-label="Close the game"]'), 'keydown', 'Enter')
  check('after a click in the player, game keys on the page reach the game, but Enter on a bar button presses the button', () => {
    assert.deepEqual(sentKeys, ['ArrowUp:down'])
  })
  await act(async () => { controls.node.querySelector('textarea[aria-label="Message Hermes"]').dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
  await keyOn(controls.node.querySelector('textarea[aria-label="Message Hermes"]'), 'keydown', 'ArrowDown')
  check('clicking into the message box lets go of a held key, and typing there never reaches the game', () => {
    assert.deepEqual(sentKeys, ['ArrowUp:down', 'ArrowUp:up'])
  })

  const healthy = scenario.status
  const timeout = { ...healthy, isError: true, error: new Error('gateway timed out') }
  const captureRpc = 'plugin.hermretro.capture_image'
  const playerFrame = () => ip().querySelector('iframe')
  const composer = () => controls.node.querySelector('textarea[aria-label="Message Hermes"]')
  const capture = async note => {
    const source = playerFrame().contentWindow
    const image = 'data:image/png;base64,AAAA'
    const marks = [{ id: 'sprite-1', n: 1, name: 'Robin', role: 'game-sprite', image }]
    const pending = Promise.withResolvers()
    const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source, data }))
    source.postMessage = command => {
      if (command.type === 'marks-take') {
        post({ cs: 'marks-taken', id: command.id, marks, image })
        post({ cs: 'state', annotating: false })
      }
    }
    scenario.byMethod[captureRpc] = () => pending.promise
    await act(async () => {
      post({ cs: 'state', annotating: true })
      post({ cs: 'marks', marks })
    })
    await typeInto(ip().querySelector('.cs-ip-mark-note'), note)
    await click('Add to message', ip())
    assert.equal(scenario.calls.at(-1).at(-1), captureRpc)
    return pending
  }

  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const keptFrame = playerFrame()
  const sameStudio = await capture('Keep this mark')
  scenario.status = timeout
  await controls.rerender()
  await act(async () => sameStudio.resolve({ path: '/studio-a/captures/robin.png' }))
  assert.equal(composer().value, '')
  scenario.status = healthy
  await controls.rerender()
  check('submitted marks reach the same frame’s composer after a temporary status timeout', () => {
    assert.ok(playerFrame() === keptFrame)
    assert.equal(composer().value, '1. Keep this mark')
    assert.ok(controls.node.querySelector('.cs-b-chips'))
    assert.equal(scenario.calls.filter(call => call.at(-1) === captureRpc).length, 1)
  })

  const otherStudio = await capture('Do not carry this mark')
  scenario.status = timeout
  await controls.rerender()
  await act(async () => otherStudio.resolve({ path: '/studio-a/captures/private.png' }))
  await act(async () => {
    scenario.connectionId = 'another-gateway'
    scenario.status = healthy
  })
  await controls.rerender()
  check('marks still waiting when the frame is replaced never reach another gateway’s draft', () => {
    assert.ok(playerFrame() !== keptFrame)
    assert.equal(composer().value, '1. Keep this mark')
    assert.equal(scenario.calls.filter(call => call.at(-1) === captureRpc).length, 2)
  })
  delete globalThis.getComputedStyle
  const keptComposer = composer()
  await typeInto(keptComposer, 'Keep my edit and the attached mark')
  const attachment = () => controls.node.querySelector('.cs-b-comp .cs-b-chip[title="/studio-a/captures/robin.png"]')
  const keptChip = attachment()
  assert.ok(keptChip)
  scenario.status = timeout
  await controls.rerender()
  frameAnswersWait()
  const saving = playerFrame().contentWindow
  const flushes = []
  const frameSays = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: saving, data })) })
  const resumed = []
  saving.postMessage = command => (command.type === 'flush' ? flushes.push(command.id) : command.type === 'resume' && resumed.push(command))
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await frameSays({ cs: 'listening', saves: true })
  delete globalThis.getComputedStyle
  await act(async () => { ip().querySelector('.cs-ip-bar button[aria-label="Close the game"]').click() })
  check('Close waits for the game\'s battery save to have its answer', () => {
    assert.equal(flushes.length, 1)
    assert.ok(ip(), 'the player stays until then')
  })
  await frameSays({ cs: 'flushed', id: flushes[0], kept: false })
  check('a save that failed keeps the player, its game running, so Close can try again', () => {
    assert.ok(ip(), 'the player stays')
    assert.equal(resumed.length, 1)
  })
  await act(async () => { ip().querySelector('.cs-ip-bar button[aria-label="Close the game"]').click() })
  await frameSays({ cs: 'flushed', id: flushes[1], kept: true })
  assert.ok(ip() === null, 'the inline player closed')
  assert.ok(composer() === keptComposer)
  scenario.status = healthy
  await controls.rerender()
  check('closing the retained game keeps the same editor and unsent draft through recovery', () => {
    assert.ok(ip() === null, 'the inline player stays closed')
    assert.ok(composer() === keptComposer)
    assert.equal(composer().value, 'Keep my edit and the attached mark')
    assert.ok(attachment() === keptChip)
  })
  await controls.close()
})
