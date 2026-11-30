// Running the platformer background (page/backgrounds/platformer/run.js) in the page area, behind the Build page's
// New Game form, with a fake world and a fake clock, in jsdom: it is built for the area alone (the form takes no
// part), keeps its world while the area keeps its size, follows the theme even under reduced motion, cleans up, and
// the header (with the game switcher's menu) stays above the form.
import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { runAttract, SCALE } = await import('../../page/backgrounds/platformer/run.js')
const { buildLevel } = await import('../../page/backgrounds/platformer/level.js')
const { BUILD_PAGE } = await import('../../page/pages/build/index.js')
const { SHELL_CSS } = await import('../../page/app/shell.css.js')

const NIGHT = 'rgb(16, 18, 24)', DAY = 'rgb(250, 250, 250)'
// The stylesheet the Build page actually gets (after the shell's): a rule dropped from its composition fails here
// even if it is still in new-game-glass.css.js.
const BUILD_CSS = SHELL_CSS + BUILD_PAGE.css.join('\n')

/** The New Game area with its form, a fake world, a fake clock and frame queue. */
function setup({ still = false, hidden = false } = {}) {
  const dom = new JSDOM(`<!doctype html><div class="cs-pad build" style="background-color: ${NIGHT}">
    <div class="cs-bg" data-bg="platformer"><canvas></canvas></div><div class="cs-b-chat cs-b-attract"><header class="cs-b-head"></header>
    <div class="cs-b-new"><h1></h1><div class="cs-b-comp"><textarea></textarea></div></div></div></div>`)
  const doc = dom.window.document, host = doc.querySelector('.cs-pad'), form = doc.querySelector('.cs-b-new')
  // layout: jsdom has none, so the area and the canvas report a rectangle
  const box = (el, x, y, w, h) => { el.getBoundingClientRect = () => ({ left: x, top: y, right: x + w, bottom: y + h, width: w, height: h }) }
  box(host, 0, 0, 1200, 800); box(doc.querySelector('canvas'), 0, 0, 1200, 800)
  const worlds = [], frames = new Map(), timers = new Map(), paints = new Map()
  const makeWorld = seed => {
    const w = { seed, builds: [], palettes: [], renders: 0, steps: 0, score: 0, coinsGot: 0 }
    Object.assign(w, {
      build: (W, H, boxes) => { Object.assign(w, { W, H }); w.builds.push({ W, H, boxes }) },
      attach: (cv, sky) => w.palettes.push(sky), setPalette: sky => w.palettes.push(sky),
      step: () => w.steps++, render: () => w.renders++
    })
    worlds.push(w)
    return w
  }
  const motion = { matches: still, listeners: [], addEventListener(_, f) { this.listeners.push(f) }, removeEventListener(_, f) { this.listeners = this.listeners.filter(g => g !== f) } }
  let observed = null, resized = null, theme = null, visibility = null, now = 0, nextId = 0
  const enqueue = (queue, fn) => { queue.set(nextId, fn); return nextId++ }
  const fire = (queue, time) => {
    for (const [id, fn] of [...queue]) if (queue.delete(id)) fn(time)
  }
  const env = {
    raf: f => enqueue(frames, f), caf: id => frames.delete(id), setTimer: f => enqueue(timers, f), clearTimer: id => timers.delete(id),
    afterPaint: f => { const id = enqueue(paints, f); return () => paints.delete(id) },
    getStyle: el => dom.window.getComputedStyle(el), isHidden: () => hidden, motion,
    observeLayout: (attribute, onChange) => { observed = attribute; resized = onChange; return () => { observed = resized = null } },
    onThemeChange: callback => { theme = callback; return () => { theme = null } },
    onVisibilityChange: callback => { visibility = callback; return () => { visibility = null } }
  }
  const stop = runAttract({ host, canvasEl: doc.querySelector('canvas'), makeWorld, env, seed: 5 })
  const tick = (n = 1) => { for (let i = 0; i < n; i++) { now += 1000 / 60; fire(frames, now) } }
  return {
    dom, doc, host, form, worlds, frames, timers, paints, tick, paint: () => fire(paints), fireTimers: () => fire(timers), stop, observed: () => observed,
    listening: () => [theme, visibility, ...motion.listeners].filter(Boolean).length,
    resize: () => resized?.(), theme: () => theme?.(), hide: value => { hidden = value; visibility() },
    setMotion: value => { motion.matches = value; for (const listener of motion.listeners) listener() }
  }
}

test('the level is built for the area alone, not around the form, and keeps going', () => {
  const t = setup()
  assert.ok(t.form.isConnected)
  assert.equal(t.paints.size, 1, 'startup waits for one render opportunity')
  t.resize(); t.theme(); t.fireTimers(); t.tick(4)
  assert.equal(t.worlds.length, 0, 'other wakeups cannot start the world before the first paint')
  assert.equal(t.frames.size, 0)
  t.paint()
  assert.equal(t.worlds.length, 1)
  assert.deepEqual(t.worlds[0].builds[0], { W: 600, H: 400, boxes: { flat: [] } }, 'built from the area size only')
  assert.equal(t.observed(), 'data-at-flat', 'the area and its flat-ground markers are watched for size changes')
  assert.deepEqual(t.worlds[0].palettes, ['night'])
  t.tick(30)
  assert.ok(t.worlds[0].steps > 20 && t.worlds[0].renders > 20)
  t.stop()
  assert.equal(t.observed(), null, 'resize watching stopped')
  assert.equal(t.listening(), 0, 'listeners removed')
  assert.equal(t.frames.size, 0, 'pending frame cancelled')
})

test('a resize to the same size (the page shown again, or another page with this background) keeps the world', () => {
  const t = setup()
  t.paint()
  t.resize(); t.fireTimers()
  assert.equal(t.worlds.length, 1, 'she keeps playing the same level')
  t.host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 1000, bottom: 800, width: 1000, height: 800 })
  t.resize(); t.fireTimers()
  assert.equal(t.worlds.length, 2, 'a new size: a level that fits it')
  t.stop()
})

test('while hidden it waits: another page\'s size rebuilds nothing until it is shown again', () => {
  const t = setup()
  t.paint()
  t.tick(10)
  const steps = t.worlds[0].steps
  t.resize()
  t.hide(true)
  assert.equal(t.frames.size, 0, 'cancelled the scheduled frame')
  assert.equal(t.timers.size, 0, 'cancelled the scheduled rebuild')
  assert.equal(t.observed(), null, 'hidden backgrounds do not watch the other page layout')
  t.host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 1200, bottom: 2400, width: 1200, height: 2400 })
  t.resize(); t.theme(); t.fireTimers(); t.tick(100)
  assert.equal(t.timers.size, 0, 'hidden changes schedule no work')
  assert.equal(t.worlds.length, 1, 'no rebuild while another page is shown')
  t.host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 1200, bottom: 800, width: 1200, height: 800 })
  t.hide(false)
  t.paint()
  t.tick(1)
  assert.equal(t.worlds.length, 1, 'shown again at its own size: the same world')
  assert.equal(t.worlds[0].steps, steps, 'unpausing does not catch up on hidden time')
  t.tick(5)
  assert.ok(t.worlds[0].steps > steps, 'the level resumes')
  t.stop()
})

test('a background mounted while hidden waits for visibility before making a world', () => {
  const t = setup({ hidden: true })
  assert.equal(t.timers.size, 0)
  assert.equal(t.frames.size, 0)
  assert.equal(t.paints.size, 0)
  t.hide(false)
  assert.equal(t.paints.size, 1)
  t.hide(true)
  assert.equal(t.paints.size, 0, 'hide cancels the pending first draw')
  t.paint()
  assert.equal(t.worlds.length, 0)
  t.hide(false)
  t.paint()
  assert.equal(t.worlds.length, 1)
  t.stop()
})

test('returning to a resized page waits for paint before replacing the retained level', () => {
  const t = setup()
  t.paint()
  t.hide(true)
  t.host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 1000, bottom: 800, width: 1000, height: 800 })
  t.hide(false)
  t.resize(); t.theme(); t.setMotion(true); t.fireTimers(); t.tick(4)
  assert.equal(t.worlds.length, 1, 'visibility and other wakeups cannot rebuild before the form has painted')
  t.paint()
  assert.equal(t.worlds.length, 2)
  assert.equal(t.worlds[1].W, 500)
  assert.equal(t.frames.size, 0, 'the resized still world keeps the frame queue idle')
  t.stop()
})

test('switching reduced motion freezes and resumes the same level', () => {
  const t = setup()
  t.paint()
  t.tick(30)
  const world = t.worlds[0], steps = world.steps
  t.setMotion(true)
  assert.equal(t.frames.size, 0, 'motion switch cancels the pending frame')
  t.fireTimers(); t.tick(120)
  assert.equal(t.worlds.length, 1)
  assert.equal(world.steps, steps)
  t.setMotion(false)
  t.fireTimers(); t.tick(5)
  assert.equal(t.worlds.length, 1)
  assert.ok(world.steps > steps)
  t.stop()
})

test('publishes the ground geometry before building a level', () => {
  const t = setup({ still: true })
  const height = 384
  const { groundY } = buildLevel(600, height, 5)
  const offset = `${(height - groundY) * SCALE}px`

  assert.equal(t.worlds.length, 0)
  assert.equal(t.host.style.getPropertyValue('--cs-at-ground'), offset)
  t.paint()
  assert.equal(t.worlds.length, 1)
  assert.equal(t.host.style.getPropertyValue('--cs-at-ground'), offset)
  assert.equal(t.frames.size, 0)
  t.stop()
})

test('the shelf\'s span is kept flat even with reduced motion, and the page learns where the ground is', () => {
  const t = setup({ still: true })
  t.paint()
  const shelf = t.doc.createElement('nav')
  let width = 400
  shelf.setAttribute('data-at-flat', '')
  shelf.getBoundingClientRect = () => ({ left: 400, right: 400 + width, top: 600, bottom: 760, width, height: 160 })
  t.host.append(shelf)
  assert.equal(t.host.style.getPropertyValue('--cs-at-ground'), '96px')
  t.resize()
  t.fireTimers()
  assert.equal(t.worlds.length, 2, 'the shelf appeared: rebuilt')
  assert.deepEqual(t.worlds[1].builds[0].boxes, { flat: [[200, 400]] }, 'its span in game pixels')
  t.resize()
  t.fireTimers()
  assert.equal(t.worlds.length, 2, 'nothing moved: no rebuild')
  width = 520
  t.resize()
  t.fireTimers()
  assert.deepEqual(t.worlds[2].builds[0].boxes, { flat: [[200, 460]] }, 'a cartridge more: rebuilt with the wider span')
  assert.equal(t.frames.size, 0, 'layout changes repaint without starting the loop')
  t.stop()
  assert.equal(t.host.style.getPropertyValue('--cs-at-ground'), '', 'removed on stop')
})

test('scrolling the form or typing in it leaves the game running', () => {
  const t = setup()
  t.paint()
  const ta = t.doc.querySelector('textarea')
  t.form.scrollTop = 120
  t.form.dispatchEvent(new t.dom.window.Event('scroll'))
  for (let i = 0; i < 8; i++) ta.dispatchEvent(new t.dom.window.Event('input', { bubbles: true }))
  t.fireTimers()
  assert.equal(t.worlds.length, 1, 'the same world: she is not sent back to the start')
  t.stop()
})

test('the page colour is set on the area, where the title and the frosted composer (in the form) inherit it', () => {
  const t = setup()
  t.paint()
  const style = t.doc.createElement('style')
  style.textContent = BUILD_CSS
  t.doc.head.append(style)
  const get = sel => t.dom.window.getComputedStyle(t.doc.querySelector(sel)).getPropertyValue('--cs-at-bg').trim()
  assert.equal(get('h1'), NIGHT, 'the title inherits it')
  assert.equal(get('.cs-b-comp'), NIGHT, 'the composer inherits it')
  t.stop()
  assert.equal(t.host.style.getPropertyValue('--cs-at-bg'), '', 'removed on stop')
})

test('the composer and the two frosted choice states are glass over the level, from the Build stylesheet', () => {
  const t = setup()
  const style = t.doc.createElement('style')
  style.textContent = BUILD_CSS
  t.doc.head.append(style)
  const opt = cls => {
    const el = t.doc.createElement('button')
    el.className = cls
    t.form.append(el)
    return el
  }
  const plain = opt('cs-b-opt'), selected = opt('cs-b-opt on')
  const css = el => t.dom.window.getComputedStyle(el)  // the cascaded rule, in the page's own order
  const bg = el => css(el).getPropertyValue('background').replace(/\s+/g, ' ').trim()
  for (const [name, el] of [
    ['.cs-b-new .cs-b-comp', t.doc.querySelector('.cs-b-new .cs-b-comp')],
    ['.cs-b-opt (unselected)', plain],
    ['.cs-b-opt.on (selected)', selected]
  ]) {
    assert.match(css(el).getPropertyValue('backdrop-filter'), /blur\(/, `${name} blurs the level behind it`)
  }
  assert.equal(bg(t.doc.querySelector('.cs-b-new .cs-b-comp')), 'var(--cs-at-glass)', 'the composer is see-through page colour')
  assert.equal(bg(plain), 'var(--cs-at-glass)', 'an unselected choice is see-through page colour')
  assert.equal(
    bg(selected),
    'color-mix(in srgb, var(--ui-accent) 10%, var(--cs-at-glass))',
    'a selected choice tints the glass with the accent, not the plain form colour'
  )
  t.stop()
})

test('under reduced motion it draws one still frame and repaints it when the theme changes', () => {
  const t = setup({ still: true })
  t.paint()
  const w = t.worlds[0]
  assert.equal(w.steps, 90, 'settled once')
  const renders = w.renders
  t.tick(120)
  assert.equal(t.frames.size, 0)
  assert.equal(w.steps, 90, 'no animation')
  assert.equal(w.renders, renders, 'no repaint while nothing changed')
  t.host.style.backgroundColor = DAY
  t.theme()
  t.fireTimers()
  assert.deepEqual(w.palettes, ['night', 'day'])
  assert.ok(w.renders > renders, 'the still frame repainted in the day palette')
  assert.equal(t.host.style.getPropertyValue('--cs-at-bg'), DAY, 'the glass and the title glow follow the theme')
  t.stop()
})

test('the header (and the game switcher\'s menu) stays above the form; the level stays behind both', () => {
  const t = setup()
  const style = t.doc.createElement('style')
  style.textContent = BUILD_CSS
  t.doc.head.append(style)
  const z = sel => Number(t.dom.window.getComputedStyle(t.doc.querySelector(sel)).zIndex)
  assert.ok(z('.cs-b-head') > z('.cs-b-new'), `header ${z('.cs-b-head')} over form ${z('.cs-b-new')}`)
  assert.ok(z('.cs-b-new') > z('.cs-bg'), 'the form over the level')
  t.stop()
})

test('the composer stays above the frosted choice cards, so its model picker opens over them', () => {
  const t = setup()
  const style = t.doc.createElement('style')
  style.textContent = BUILD_CSS
  t.doc.head.append(style)
  const opt = t.doc.createElement('button')
  opt.className = 'cs-b-opt'
  t.form.append(opt)
  const css = sel => t.dom.window.getComputedStyle(t.doc.querySelector(sel))
  assert.equal(css('.cs-b-comp').position, 'relative', 'the composer is positioned')
  assert.ok(Number(css('.cs-b-comp').zIndex) > (Number(css('.cs-b-opt').zIndex) || 0), `composer ${css('.cs-b-comp').zIndex} over the cards ${css('.cs-b-opt').zIndex}`)
  t.stop()
})
