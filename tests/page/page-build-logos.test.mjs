import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { registerAliases } from './aliases.mjs'
import { artFile, artUrl, pageArt } from './art-fixture.mjs'
import { runScenario } from './harness.mjs'

registerAliases()

await runScenario(async ({ buildScenario, act, dom, emit, scenario, page, settle, mount, check, answered }) => {
  const { LOGOS, providerBrand } = await import('../../page/shared/art/providers/index.js')

  check('every logo has a light and a dark file that is in art/providers/, and the official page it came from', () => {
    for (const [brand, logo] of Object.entries(LOGOS)) {
      assert.ok(artFile(`providers/${logo.light}`).length, brand)
      assert.ok(artFile(`providers/${logo.dark}`).length, brand)
      assert.match(logo.source, /^https:\/\//, brand)
      assert.ok(logo.name, brand)
    }
  })
  check('the shipped page carries the provider artwork notice', () => {
    assert.match(readFileSync(new URL('../../desktop/plugin.js', import.meta.url), 'utf8').slice(0, 800), /not covered by the MIT licence/)
  })
  check('the shipped page carries no logo and no cartridge, in the rows the bundler writes', () => {
    const bundle = readFileSync(new URL('../../desktop/plugin.js', import.meta.url), 'utf8')
    const logos = Object.values(LOGOS).flatMap(logo => [logo.light, logo.dark]).map(name => `providers/${name}`)
    for (const name of ['cart-hermretro.png', ...logos].filter(name => name.endsWith('.png'))) {
      assert.ok(!bundle.includes(JSON.stringify(artFile(name).toString('base64').slice(0, 96))), name)
    }
    assert.ok(!bundle.includes('data:image/svg+xml'))
  })
  check('provider aliases and unknown providers', () => {
    assert.equal(providerBrand('openai-codex').name, 'OpenAI')
    assert.equal(providerBrand('claude-subscription-directsdk-experimental').name, 'Claude')
    assert.equal(providerBrand('NOUS').name, 'Nous Research', 'slugs match whatever their case')
    assert.equal(providerBrand('custom'), null)
    assert.equal(providerBrand(undefined), null)
    assert.equal(providerBrand('unknown-provider'), null)
  })

  buildScenario({ selected: 'fff666fff666' })
  scenario.games = answered({ games: [{ id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
    state: 'ready', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
  device: { hardwareEnabled: false, skipped: true } })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
  scenario.models = answered({ model: 'gpt-6.2-sol', provider: 'openai-codex', providers: [
    { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol'] },
    { slug: 'novita', name: 'Novita AI', authenticated: true, models: ['deepseek-v4'] },
    { slug: 'stepfun', name: 'StepFun', authenticated: true, models: ['step-4'] },
    { slug: 'custom', name: 'Custom endpoint', authenticated: true, models: ['local-1'] }] })
  scenario.theme = 'dark'

  const view = await mount(page)
  await settle()
  await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium' } }) })
  await settle()
  const chip = () => view.node.querySelector('.cs-b-mp-chip')
  const pop = () => view.node.querySelector('.cs-b-mp-pop')
  const tiles = () => [...pop().querySelectorAll('.cs-b-mp-prov')].map(node => node.firstChild)
  await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  const letters = () => tiles().map(node => node.dataset.brand ?? node.textContent)

  check('letter marks until the pictures arrive', () => {
    assert.ok(!chip().querySelector('.cs-b-mp-mark img'), 'no logo on the button')
    assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu'])
  })
  scenario['page-art'] = { isError: true, error: new Error('gateway closed'), isFetching: false, data: undefined }
  await view.rerender()
  check('letter marks when the backend cannot send them', () => assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu']))
  scenario['page-art'] = answered({ ok: false, code: 'UNAVAILABLE', error: 'gone' })
  await view.rerender()
  check('letter marks when the backend has none', () => assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu']))
  scenario['page-art'] = answered(pageArt())
  await view.rerender()

  check('the button, the rail and the model rows show the provider\u2019s logo, hidden from screen readers', () => {
    const mark = chip().querySelector('.cs-b-mp-mark')
    assert.equal(mark.dataset.brand, 'OpenAI')
    assert.equal(mark.getAttribute('aria-hidden'), 'true')
    assert.equal(mark.querySelector('img').getAttribute('alt'), '')
    assert.deepEqual(tiles().map(node => node.dataset.brand ?? node.textContent), ['OpenAI', 'Novita AI', 'StepFun', 'Cu'], 'no logo: letters, two when another provider starts the same')
    assert.equal(pop().querySelector('.cs-b-mp-row .cs-b-mp-glyph').dataset.brand, 'OpenAI')
    assert.equal(pop().querySelector('.cs-b-mp-prov[aria-label="ChatGPT or Codex Subscription"]').title, 'ChatGPT or Codex Subscription', 'the name stays on the tile')
  })
  check('an SVG logo is shown as the backend sent it', () => {
    assert.equal(tiles()[2].querySelector('img').getAttribute('src'), artUrl('providers/stepfun.svg'))
  })
  check('dark theme: the brand\u2019s version for dark backgrounds, and a plate under a mark that has none', () => {
    assert.equal(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), artUrl('providers/openai-dark.png'))
    assert.ok(tiles()[1].classList.contains('plate'), 'Novita has no version for dark backgrounds')
    assert.ok(!tiles()[2].classList.contains('plate'), 'StepFun\u2019s white disc shows on dark')
  })
  const darkLogo = chip().querySelector('.cs-b-mp-mark img').getAttribute('src')

  scenario.theme = 'light'
  await view.rerender()
  check('light theme: the light version, and no plate', () => {
    assert.equal(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), artUrl('providers/openai.png'))
    assert.notEqual(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), darkLogo)
    assert.ok(!tiles()[1].classList.contains('plate'))
    assert.ok(tiles()[2].classList.contains('plate'), 'StepFun\u2019s white disc gets a dark plate on light')
  })
})
