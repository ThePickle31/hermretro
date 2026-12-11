import assert from 'node:assert/strict'

import { artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

const PAGE_ART = 'plugin.hermretro.page_art'

await runScenario(async ({ act, check, click, dom, mount, page, scenario, settle, answered, status, doctor }) => {
  scenario.storage = { setup: { onboarded: true }, page: 'games' }
  scenario.status = answered(status()); scenario.doctor = answered(doctor([]))
  scenario.games = answered({ games: [] })
  const asks = () => scenario.calls.filter(([, method]) => method === PAGE_ART).length
  const cart = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-cart')
  let answer
  scenario.byMethod[PAGE_ART] = () => new Promise(resolve => { answer = resolve })

  const view = await mount(page)
  await settle()
  check('the page asks the backend for its pictures, and draws without the cartridge until they arrive', () => {
    assert.equal(asks(), 1)
    assert.equal(cart(), '')
  })
  await act(async () => { answer(pageArt()) })
  await settle()
  check('the cartridge picture is set once it arrives', () => {
    assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
  })

  await click('Check studio connection')
  await settle()
  await view.close()
  await mount(page)
  await settle()
  check('asked once per session: a refresh and a page opened again keep the answer', () => {
    assert.equal(asks(), 1)
    assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
  })
}, { liveQueries: ['page-art'] })
