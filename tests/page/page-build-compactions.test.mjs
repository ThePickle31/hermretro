// A Build chat's compactions are read beside its resume: a slow read never holds the chat up.
// Run alone: node tests/page/page-build-compactions.test.mjs [path to a node_modules folder]
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogPost } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, emit, installAnswer, mount, page, scenario, settle }) => {
  const frog = frogPost()
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-frog' } }], device: { hardwareEnabled: false, skipped: true } })
  scenario.install = installAnswer({ state: 'idle' })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: true, messages: params.omit_messages ? [] : [
    { role: 'user', content: 'make the frog jump', timestamp: 1000 },
    { role: 'assistant', content: 'Planning the jump.', timestamp: 1001 }
  ] })
  const asked = []
  let release = null
  scenario.byMethod['plugin.hermretro.compactions'] = params => {
    asked.push(params)

    return new Promise(resolve => { release = () => resolve({ ok: true, compactions: [{ at: 1_000_500, text: 'What the model was given.' }] }) })
  }

  // A second game: its one build's result came back compact, and its saved snapshot is what says it passed.
  const toad = { ...frog, id: 'aaa111bbb222', title: 'Toad Post', session: { storedId: 'st-toad' } }
  let releaseBuilds = null
  scenario.byMethod['plugin.hermretro.builds'] = params => (params.stored === 'st-toad'
    ? new Promise(resolve => { releaseBuilds = () => resolve({ ok: true, builds: [
      { id: '42', at: 1_002_500, builds: [1000], buildRefs: ['first'], buildCalls: [{ id: 'first', ref: 'first', timestamp: 1002 }], reason: 'build' }
    ] }) })
    : { ok: true, builds: [] })

  const view = await mount(page)
  await settle()
  check('the chat is attached while its compactions are still being read', () => {
    assert.deepEqual(asked, [{ stored: 'st-frog' }])
    assert.ok(release, 'the read is pending')
    assert.match(view.node.textContent, /Planning the jump\./)
    assert.doesNotMatch(view.node.textContent, /Context compacted/)
  })

  await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'The frog jumps now.' } }))
  await settle()
  check('an event that arrives meanwhile is applied', () => { assert.match(view.node.textContent, /The frog jumps now\./) })

  await act(async () => { release() }); await settle()
  await act(async () => { view.node.querySelector('.cs-b-wk-head[aria-expanded="false"]')?.click() }); await settle()
  check('the compactions join the trace as it is, the event kept', () => {
    assert.match(view.node.textContent, /The frog jumps now\./)
    assert.match(view.node.textContent, /Context compacted/)
  })

  // The compactions read answers before the saved builds do: the trace is built again, and the build still settles.
  scenario.games = answered({ games: [toad], device: { hardwareEnabled: false, skipped: true } })
  buildScenario({ selected: toad.id })
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
    { role: 'user', text: 'build the toad', timestamp: 1000 },
    { role: 'tool', name: 'tool_call', tool_call_id: 'first', timestamp: 1002, args: { calls: [{ name: 'chromatic_rom_build', arguments: {} }] } },
    { role: 'assistant', text: 'Built.', timestamp: 1003 }
  ] })
  scenario.byMethod['plugin.hermretro.compactions'] = { ok: true, compactions: [] }
  const second = await mount(page)
  await settle()
  check('a build whose saved snapshot has not answered yet is unknown', () => {
    assert.ok(releaseBuilds, 'the saved builds are still being read')
    assert.match(second.node.textContent, /Outcome unknown/)
  })
  await act(async () => { releaseBuilds() }); await settle()
  check('the saved build settles the result on the trace that was built again', () => {
    assert.doesNotMatch(second.node.textContent, /Outcome unknown/)
  })
})
