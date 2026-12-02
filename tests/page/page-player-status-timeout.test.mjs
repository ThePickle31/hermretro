import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, complete, doctor, dom, emit, mount, notLoaded, render, scenario, shows, tab, typeInto }) => {
  const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, webExport: true, imageVersion: null, web: { sha256: 'first' } }
  const statusRpc = 'plugin.hermretro.status'
  const playerRpc = 'plugin.hermretro.player'
  const buildRpc = 'plugin.hermretro.game_build_status'
  const timeout = new Error('gateway timed out')
  const statusFailed = data => ({ ...answered(data), isError: true, error: timeout })
  const playerUrl = 'http://127.0.0.1:4567/comet/index.html'
  const cache = new Map()
  const playerQuery = () => scenario.queries.findLast(query => query.key === 'player')
  const playerCalls = () => scenario.calls.filter(call => call.at(-1) === playerRpc).length
  const frame = () => dom.window.document.querySelector('#root .cs-rp-stage iframe')
  const refreshPlayer = async (rerender = render) => {
    const { queryKey, enabled } = playerQuery()
    const key = JSON.stringify(queryKey)
    if (enabled && !cache.has(key)) {
      cache.set(key, answered(await scenario.fns.player()))
      await rerender()
    }
  }
  const send = (node, data) => act(async () => {
    dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: node.contentWindow, data }))
  })
  const deleteGame = id => act(async () => {
    emit({ type: 'plugin.hermretro.job', payload: {
      id, game: game.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' }
    } })
  })

  // The SDK stub does not fetch automatically. Ask once for each enabled, uncached query key, as the
  // player observer does with an infinite stale time. Distinct opens deliberately get the same URL.
  scenario.player = key => cache.get(JSON.stringify(key))
  scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'first' })
  scenario.byMethod[statusRpc] = () => complete
  scenario.appProfile = 'hermretro'
  scenario.connectionId = 'gateway-a'
  scenario.storage = { page: 'emulator', emulatorGame: game.id, setup: { hardwareSkipped: true, onboarded: true } }
  scenario.doctor = answered(doctor([]))
  scenario.gameBuildStatus = answered({ ok: true, game })
  scenario.status = statusFailed()
  await render()
  await refreshPlayer()
  check('a cold status failure shows recovery and opens no player', () => {
    shows('Could not read hermretro')
    assert.ok(frame() === null, 'no player frame')
    assert.equal(playerCalls(), 0)
  })

  scenario.status = answered(await scenario.fns.status())
  await render()
  await refreshPlayer()
  const original = frame()
  assert.ok(original)
  const gameWindow = original.contentWindow
  gameWindow.progress = 123
  const posted = []
  gameWindow.postMessage = message => posted.push(message)
  const originalKey = playerQuery().queryKey
  let statusError = null
  scenario.byMethod[statusRpc] = () => {
    if (statusError) throw statusError
    return complete
  }
  const pollStatus = async error => {
    statusError = error
    try {
      scenario.status = answered(await scenario.fns.status())
    } catch (failure) {
      assert.equal(failure, error)
      scenario.status = statusFailed(scenario.status.data)
    }
    await render()
    await refreshPlayer()
  }

  await pollStatus(timeout)
  const captureRpc = 'plugin.hermretro.capture_image'
  await send(original, {
    cs: 'annotate', target: { name: 'Marker', role: 'game-sprite' }, image: 'data:image/png;base64,AAAA'
  })
  check('a visible game keeps its iframe and query through an RPC timeout', () => {
    shows('Could not read hermretro')
    assert.ok(frame() === original)
    assert.equal(frame().src, playerUrl)
    assert.equal(frame().contentWindow.progress, 123)
    assert.equal(frame().parentElement.classList.contains('off'), false)
    assert.deepEqual(playerQuery().queryKey, originalKey)
    assert.equal(playerQuery().enabled, false)
    assert.deepEqual(posted, [])
    assert.equal(playerCalls(), 1)
    assert.ok(dom.window.document.querySelector('button[aria-label="Ask Hermes"]').disabled)
    assert.ok(dom.window.document.querySelector('button[aria-label="Captures"]').disabled)
    assert.ok(!scenario.calls.some(call => call.at(-1) === captureRpc))
  })
  await pollStatus(null)
  check('recovery keeps the game running without another player request', () => {
    assert.ok(frame() === original)
    assert.ok(frame().contentWindow === gameWindow, 'the same game window')
    assert.equal(playerCalls(), 1)
    assert.deepEqual(posted, [])
  })

  await tab('Games')
  assert.deepEqual(posted.map(message => message.type), ['hold'])
  scenario.focusedSessionId = 'another-chat'
  scenario.status = { isPending: true, isFetching: true }
  await render()
  await pollStatus(timeout)
  await pollStatus(null)
  check('a hidden game stays mounted and held through a new status check and recovery', () => {
    assert.ok(frame() === original)
    assert.ok(frame().parentElement.classList.contains('off'))
    assert.deepEqual(posted.map(message => message.type), ['hold'])
    assert.equal(playerCalls(), 1)
  })
  await tab('Emulator')
  assert.deepEqual(posted.map(message => message.type), ['hold', 'release'])

  scenario.gameBuildStatus = answered({ ok: true, game: { ...game, web: { sha256: 'second' } } })
  await pollStatus(timeout)
  await click('Load the new build')
  await refreshPlayer()
  check('an explicit reload drops the frame and waits for the backend during the timeout', () => {
    assert.ok(frame() === null, 'the frame is dropped')
    assert.notDeepEqual(playerQuery().queryKey, originalKey)
    assert.equal(playerCalls(), 1)
  })
  await pollStatus(null)
  const reloaded = frame()
  assert.ok(reloaded && reloaded !== original, 'recovery opens the explicitly requested replacement')
  assert.equal(playerCalls(), 2)

  const delayedCapture = Promise.withResolvers()
  scenario.byMethod[captureRpc] = () => delayedCapture.promise
  await send(reloaded, {
    cs: 'annotate', target: { name: 'Marker', role: 'game-sprite' }, image: 'data:image/png;base64,AAAA'
  })
  assert.equal(scenario.calls.at(-1).at(-1), captureRpc)

  await act(async () => {
    scenario.connectionId = 'gateway-b'
    scenario.status = statusFailed()
  })
  await render()
  await refreshPlayer()
  check('a genuine gateway switch drops the old frame before the new gateway answers', () => {
    assert.ok(frame() === null, 'the old frame is dropped')
    assert.equal(playerCalls(), 2)
  })
  await pollStatus(null)
  const onNewGateway = frame()
  assert.ok(onNewGateway && onNewGateway !== reloaded)
  await act(async () => delayedCapture.resolve({ path: '/gateway-a/marked-frame.png' }))
  check('a delayed capture from the old gateway cannot open a draft on the new one', () => {
    assert.equal(scenario.storage.page, 'emulator')
    assert.ok(frame() === onNewGateway)
    assert.deepEqual(scenario.clipboard, [])
  })

  await act(async () => { scenario.appProfile = 'another-profile' })
  await render()
  await refreshPlayer()
  check('cached healthy status does not open a player on an unconfirmed ambient profile', () => {
    assert.ok(frame() === null)
    assert.equal(playerCalls(), 3)
  })
  await pollStatus(null)
  check('a confirmed switch to a different ambient profile opens a different frame', () => {
    assert.ok(frame() && frame() !== onNewGateway)
    assert.equal(playerCalls(), 4)
  })

  await pollStatus(timeout)
  const beforeHandoff = frame()
  await click('Open beside the chat')
  const workspace = scenario.workspaces.at(-1)
  const side = await mount({ render: workspace.options.render })
  await refreshPlayer(side.rerender)
  const sideFrame = side.node.querySelector('iframe')
  assert.ok(sideFrame && sideFrame !== beforeHandoff)
  await pollStatus(null)
  await side.rerender()
  check('a handoff during a timeout leaves the side tab as the sole owner after recovery', () => {
    assert.ok(frame() === null, 'no frame in the page')
    assert.ok(side.node.querySelector('iframe') === sideFrame)
    assert.equal(playerCalls(), 5)
  })
  await click('Bring it here')
  await render()
  await refreshPlayer()
  assert.ok(frame() && frame() !== beforeHandoff)
  await act(async () => workspace.close())
  await side.close()

  scenario.byMethod[buildRpc] = { ok: false, code: 'NO_GAME', summary: true }
  scenario.gameBuildStatus.refetch = async () => {
    scenario.gameBuildStatus = answered(await scenario.fns.gameBuildStatus())
    return scenario.gameBuildStatus
  }
  await pollStatus(timeout)
  await deleteGame('delete-from-emulator')
  await render()
  await refreshPlayer()
  check('confirmed removal drops the retained frame and clears the pick even during the timeout', () => {
    assert.deepEqual(scenario.paramsByMethod[buildRpc], { id: game.id, summary: true })
    assert.ok(frame() === null, 'the retained frame is dropped')
    assert.equal(scenario.storage.emulatorGame, null)
    assert.equal(playerCalls(), 6)
  })

  await tab('Games')
  await pollStatus(null)
  buildScenario({ selected: game.id })
  scenario.routes = [{ profile: 'hermretro', connectionId: 'studio' }]
  scenario.byMethod[statusRpc] = () => { throw notLoaded.error }
  scenario.requestProfileHook = (_route, method) => {
    if (method === statusRpc) return complete
    const result = scenario.byMethod[method]
    return typeof result === 'function' ? result() : result
  }
  let routedStatus = await scenario.fns.status()
  assert.equal(routedStatus.via_profile, 'hermretro')
  scenario.status = answered(routedStatus)
  let shelf = [game]
  scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games: [] })
  scenario.games = key => key[2] === 'hermretro' ? {
    ...answered({ ok: true, games: shelf }),
    refetch: async () => { shelf = (await scenario.fns.games()).games }
  } : undefined
  scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 1, presentations: [] }
  await render()
  await tab('Build')
  const play = dom.window.document.querySelector('.cs-b-pc-go')
  assert.ok(play)
  await act(async () => play.click())
  await refreshPlayer()
  const inline = frame()
  assert.ok(inline?.closest('.cs-ip'))
  const inlineKey = playerQuery().queryKey
  const openedBeforeTimeout = playerCalls()
  const inlinePosts = []
  inline.contentWindow.postMessage = message => inlinePosts.push(message)
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await send(inline, { cs: 'state', paused: true })
  inlinePosts.length = 0

  scenario.status = statusFailed(routedStatus)
  await render()
  await refreshPlayer()
  assert.ok(frame() === inline)
  assert.equal(playerQuery().enabled, false)
  const mute = inline.closest('.cs-ip').querySelector('button[aria-label="Mute"]')
  await act(async () => mute.click())
  check('the retained Build player accepts local controls during a timeout', () => {
    assert.deepEqual(inlinePosts.map(message => [message.type, message.action]), [['press', 'sound']])
  })
  inlinePosts.length = 0
  const stage = inline.closest('.cs-ip-stage')
  const keyboard = (type, key, extra = {}) => new dom.window.KeyboardEvent(type, { key, bubbles: true, cancelable: true, ...extra })
  const forwardTab = keyboard('keydown', 'Tab')
  const backTab = keyboard('keydown', 'Tab', { shiftKey: true })
  const switcher = dom.window.document.querySelector('button.cs-b-sw')
  await act(async () => {
    switcher.dispatchEvent(forwardTab)
    switcher.dispatchEvent(backTab)
    stage.dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true }))
    stage.dispatchEvent(keyboard('keydown', 'ArrowUp'))
    stage.dispatchEvent(keyboard('keyup', 'ArrowUp'))
  })
  check('Tab and Shift+Tab remain available and ordinary keys reach the retained game', () => {
    assert.equal(forwardTab.defaultPrevented, false)
    assert.equal(backTab.defaultPrevented, false)
    assert.deepEqual(inlinePosts.map(message => [message.type, message.key, message.down]), [
      ['key', 'ArrowUp', true], ['key', 'ArrowUp', false]
    ])
  })
  inlinePosts.length = 0
  const screenshot = inline.closest('.cs-ip').querySelector('button[aria-label^="Screenshot"]')
  await act(async () => {
    screenshot.focus()
    screenshot.dispatchEvent(keyboard('keydown', 'ArrowUp'))
    screenshot.dispatchEvent(keyboard('keyup', 'ArrowUp'))
  })
  check('game keys still reach the frame with focus on a gated player button', () => {
    assert.ok(dom.window.document.activeElement === screenshot)
    assert.deepEqual(inlinePosts.map(message => [message.type, message.key, message.down]), [
      ['key', 'ArrowUp', true], ['key', 'ArrowUp', false]
    ])
  })
  await send(inline, { cs: 'state', paused: true, annotating: true })
  await send(inline, { cs: 'marks', marks: [{ id: 'tile', n: 1, name: 'Tile' }] })
  inlinePosts.length = 0
  const beforeCancel = scenario.calls.length
  await act(async () => {
    inline.closest('.cs-ip').querySelector('button[aria-label="Cancel and let the game run"]').click()
    stage.dispatchEvent(keyboard('keydown', 'Escape'))
  })
  check('Cancel and Escape end local annotation during the timeout without a backend request', () => {
    assert.deepEqual(inlinePosts.map(message => [message.type, message.on]), [['annotate', false], ['annotate', false]])
    assert.equal(scenario.calls.length, beforeCancel)
  })
  inlinePosts.length = 0
  const note = inline.closest('.cs-ip').querySelector('.cs-ip-mark-note')
  await act(async () => {
    note.focus()
    note.dispatchEvent(keyboard('keydown', 'ArrowUp'))
    note.dispatchEvent(keyboard('keydown', 'Escape'))
  })
  check('Escape in the focused mark note cancels locally and its editing keys stay in the note', () => {
    assert.ok(dom.window.document.activeElement === note)
    assert.deepEqual(inlinePosts.map(message => [message.type, message.on]), [['annotate', false]])
    assert.equal(scenario.calls.length, beforeCancel)
  })
  await send(inline, { cs: 'state', paused: true })
  inlinePosts.length = 0
  scenario.status = answered(routedStatus)
  await render()
  await refreshPlayer()
  check('the same routed Build frame stays manually paused through timeout and recovery', () => {
    assert.ok(frame() === inline)
    assert.deepEqual(playerQuery().queryKey, inlineKey)
    const resume = inline.closest('.cs-ip').querySelector('button[aria-label="Resume"]')
    assert.ok(resume && !resume.disabled)
    assert.deepEqual(inlinePosts, [])
    assert.equal(playerCalls(), openedBeforeTimeout)
  })

  scenario.status = statusFailed(routedStatus)
  await render()
  shelf = [{ ...game, web: { sha256: 'third' } }]
  scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'third' })
  await render()
  await refreshPlayer()
  check('a newer shelf build waits while a status timeout blocks inline player opens', () => {
    assert.ok(frame() === inline)
    assert.deepEqual(playerQuery().queryKey, inlineKey)
    assert.equal(playerCalls(), openedBeforeTimeout)
  })

  scenario.status = answered(routedStatus)
  await render()
  await refreshPlayer()
  const followed = frame()
  assert.ok(followed && followed !== inline)

  const composer = () => dom.window.document.querySelector('.cs-b-comp textarea')
  const draft = composer()
  await typeInto(draft, 'Keep this draft')
  const beforeProfile = playerCalls()
  await act(async () => { scenario.appProfile = 'third-profile' })
  await render()
  await refreshPlayer()
  assert.ok(frame() === followed)
  assert.equal(playerQuery().enabled, false)
  routedStatus = await scenario.fns.status()
  scenario.status = answered(routedStatus)
  await render()
  await refreshPlayer()
  check('a new ambient visit to the same routed studio keeps the inline frame and the Build draft', () => {
    assert.ok(frame() === followed)
    assert.ok(composer() === draft)
    assert.equal(composer().value, 'Keep this draft')
    assert.equal(playerCalls(), beforeProfile)
  })

  const rediscovery = Promise.withResolvers()
  scenario.status = { ...statusFailed(routedStatus), refetch: () => rediscovery.promise }
  shelf = [...shelf, { ...game, id: 'bbb222bbb222', session: { storedId: 'other-conversation' } }]
  await render()
  const waitingFrame = frame()
  assert.ok(waitingFrame)
  await click('Refresh')
  assert.ok(composer().matches(':disabled'))
  const refresh = [...dom.window.document.querySelectorAll('button')].find(button => button.textContent === 'Refresh')
  const beforeShortcut = scenario.calls.length
  await act(async () => {
    refresh.focus()
    refresh.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: '2', ctrlKey: true, bubbles: true, cancelable: true }))
  })
  check('Build ignores its global shortcut while Refresh is pending', () => {
    assert.equal(scenario.storage.buildSelected, game.id)
    assert.ok(frame() === waitingFrame)
    assert.equal(scenario.calls.length, beforeShortcut)
  })
  const beforeDelete = scenario.calls.length
  await deleteGame('delete-from-build')
  await render()
  check('Build revalidates a deletion on its retained route while Refresh is still pending', () => {
    assert.deepEqual(scenario.calls.slice(beforeDelete).filter(call => call.at(-1) === 'plugin.hermretro.games'),
      [['requestProfile', 'hermretro', 'plugin.hermretro.games']])
    assert.deepEqual(shelf, [])
    assert.ok(frame() === null, 'the deleted game has no frame')
  })
  rediscovery.resolve({ ...statusFailed(routedStatus), isSuccess: false })

  shelf = [game]
  scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'first' })
  const healthy = await scenario.fns.status()
  scenario.status = answered(healthy)
  await render()
  await refreshPlayer()
  const beforeSwitch = frame()
  assert.ok(beforeSwitch)

  const otherRoute = { profile: 'hermretro', connectionId: 'replacement' }
  scenario.routes = [otherRoute]
  let replacementRequests = 0
  scenario.requestProfileHook = (route, method) => {
    assert.equal(route, otherRoute)
    assert.equal(method, statusRpc)
    if (++replacementRequests === 1) return complete
    throw timeout
  }
  scenario.status = {
    ...statusFailed(healthy),
    refetch: async () => {
      await assert.rejects(scenario.fns.status(), error => error === timeout)
      return scenario.status
    }
  }
  await render()
  assert.ok(frame() === beforeSwitch)
  await click('Refresh')
  await render()
  check('a timeout after discovering a different route retires the old frame and its controls', () => {
    assert.equal(replacementRequests, 2)
    assert.ok(frame() === null, 'no player frame')
    assert.ok(composer() === null, 'no composer')
  })

  delete globalThis.getComputedStyle
})
