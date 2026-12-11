import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { FIRST_RUN, IMAGES, PROVIDERS, SETTINGS, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

  const first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  const sent = []
  const failing = new Set(['discover_providers', 'image_options'])
  let saved = { provider: null, model: null }
  let images = IMAGES
  scenario.byMethod[FIRST_RUN] = (params = {}) => {
    if (params.action) sent.push(params)
    if (failing.has(params.action) || failing.has(`${params.action}:${params.provider}`)) throw new Error(`${params.action} failed`)
    switch (params.action) {
      case 'image_options': return { ok: true, selected: saved, providers: images }
      case 'image_models': return { ok: true, default: 'klein', models: [{ id: 'klein', label: 'Default', price: '' }] }
      case 'image_select':
        saved = { provider: params.provider, model: params.model }
        return { ok: true }
      case 'image_key':
        images = IMAGES.map(row => (row.id === 'openai' ? { ...row, status: 'ready' } : row))
        return { ok: true, providers: images }
      case 'discover_providers': return { ok: true, model_revision: 'r1', providers: PROVIDERS }
      default: return first
    }
  }
  scenario.byMethod['plugin.hermretro.doctor'] = () => { throw new Error('broker down') }
  await render()

  const { title, rows, dialog, press, open, enter, studioTab } = studioMenu({ act, dom, click, settle })

  await studioTab()
  await open('Model providers')
  await settle(40)
  check('a failed provider search offers Refresh, even with the tool checks failing', () => {
    assert.equal(title(), 'Options › Providers')
    assert.deepEqual(rows(), ['Refresh:'])
  })
  failing.delete('discover_providers')
  await enter('Refresh')
  await settle(40)
  check('Refresh searches again and lists the providers', () => assert.deepEqual(rows().slice(0, 2), ['Anthropic: Shared sign-in · default', 'OpenRouter: Browser sign-in · default']))
  await press('Escape')

  await open('Image generation')
  await settle(40)
  check('a failed image provider search offers Refresh', () => assert.deepEqual(rows(), ['Refresh:']))
  failing.delete('image_options')
  await enter('Refresh')
  await settle(40)
  check('with none saved, no provider shows as in use', () => assert.deepEqual(rows(), ['FAL: Use', 'OpenAI: Add key', 'xAI: Add key']))
  await enter('FAL')
  await settle(40)
  check('Use saves the provider, which then shows as in use', () => {
    assert.deepEqual(saved, { provider: 'fal', model: 'klein' })
    assert.deepEqual(rows(), ['FAL: ✓ Ready', 'Model: Default', 'OpenAI: Add key', 'xAI: Add key'])
  })

  failing.add('image_models:openai')
  await enter('OpenAI')
  await typeInto(dialog().querySelector('input[type=password]'), 'sk-test')
  await act(async () => { dialog().querySelector('form').dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) })
  await settle(60)
  check('a saved key whose provider cannot be selected keeps the one in use and offers Use', () => {
    assert.ok(!dialog(), 'no dialog')
    assert.equal(saved.provider, 'fal')
    assert.deepEqual(rows(), ['FAL: ✓ Ready', 'Model: Default', 'OpenAI: Use', 'xAI: Add key'])
  })
})
