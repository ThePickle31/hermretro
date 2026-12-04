// The studio around the wizard: no panes, a fresh user without a Chromatic, the page's stylesheet and artwork,
// and the dedicated hermretro profile the first step creates.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, dom, scenario, registrations, page, text, heading, click, tab, currentTab, mount, check, answered, status, doctor, installAnswer, complete }) => {
  // Where the setup scenarios leave the app: onboarded with the Chromatic set up, on a profile that has the
  // plugin, tools verified.
  scenario.storage = { setup: { onboarded: true, hardwareSkipped: false, hardwareWanted: true, firmwareDone: true, devmodeDone: true }, page: 'build' }
  scenario.ambient = complete
  scenario.install = installAnswer({ state: 'idle' })

  check('the Desktop sidebar shows HermRetro and opens the existing route', () => {
    const nav = registrations.find(entry => entry.area === 'sidebar.nav' && entry.id === 'nav')
    assert.equal(nav?.data.label, 'HermRetro')
    assert.equal(nav?.data.path, '/hermretro')
  })

  // 9. No panes beside the chat: the agent's work and the game live on the Build page.
  check('the plugin contributes no panes (closing a plugin\'s only pane would switch it off)', () => {
    assert.equal(registrations.filter(entry => entry.area === 'panes').length, 0)
  })
  // 8b. Someone without a Chromatic: one click from the choice page to the studio.
  const kept = scenario.storage
  scenario.storage = {}
  scenario.status = answered(status()); scenario.doctor = answered(doctor([]))
  const fresh = await mount(page)
  check('a fresh user starts on Build', () => { assert.equal(currentTab(), 'Build') })
  scenario.games = answered({ games: [] })
  await tab('Games')
  check('the page carries its stylesheet and artwork', () => {
    const css = dom.window.document.querySelector('style')?.textContent ?? ''
    assert.match(css, /\.cs-page/); assert.match(css, /prefers-reduced-motion/)
    assert.ok(!/#[0-9a-f]{3,6}\b|rgb\(/i.test(css), 'colours come from theme variables only')
    assert.ok(dom.window.document.querySelector('.cs-art'), 'artwork is drawn')
    const vars = dom.window.document.querySelector('.cs-page').getAttribute('style')
    for (const name of ['--cs-hermes', '--cs-cart', '--cs-fly-body', '--cs-fly-wing']) assert.match(vars, new RegExp(`${name}: url\\("data:image/png;base64,`))
  })
  await fresh.close()
  for (const removed of ['home', 'prompts', 'setup']) {
    scenario.storage = { ...kept, page: removed }
    const remembered = await mount(page)
    check(`a remembered ${removed} page opens on Build`, () => { assert.equal(currentTab(), 'Build') })
    await remembered.close()
  }
  scenario.storage = kept

})
