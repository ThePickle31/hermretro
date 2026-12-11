// Play on another game changes the game the Emulator page plays only once the frame running the last one kept its
// battery save; a failed save leaves that game playing, and every control still names it.
import assert from 'node:assert/strict'

import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, answered, check, click, dom, frameAnswersWait, scenario, settle, tab } = helpers
  const { games, studio } = await gamesStudio(helpers)
  const byId = id => games.find(game => game.id === id)
  scenario.gameBuildStatus = key => answered({ ok: true, game: byId(key[3]), device: { hardwareEnabled: true } })
  scenario.player = ([, , id]) => byId(id) ? answered({ url: `http://127.0.0.1:4567/tok/${id}/index.html`, romSha256: byId(id).rom.sha256, title: byId(id).title }) : { isPending: true }
  await studio.rerender()
  const cardOf = title => [...studio.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === title)
  const frame = () => studio.node.querySelector('.cs-rp-stage iframe')
  const playing = () => frame()?.getAttribute('title')
  const sent = []
  const says = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })) })
  const flushed = async kept => {
    await says({ cs: 'flushed', id: sent.findLast(command => command.type === 'flush').id, kept })
    await settle()
  }
  frameAnswersWait()

  await tab('Games')
  await click('Play', cardOf('Comet Drift'))
  await settle()
  const comet = frame()
  comet.contentWindow.postMessage = command => sent.push(command)
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await says({ cs: 'listening', saves: true })
  delete globalThis.getComputedStyle

  await tab('Games')
  await click('Play', cardOf('Old Orbit'))
  await settle()
  check('Play on another game keeps the running game, its controls and its selection until its save is kept', () => {
    assert.ok(frame() === comet); assert.equal(sent.filter(command => command.type === 'flush').length, 1)
    assert.match(playing(), /^Comet Drift /); assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
  })
  await flushed(false)
  check('a failed save leaves that game playing under its own name', () => {
    assert.ok(frame() === comet); assert.ok(sent.some(command => command.type === 'resume'))
    assert.match(playing(), /^Comet Drift /); assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
  })

  await tab('Games')
  await click('Play', cardOf('Old Orbit'))
  await settle()
  await flushed(true)
  await flushed(true)
  check('a kept save lets the other game play', () => {
    assert.ok(frame() && frame() !== comet); assert.match(playing(), /^Old Orbit /); assert.equal(scenario.storage.emulatorGame, 'ccc333ccc333')
  })
})
