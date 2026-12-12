import assert from 'node:assert/strict'
import { mock } from 'node:test'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, key, mount, page, scenario, settle, typeInto }) => {
  const game = 'fff666fff666'
  const projectRoot = '/home/u/games/FrogPost'
  const sprite = `${projectRoot}/assets/sprites/frog.png`
  const newt = `${projectRoot}/assets/sprites/newt.png`
  const pond = `${projectRoot}/assets/backgrounds/pond.png`
  const cave = `${projectRoot}/assets/backgrounds/cave.png`
  const toad = `${projectRoot}/assets/sprites/toad.png`
  const pondScene = `${projectRoot}/assets/backgrounds/pond_scene.png`
  const caveScene = `${projectRoot}/assets/backgrounds/cave_scene.png`
  const scenes = [
    { id: 'pond', name: 'Pond', background: pondScene, actors: [{ sprite }, { sprite: newt }] },
    { id: 'cave', name: 'Pond', background: caveScene, actors: [{ sprite }] }
  ]
  const piece = (path, name, kind) => ({ path, name, kind, modifiedAt: 1 })
  let project = [piece(sprite, 'Frog', 'sprite'), piece(newt, 'Newt', 'sprite'), piece(pond, 'Pond', 'background'), piece(cave, 'Cave', 'background')]
  const dataUrl = 'data:image/png;base64,AA=='
  const imagePrototype = dom.window.HTMLImageElement.prototype
  const imageSrc = Object.getOwnPropertyDescriptor(imagePrototype, 'src')

  // jsdom does not decode image data. Signal load so the popup draws its normal stage.
  Object.defineProperties(imagePrototype, {
    src: { ...imageSrc, set(value) { imageSrc.set.call(this, value); queueMicrotask(() => this.onload?.()) } },
    naturalWidth: { get: () => 16 },
    naturalHeight: { get: () => 16 }
  })
  dom.window.HTMLCanvasElement.prototype.getContext = () => null

  buildScenario({ selected: game })
  scenario.games = answered({
    games: [{ id: game, title: 'Frog Post', source: true, projectRoot, kind: 'gbstudio', state: 'ready',
      rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
    device: { hardwareEnabled: false, skipped: true }
  })
  scenario.byMethod['session.resume'] = params => ({
    session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
      { role: 'user', content: 'Draw a frog.', timestamp: 1000 },
      { role: 'assistant', content: `MEDIA:${sprite}`, timestamp: 1001 }
    ]
  })
  scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: project })
  const requests = []
  scenario.byMethod['plugin.hermretro.asset'] = ({ path, version }) => (requests.push({ path, version }), { ok: true, path, name: path.split('/').at(-1), kind: path.includes('/sprites/') ? 'sprite' : 'background', width: 16, height: 16, versionId: '1', dataUrl })
  const frames = [[{ sliceX: 0 }], [{ sliceX: 8 }]]
  const versions = [{ id: '1', current: true }]
  scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => path === sprite
    ? { ok: true, path, kind: 'sprite', versions, scenes, sprite: { name: 'Frog', id: 'frog', canvasWidth: 16, canvasHeight: 16, animSpeed: 5,
        animations: ['Idle right', 'Idle left', 'Walk right', 'Walk left'].map((name, slot) => ({ slot, name, frames })) } }
    : path === newt
      ? { ok: true, path, kind: 'sprite', versions, scenes: [], sprite: { name: 'Newt', id: 'newt', canvasWidth: 16, canvasHeight: 16, animations: [{ slot: 0, name: 'Idle', frames: [frames[0]] }] } }
      : { ok: true, path, kind: 'background', versions, scenes: [] }

  const view = await mount(page)
  await settle()
  const opener = view.node.querySelector('button[aria-label="Look closer at frog.png"]')
  assert.ok(opener)
  mock.timers.enable({ apis: ['setInterval'] })
  try {
    await act(async () => opener.click())
    await settle()
    const dialog = view.node.querySelector('[role="dialog"]')
    const active = () => dom.window.document.activeElement
    const text = selector => dialog.querySelector(selector)?.textContent ?? null
    const pressed = scope => [...dialog.querySelectorAll(`${scope} [aria-pressed="true"]`)].filter(node => !node.closest('.cs-v-states')).map(node => node.textContent)
    const zoom = () => text('.cs-v-float.br [title="Fit"]')
    const sceneLoads = () => requests.map(request => request.path).filter(path => path.endsWith('_scene.png'))
    check('the popup takes focus when it opens', () => assert.ok(active() === dialog))
    check('the list shows the game’s pieces by kind, the sprite open on its liveliest state', () => {
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['Sprites', 'Backgrounds'])
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-row')].map(node => node.textContent), ['Frog2', 'Idle', 'Walk', 'Newt', 'Pond', 'Cave'])
      assert.equal(text('.cs-v-row.on'), 'Walk')
      assert.equal(text('.cs-v-crumb'), 'Sprites / Frog')
      assert.equal(text('.cs-v-name'), 'Frog Walk')
    })
    check('a sprite with directions and backgrounds offers its views and directions', () => {
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-views > :not(.cs-v-states) button')].map(node => node.textContent), ['Alone', 'On a background', 'In game', 'Right', 'Left'])
      assert.deepEqual(pressed('.cs-v-views'), ['Alone', 'Right'])
      assert.equal(dom.window.getComputedStyle(dialog.querySelector('.cs-v-states')).display, 'none', 'the compact state picker is for narrow popups')
    })
    check('it animates at the game’s speed', () => assert.equal(text('.cs-v-tag'), 'Frame 1 / 2'))
    await act(async () => mock.timers.tick(100))
    check('the frame advances', () => assert.equal(text('.cs-v-tag'), 'Frame 2 / 2'))

    await key('keydown', 'n', dialog)
    await typeInto(dialog.querySelector('.cs-v-input'), 'Bigger eyes')
    await act(async () => mock.timers.tick(100))
    check('typing in the box while the sprite animates keeps the focus and the draft', () => {
      assert.equal(text('.cs-v-tag'), 'Frame 1 / 2')
      assert.ok(active() === dialog.querySelector('.cs-v-input'))
      assert.equal(dialog.querySelector('.cs-v-input').value, 'Bigger eyes')
    })
    await key('keydown', 'Escape', dialog.querySelector('.cs-v-input'))

    for (const button of [dialog.querySelector('[aria-label="Close"]'), dialog.querySelector('[aria-label="Next frame"]')]) {
      await act(async () => button.focus())
      const space = new dom.window.KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })

      await act(async () => button.dispatchEvent(space))
      check(`Space keeps its own meaning on ${button.getAttribute('aria-label')}`, () => assert.equal(space.defaultPrevented, false))
    }

    await act(async () => dialog.focus())
    await key('keydown', ' ', dialog)
    check('Space pauses', () => assert.ok(dialog.querySelector('[aria-label="Play"]')))
    await key('keydown', 'ArrowRight', dialog)
    check('→ steps a frame', () => assert.equal(text('.cs-v-tag'), 'Frame 2 / 2'))
    await click('Idle', dialog.querySelector('.cs-v-list'))
    await click('Left', dialog.querySelector('.cs-v-views'))
    check('a state row and a direction pick the animation', () => {
      assert.equal(text('.cs-v-name'), 'Frog Idle')
      assert.deepEqual(pressed('.cs-v-views'), ['Alone', 'Left'])
    })
    await click('Walk', dialog.querySelector('.cs-v-states'))
    check('the compact state picker picks a state too', () => {
      assert.equal(text('.cs-v-name'), 'Frog Walk')
      assert.equal(text('.cs-v-states [aria-pressed="true"]'), 'Walk')
    })

    await key('keydown', '+', dialog)
    check('+ zooms in', () => assert.equal(zoom(), '2×'))

    await key('keydown', 'b', dialog)
    check('B shows the sprite on the first background, with the others to pick', () => {
      assert.equal(zoom(), '1×', 'a view switch starts at Fit')
      assert.ok(dialog.querySelector('.cs-v-screen canvas'))
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-bg')].map(node => node.textContent), ['Pond', 'Cave'])
      assert.deepEqual(pressed('.cs-v-bgs'), ['Pond'])
      assert.ok(!dialog.querySelector('.cs-v-tag'), 'no frame tag or playback bar on a background')
    })
    await click('Cave', dialog.querySelector('.cs-v-bgs'))
    check('another background can be picked', () => assert.deepEqual(pressed('.cs-v-bgs'), ['Cave']))
    await key('keydown', 'B', dialog)
    check('B again shows it alone', () => assert.deepEqual(pressed('.cs-v-views').slice(0, 1), ['Alone']))

    check('no scene loads before In game', () => assert.deepEqual(sceneLoads(), []))
    await click('In game', dialog.querySelector('.cs-v-views'))
    await settle()
    check('In game picks among the scenes that use it, loading the first', () => {
      assert.deepEqual(pressed('.cs-v-views'), ['In game', 'Pond'])
      assert.ok(dialog.querySelector('.cs-v-stage canvas'))
      assert.deepEqual(sceneLoads(), [pondScene])
    })
    await act(async () => dialog.querySelectorAll('.cs-v-views > .cs-v-seg:last-child button')[1].click())
    await settle()
    check('a scene with the same name as another can be picked, and loads its own background', () => {
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-views > .cs-v-seg:last-child button')].map(node => node.getAttribute('aria-pressed')), ['false', 'true'])
      assert.deepEqual(sceneLoads(), [pondScene, caveScene])
    })
    await act(async () => {
      emit({ type: 'message.start', session_id: 'rt-of-st-frog' })
      emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Redrew the cave.' } })
    })
    await settle()
    check('when a turn ends, the scene is drawn from its pictures again', () => assert.deepEqual(sceneLoads(), [pondScene, caveScene, caveScene]))

    await key('keydown', 'ArrowDown', dialog)
    await settle()
    check('↓ goes to the next piece', () => {
      assert.equal(text('.cs-v-name'), 'Newt')
      assert.equal(text('.cs-v-row.on'), 'Newt')
      assert.ok(!dialog.querySelector('.cs-v-tag'), 'a still sprite has no frames to show')
    })
    await key('keydown', 'ArrowDown', dialog)
    await settle()
    check('a background shows under its kind', () => {
      assert.equal(text('.cs-v-crumb'), 'Backgrounds')
      assert.equal(text('.cs-v-name'), 'Pond')
    })
    await key('keydown', 'ArrowRight', dialog)
    await settle()
    check('→ goes to the next piece where there are no frames', () => assert.equal(text('.cs-v-name'), 'Cave'))
    await key('keydown', 'ArrowUp', dialog)
    await settle()
    check('↑ goes back', () => assert.equal(text('.cs-v-name'), 'Pond'))
    check('the hints say what the keys do here', () => {
      assert.deepEqual([...dialog.querySelectorAll('.cs-v-keys > span')].map(node => node.textContent), ['↑ ↓Pieces', '← →Pieces', '+ −Zoom', 'NChange', 'EscClose'])
    })

    await key('keydown', 'n', dialog)
    const input = dialog.querySelector('.cs-v-input')
    check('N goes to the change box', () => assert.ok(active() === input))
    await typeInto(input, 'More reeds')
    await key('keydown', 'Escape', input)
    check('Escape in the box leaves it, and the popup stays open', () => {
      assert.ok(active() !== input)
      assert.ok(view.node.querySelector('[role="dialog"]'))
    })
    await key('keydown', 'Escape', dialog)
    check('Escape closes the popup and gives focus back to what opened it', () => {
      assert.ok(view.node.querySelector('[role="dialog"]') === null)
      assert.ok(active() === opener)
    })

    await act(async () => opener.click())
    const composer = view.node.querySelector('textarea[aria-label="Message Hermes"]')
    await act(async () => composer.focus())
    await key('keydown', 'Escape', composer)
    check('closing the popup keeps focus already moved outside it', () => {
      assert.ok(view.node.querySelector('[role="dialog"]') === null)
      assert.ok(active() === composer)
    })
  } finally {
    await view.close()
    mock.timers.reset()
  }

  project = [piece(sprite, 'Frog', 'sprite'), piece(toad, 'Toad', 'sprite')]
  const listed = new Map()
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback }
    observe(node) {
      listed.set(node, this.callback)
      queueMicrotask(() => this.callback([{ isIntersecting: !node.closest('.cs-v-list') }]))
    }
    unobserve() {}
    disconnect() {}
  }
  dom.window.IntersectionObserver = globalThis.IntersectionObserver
  const bare = await mount(page)
  await settle()
  await act(async () => bare.node.querySelector('button[aria-label="Look closer at frog.png"]').click())
  await settle()
  check('a game with no backgrounds offers no On a background', () => {
    assert.deepEqual([...bare.node.querySelectorAll('.cs-v-views .cs-v-seg:first-child button')].map(node => node.textContent), ['Alone', 'In game'])
    assert.ok(!bare.node.querySelector('.cs-v-keys').textContent.includes('Background'))
  })
  check('a list row out of view loads no picture', () => assert.ok(!requests.some(request => request.path === toad)))
  const toadRow = [...bare.node.querySelectorAll('.cs-v-row')].find(node => node.textContent === 'Toad')
  const scrollTo = isIntersecting => act(async () => listed.get(toadRow)([{ isIntersecting }]))
  await scrollTo(true)
  await settle()
  check('a row coming into view shows its picture', () => assert.ok(toadRow.querySelector('img')))
  await scrollTo(false)
  check('a row leaving view lets its picture go and keeps its name', () => {
    assert.ok(!toadRow.querySelector('img'))
    assert.equal(toadRow.textContent, 'Toad')
  })
  await bare.close()
})
