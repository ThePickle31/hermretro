import assert from 'node:assert/strict'

import { artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'

await runScenario(async ({ act, check, dom, mount, page, scenario, settle, answered, status, doctor }) => {
  scenario.storage = { setup: { onboarded: true }, page: 'games' }
  scenario.status = answered(status()); scenario.doctor = answered(doctor([]))
  scenario.games = answered({ games: [] })
  const asks = () => scenario.calls.filter(([, method]) => method === PAGE_ART).length
  const cart = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-cart')
  let answer
  scenario.byMethod[PAGE_ART] = () => new Promise((resolve, reject) => { answer = { resolve, reject } })

  const view = await mount(page)
  await settle()
  check('the page asks the backend for its pictures, and draws without the cartridge until they arrive', () => {
    assert.equal(asks(), 1)
    assert.equal(cart(), '')
  })
  await act(async () => { answer.reject(new Error('gateway closed')) })
  await settle()
  check('a failed answer leaves the cartridge out', () => assert.equal(cart(), ''))

  await view.close()
  const again = await mount(page)
  await settle()
  await act(async () => { answer.resolve(pageArt()) })
  await settle()
  check('the cartridge picture is set once it arrives', () => {
    assert.equal(asks(), 2, 'asked again only because the first answer failed')
    assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
  })

  await again.close()
  await mount(page)
  await settle()
  check('asked once per session: a page opened again keeps the answer', () => {
    assert.equal(asks(), 2)
    assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
  })
}, { liveQueries: ['page-art'] })
