import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
const plan = { all: STAGES, approved: ['brief', 'style'], shown: 'art', questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [] }
const root = '/home/u/games/FrogPost/assets'
const piece = (name, kind, modifiedAt = 1) => ({ name, kind, path: `${root}/${kind}/${name}.png`, modifiedAt })
const frog = piece('Frog', 'sprite', 3000)
const heron = piece('Heron', 'sprite')
const pond = piece('Pond', 'background', 3000)
const cave = piece('Cave', 'background')
const hud = piece('Hud', 'ui')
const frames = [[{ sliceX: 0 }], [{ sliceX: 8 }]]
const frogSprite = {
  name: 'Frog', id: 'frog', canvasWidth: 16, canvasHeight: 16, animSpeed: 7,
  animations: ['Idle right', 'Idle left', 'Hop right', 'Hop left', 'Swim'].map((name, slot) => ({ slot, name, frames: name.startsWith('Idle') ? [frames[0]] : frames }))
}

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
  const watched = []
  globalThis.IntersectionObserver = class {
    constructor(callback, options) { this.callback = callback; this.root = options?.root }
    observe(node) { watched.push({ node, callback: this.callback, root: this.root }) }
    unobserve() {}
    disconnect() {}
  }
  const seen = (test, isIntersecting) => act(async () => { for (const entry of watched) if (entry.node.isConnected && test(entry.node)) entry.callback([{ isIntersecting, target: entry.node }]) })
  const show = test => seen(test, true)
  const isCard = node => node.matches('.cs-b-pm-artcard')
  dom.window.HTMLCanvasElement.prototype.getContext = () => null
  const imageSrc = Object.getOwnPropertyDescriptor(dom.window.HTMLImageElement.prototype, 'src')
  Object.defineProperty(dom.window.HTMLImageElement.prototype, 'src', { ...imageSrc, set(value) { imageSrc.set.call(this, value); queueMicrotask(() => this.onload?.()) } })
  const timers = new Map()
  const { setInterval: realSetInterval, clearInterval: realClearInterval } = globalThis
  globalThis.setInterval = (fn, ms, ...rest) => { const id = realSetInterval(fn, ms, ...rest); timers.set(id, ms); return id }
  globalThis.clearInterval = id => { timers.delete(id); realClearInterval(id) }
  const frameTimers = () => [...timers.values()].filter(ms => Math.round(ms) === 133).length

  buildScenario({ selected: 'fff666fff666' })
  scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, stages: plan })], device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
    { role: 'user', content: 'Approved: style.', timestamp: 2000 }, { role: 'assistant', content: 'The art is ready.', timestamp: 3100 }] })
  scenario.byMethod['plugin.hermretro.build'] = params => (params.action === 'plan' ? { ok: true, plan } : { ok: true })
  scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [frog, pond, heron, hud, cave, piece('Cover', 'cover')] })
  scenario.byMethod['plugin.hermretro.asset'] = ({ path }) => ({ ok: true, path, name: path.split('/').at(-1), kind: 'sprite', width: 16, height: 16, versionId: '1', dataUrl: 'data:image/png;base64,AA==' })
  const infos = []
  scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => {
    infos.push(path)
    return { ok: true, path, kind: path.includes('/sprite/') ? 'sprite' : 'background', versions: [{ id: '1', current: true }], scenes: [], ...(path === frog.path ? { sprite: frogSprite } : {}) }
  }

  const view = await mount(page)
  await settle(50)
  const find = selector => view.node.querySelector(selector)
  let top = 0
  Object.defineProperty(find('.cs-b-pm-art-scroll'), 'scrollTop', { configurable: true, get: () => top, set: value => { top = value } })
  const rail = () => Object.fromEntries([...view.node.querySelectorAll('.cs-b-pm-rail [role="tab"]')].map(tab => [tab.firstChild.textContent, Number(tab.lastChild.textContent)]))
  const shown = () => [...find('.cs-b-pm-art-scroll').children].map(node => node.matches('small') ? `# ${node.textContent}` : node.matches('.cs-b-pm-set') ? `set ${node.querySelector('b').firstChild.textContent}` : node.textContent)

  check('the rail counts every category, New and Noted', () => {
    assert.deepEqual(rail(), { All: 5, Sprites: 2, Backgrounds: 2, Interface: 1, New: 2, Noted: 0 })
    assert.equal(find('.cs-b-pm-rail [aria-selected="true"]').firstChild.textContent, 'All')
    assert.ok(find('.cs-b-pm-rail button:disabled').textContent.startsWith('Noted'))
  })
  check('All shows each kind under its name: sprites as rows, the rest as tiles', () => {
    assert.deepEqual(shown(), ['# Sprites', 'set Frog', 'set Heron', '# Backgrounds', 'NewPond', 'Cave', '# Interface', 'Hud'])
  })
  check('the pieces scroll inside a card of fixed height', () => {
    const style = dom.window.getComputedStyle(find('.cs-b-pm-art'))
    assert.equal(style.height, '420px')
    assert.equal(dom.window.getComputedStyle(find('.cs-b-pm-art-scroll')).overflowY, 'auto')
  })
  check('a sprite reads its info only once its row comes into view', () => assert.deepEqual(infos, []))

  await show(node => node.matches('.cs-b-pm-set') && node.textContent.startsWith('Frog'))
  await settle(50)
  check('a card out of the chat’s view asks nothing, even for a row in view in its grid', () => assert.deepEqual(infos, []))
  const rootOf = test => watched.find(entry => entry.node.isConnected && test(entry.node)).root
  check('the card watches the chat’s view and its rows watch its grid', () => {
    assert.equal(rootOf(isCard), null)
    assert.ok(rootOf(node => node.matches('.cs-b-pm-set')) === find('.cs-b-pm-art-scroll'), 'a row watches the grid')
    assert.ok(rootOf(node => node.matches('.cs-b-pm-tile')) === find('.cs-b-pm-art-scroll'), 'a tile watches the grid')
  })
  await show(isCard)
  await settle(50)
  const frogRow = () => [...view.node.querySelectorAll('.cs-b-pm-set')].find(node => node.textContent.startsWith('Frog'))
  check('a sprite row shows each of its animations, once, and no count', () => {
    assert.deepEqual(infos, [frog.path])
    assert.deepEqual([...frogRow().querySelectorAll('.cs-b-pm-tile')].map(node => node.textContent), ['Idle', 'Hop', 'Swim'])
    assert.equal(frogRow().querySelector('b').textContent, 'FrogNew')
  })
  check('New stays on the name’s line, the name giving way first', () => {
    const name = frogRow().querySelector('b')
    assert.equal(dom.window.getComputedStyle(name).flexWrap, 'nowrap')
    assert.equal(dom.window.getComputedStyle(name.querySelector('span')).textOverflow, 'ellipsis')
    assert.equal(dom.window.getComputedStyle(name.querySelector('i')).flexShrink, '0')
  })

  await show(() => true)
  await settle(50)
  const pictures = () => view.node.querySelectorAll('.cs-b-pm-pic canvas, .cs-b-pm-pic img').length
  check('a card in view plays its sprites and shows its pictures', () => {
    assert.equal(frogRow().querySelectorAll('canvas').length, 3)
    assert.ok(pictures() > 3)
    assert.equal(frameTimers(), 1)
  })
  top = 40
  await seen(isCard, false)
  await settle(50)
  check('a card scrolled out of the chat drops its pictures and timers and keeps its place', () => {
    assert.equal(pictures(), 0)
    assert.equal(frameTimers(), 0)
    assert.deepEqual(frogRow() && [...frogRow().querySelectorAll('.cs-b-pm-tile')].map(node => node.textContent), ['Idle', 'Hop', 'Swim'])
    assert.equal(top, 40)
  })
  await show(isCard)
  await settle(50)
  check('back in view, it plays again', () => {
    assert.equal(frogRow().querySelectorAll('canvas').length, 3)
    assert.equal(frameTimers(), 1)
    assert.equal(top, 40)
  })

  await click('Backgrounds', find('.cs-b-pm-rail'))
  check('a category shows only its own pieces, without headings, from the top', () => {
    assert.deepEqual(shown(), ['NewPond', 'Cave'])
    assert.equal(top, 0)
  })
  await click('New', find('.cs-b-pm-rail'))
  check('New shows the pieces changed since the last message', () => assert.deepEqual(shown(), ['# Sprites', 'set Frog', '# Backgrounds', 'NewPond']))

  await click('Sprites', find('.cs-b-pm-rail'))
  await show(() => true)
  await settle(50)
  await click('Hop', frogRow())
  await settle(50)
  const popup = () => find('.cs-v')
  check('clicking an animation opens the popup on that sprite and animation', () => {
    assert.equal(popup().querySelector('.cs-v-name').textContent, 'Frog Hop')
    assert.equal(popup().querySelector('.cs-v-crumb').textContent, 'Sprites / Frog')
  })
  await act(async () => popup().querySelector('.cs-b-x').click())

  await click('Idle', frogRow())
  await settle(50)
  check('another animation opens on that one', () => assert.equal(popup().querySelector('.cs-v-name').textContent, 'Frog Idle'))
  await act(async () => popup().querySelector('.cs-b-x').click())

  const heronTile = () => [...view.node.querySelectorAll('.cs-b-pm-set')].find(node => node.textContent.startsWith('Heron')).querySelector('.cs-b-pm-tile')
  check('a sprite without animations shows itself as one tile', () => assert.equal(heronTile().textContent, 'Heron'))
  await act(async () => heronTile().click())
  await settle(50)
  check('clicking it opens the popup on that piece', () => assert.equal(popup().querySelector('.cs-v-name').textContent, 'Heron'))
  await typeInto(popup().querySelector('.cs-v-input'), 'Longer neck')
  await click('Save note', popup())
  await act(async () => popup().querySelector('.cs-b-x').click())
  await click('Noted', find('.cs-b-pm-rail'))
  check('Noted shows the pieces with a note, marked', () => {
    assert.equal(rail().Noted, 1)
    assert.deepEqual(shown(), ['# Sprites', 'set Heron'])
    assert.ok(find('.cs-b-pm-set b > em[aria-label="Noted"]'))
  })
  await act(async () => heronTile().click())
  await settle(50)
  await typeInto(popup().querySelector('.cs-v-input'), '')
  await click('Save note', popup())
  await act(async () => popup().querySelector('.cs-b-x').click())
  const selected = () => find('.cs-b-pm-rail [aria-selected="true"]').firstChild.textContent
  check('when its last note goes, Noted gives way to All', () => {
    assert.equal(selected(), 'All')
    assert.equal(rail().Noted, 0)
  })
  const caveTile = () => [...view.node.querySelectorAll('.cs-b-pm-tile')].find(node => node.textContent === 'Cave')
  await act(async () => caveTile().click())
  await settle(50)
  await typeInto(popup().querySelector('.cs-v-input'), 'Darker')
  await click('Save note', popup())
  await act(async () => popup().querySelector('.cs-b-x').click())
  check('a later note elsewhere leaves All selected', () => {
    assert.equal(selected(), 'All')
    assert.ok(caveTile())
  })
  await view.close()
  globalThis.setInterval = realSetInterval
  globalThis.clearInterval = realClearInterval
  delete globalThis.IntersectionObserver
})
