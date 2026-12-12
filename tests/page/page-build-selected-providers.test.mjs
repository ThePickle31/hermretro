import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(
  async ({ buildScenario, scenario, page, act, mount, settle, typeInto, check, answered, holdTimers }) => {
    holdTimers()
    buildScenario({ selected: 'new' })
    scenario.games = answered({ games: [], pending: [] })
    scenario.firstRun = {
      ...scenario.firstRun,
      provider_decision: 'imported',
      provider_ids: ['custom:sandbox', 'off', 'custom:ambiguous']
    }
    const other = { provider: 'west', model: 'script' }
    const endpoint = (slug, aliases) => ({
      slug,
      name: slug.toUpperCase(),
      aliases,
      is_user_defined: true,
      authenticated: true,
      models: ['script']
    })
    const rows = [
      endpoint('west', ['custom:sandbox', 'custom:ambiguous']),
      endpoint('sandbox', ['custom:sandbox']),
      endpoint('lab', ['off', 'custom:ambiguous']),
      { slug: 'off', name: 'Real off', authenticated: false, models: ['script'] }
    ]
    const calls = []
    scenario.byMethod['session.create'] = (params) => {
      calls.push(params)
      return { session_id: 'rt', stored_session_id: 'st', info: params, messages: [] }
    }
    scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
    scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
    scenario.storage.buildModel = { ...other }
    scenario.models = { isPending: true }
    const view = await mount(page)
    await settle()
    const press = (selector) => act(async () => view.node.querySelector(selector).click())
    const idea = () => view.node.querySelector('textarea[aria-label="Your game idea"]')
    const send = async () => {
      await press('.cs-b-new .cs-b-send')
      await settle()
    }
    await typeInto(idea(), 'a racing game')
    await send()
    check('pending catalog never uses the previous pick', () => assert.equal(calls.length, 0))
    scenario.models = { isError: true, data: { ...other, providers: rows } }
    await view.rerender()
    await send()
    check('failed catalog leaves the idea unsent', () => {
      assert.equal(calls.length, 0)
      assert.equal(idea().value, 'a racing game')
    })
    scenario.models = answered({ ...other, providers: rows })
    await view.rerender()
    await send()
    check('saved west and the unselected studio default cannot capture a shared alias', () =>
      assert.equal(calls.length, 0)
    )
    delete scenario.storage.buildModel
    await view.rerender()
    await send()
    check('skipping defaults does not allow an implicit provider', () => assert.equal(calls.length, 0))
    await press('.cs-b-mp-chip')
    check('only the exact custom endpoint is offered', () => {
      const offered = [...view.node.querySelectorAll('.cs-b-mp-prov')].map((node) => node.getAttribute('aria-label'))
      assert.deepEqual(offered, ['SANDBOX'])
    })
    await press('.cs-b-mp-row[title="script · SANDBOX"]')
    await send()
    check('the explicitly selected endpoint is sent to Hermes', () => {
      assert.equal(calls.length, 1)
      assert.equal(calls[0].provider, 'sandbox')
      assert.equal(calls[0].model, 'script')
    })
    await view.close()
  }
)
