// Switching pages shows the page at once: Build draws while its player question and its own library read are still
// out, from the list the Games page already read, and the loader that does show waits a moment before it appears.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, buildScenario, check, mount, page, scenario, settle, tab }) => {
  buildScenario({ selected: 'aaa111aaa111' })
  scenario.storage.page = 'games'
  const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/home/u/games/aaa111aaa111', kind: 'gbstudio',
    state: 'ready', rom: null, webExport: false, thumb: null, chat: null, error: null }
  const reads = []
  const buildRead = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.games'] = params => {
    reads.push(params)
    return params.catalog ? { ok: true, games: [{ ...game, section: 'mine' }] } : buildRead.promise
  }
  const presentations = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.presentations'] = () => presentations.promise
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })

  const view = await mount(page)
  await settle()
  assert.match(view.node.textContent, /Comet Drift/, 'the Games page read its catalog')
  await tab('Build')
  await settle()
  check('Build shows the game from the Games page\'s list before either of its own reads answers', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
    assert.ok(!view.node.querySelector('.cs-watch'), 'no loader')
    assert.ok(reads.some(params => !params.catalog), 'Build still reads its own list')
  })
  await act(async () => {
    buildRead.resolve({ ok: true, games: [game] })
    presentations.resolve({ ok: true, now: 1, presentations: [] })
  })
  await settle()
  check('its own answers change nothing on screen', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
    assert.ok(!view.node.querySelector('.cs-watch'))
  })
  check('the loader is styled, and appears only after a moment', () => {
    const css = view.node.ownerDocument.querySelector('style')?.textContent ?? [...view.node.querySelectorAll('style')].map(node => node.textContent).join('')
    assert.match(css, /\.cs-lem path \{ fill: none; \}/)
    assert.match(css, /\.cs-watch \{[^}]*animation: cs-watch-in [^}]* \.3s backwards;/)
  })
  await view.close()
}, { liveQueries: ['games'] })
