import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><div id="root"></div>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { jsx, jsxs } = await import('react/jsx-runtime')
const { BACKGROUNDS } = await import('../../page/backgrounds/index.js')
const { Background } = await import('../../page/app/background.js')
const { BackgroundLayer } = await import('../../page/app/background-layer.js')

test('every background has a unique id, a start function and its own folder', () => {
  const ids = BACKGROUNDS.map(background => background.id)
  assert.equal(new Set(ids).size, ids.length, `ids repeat: ${ids}`)
  for (const background of BACKGROUNDS) {
    assert.match(background.id, /^[a-z0-9-]+$/)
    assert.equal(typeof background.start, 'function', background.id)
    assert.ok(Array.isArray(background.css ?? []), background.id)
  }
})

test('pages share a running background and get it back as they left it', async () => {
  const platformer = BACKGROUNDS.find(background => background.id === 'platformer')
  const real = platformer.start
  const runs = []
  Object.defineProperty(document, 'hidden', { configurable: true, value: false })
  platformer.start = ({ host, layer, env }) => {
    const run = { host, layer, stopped: false, visibility: [], themes: 0 }
    runs.push(run)
    const unsubscribe = env.onVisibilityChange(() => run.visibility.push(env.isHidden()))
    const unwatchTheme = env.onThemeChange(() => run.themes++)
    return () => { unsubscribe(); unwatchTheme(); run.stopped = true }
  }
  const node = document.createElement('div')
  document.body.append(node)
  const root = createRoot(node)
  const page = content => act(async () => root.render(jsxs('div', { className: 'cs-pad', children: [jsx(BackgroundLayer, {}, 'bg'), content] })))
  const layer = () => node.querySelector('.cs-bg')

  try {
    await page(jsx('section', { children: jsx(Background, { id: 'platformer' }) }, 'build'))
    assert.equal(runs.length, 1, 'started once')
    assert.equal(layer().hidden, false)
    assert.ok(runs[0].host === node.querySelector('.cs-pad'), 'drawn in the page area')

    await page(jsx('article', { children: jsx(Background, { id: 'platformer' }) }, 'games'))
    assert.equal(runs.length, 1, 'another page with the same background: still the first run')
    assert.equal(layer().hidden, false)

    await page(jsx('main', {}, 'setup'))
    assert.equal(layer().hidden, true, 'a page without one: hidden')
    assert.equal(runs[0].visibility.at(-1), true, 'the layer change pauses the background')
    assert.equal(runs[0].stopped, false, 'kept, paused, not stopped')

    await page(jsx('section', { children: jsx(Background, { id: 'platformer' }) }, 'build'))
    assert.equal(layer().hidden, false)
    assert.equal(runs.length, 1, 'back to it: the same run carries on')
    assert.equal(runs[0].visibility.at(-1), false, 'reselecting the layer wakes the background')

    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    document.dispatchEvent(new window.Event('visibilitychange'))
    assert.equal(runs[0].visibility.at(-1), true, 'the document can hide a selected background')
    Object.defineProperty(document, 'hidden', { configurable: true, value: false })
    document.dispatchEvent(new window.Event('visibilitychange'))
    assert.equal(runs[0].visibility.at(-1), false, 'showing the document wakes the selected background')

    const transition = () => Object.assign(new window.Event('transitionend', { bubbles: true }), { propertyName: 'background-color' })
    layer().dispatchEvent(transition())
    assert.equal(runs[0].themes, 0, 'a transition inside the layer does not change the page theme')
    document.body.dispatchEvent(transition())
    assert.equal(runs[0].themes, 1, 'repaint after the page background settles')
    const host = runs[0].host
    await act(async () => {
      host.style.setProperty('--cs-at-ground', '96px')
      host.style.setProperty('--cs-at-bg', 'white')
    })
    assert.equal(runs[0].themes, 1, 'the background’s own inline styles do not wake it')
    await act(async () => host.classList.add('day'))
    assert.equal(runs[0].themes, 2, 'host theme classes can still wake it')
    await act(async () => { node.style.backgroundColor = 'white' })
    assert.equal(runs[0].themes, 3, 'ancestor inline theme styles can still wake it')

    const warned = []
    const warn = console.warn
    console.warn = text => warned.push(text)
    await page(jsx('section', { children: jsx(Background, { id: 'no-such-thing' }) }, 'other'))
    console.warn = warn
    assert.match(warned.join(), /no background "no-such-thing"/)
    assert.equal(layer().hidden, true, 'an unknown id shows nothing')

    await act(async () => root.unmount())
    assert.equal(runs[0].stopped, true, 'stopped with the page')
  } finally {
    platformer.start = real
    delete document.hidden
    node.remove()
  }
})

test('Blank keeps every background hidden, paused, and back on Nous Platformer', async () => {
  const platformer = BACKGROUNDS.find(background => background.id === 'platformer')
  const real = platformer.start
  const runs = []
  Object.defineProperty(document, 'hidden', { configurable: true, value: false })
  platformer.start = ({ layer, env }) => {
    const run = { layer, visibility: [] }
    runs.push(run)
    return env.onVisibilityChange(() => run.visibility.push(env.isHidden()))
  }
  const storage = { background: 'blank' }
  const ctx = { storage: { get: (key, fallback) => storage[key] ?? fallback, set: (key, value) => { storage[key] = value } } }
  const { useLook } = await import('../../page/app/look.js')
  let choose = null
  const Chooser = () => {
    choose = useLook(ctx)[1]
    return null
  }
  const node = document.createElement('div')
  document.body.append(node)
  const root = createRoot(node)
  const page = () => act(async () => root.render(jsxs('div', { className: 'cs-pad', children: [jsx(BackgroundLayer, { ctx }, 'bg'), jsx(Chooser, {}, 'chooser'), jsx(Background, { id: 'platformer' }, 'ask')] })))

  try {
    await page()
    assert.equal(runs.length, 0, 'a page asking for the platformer gets none')
    assert.ok(node.querySelector('.cs-bg') === null, 'no layer')

    await act(async () => choose('platformer'))
    assert.equal(storage.background, 'platformer')
    assert.equal(runs.length, 1)
    assert.equal(node.querySelector('.cs-bg').hidden, false)

    await act(async () => choose('blank'))
    assert.equal(storage.background, 'blank')
    assert.equal(node.querySelector('.cs-bg').hidden, true, 'hidden')
    assert.equal(runs[0].visibility.at(-1), true, 'and paused')
  } finally {
    await act(async () => root.unmount())
    platformer.start = real
    delete document.hidden
    node.remove()
  }
})
