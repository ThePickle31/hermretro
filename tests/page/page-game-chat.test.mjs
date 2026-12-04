// A game's chat is its Build conversation, on the Build page: never a Hermes chat, neither the one that last worked
// on it nor a new one (starting state: games-fixture.mjs).
import assert from 'node:assert/strict'

import { resumeConversation } from './frog-post-fixture.mjs'
import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { act, dom, scenario, click, tab, currentTab, settle, check, answered } = helpers
  const { games, studio } = await gamesStudio(helpers)
  const library = list => { scenario.games = answered({ games: list, device: { hardwareEnabled: true, skipped: false } }) }
  const session = { storedId: 'st-comet-build', createdAt: 1, thisProfile: true, profileName: null, exists: true }
  // Comet Drift has a Build conversation and a different chat that last touched it; Ace Arena has neither.
  const robo = { ...session, storedId: 'st-robo-build' }
  library([{ ...games[0], session }, { ...games[1], session: robo }, games[2], games[3]])
  await studio.rerender()
  await tab('Games')

  const doc = dom.window.document
  const card = title => [...doc.querySelectorAll('.cs-gcard')].find(node => node.textContent.includes(title))
  const menu = async title => {
    await act(async () => { card(title).querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    return card(title).querySelector('.cs-gmenu')
  }
  const onBuild = title => {
    assert.equal(currentTab(), 'Build')
    assert.equal(doc.querySelector('.cs-b-sw h2')?.textContent, title)
    assert.ok(!scenario.calls.some(call => call.some(part => typeof part === 'string' && /send|submit|openSession|newChat|insert/i.test(part))), 'no Hermes chat is opened or written to, and nothing is sent')
  }
  const composer = () => doc.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''

  scenario.calls.length = 0
  await click('Open its chat', await menu('Comet Drift'))
  await settle()
  check("Open its chat opens the game's Build conversation on Build, not the chat that last touched it", () => {
    onBuild('Comet Drift')
    assert.equal(scenario.storage.buildSelected, games[0].id)
  })

  await tab('Games')
  scenario.calls.length = 0
  // Its conversation resumes, so the message box is live and a send would reach Hermes.
  scenario.byMethod['session.resume'] = resumeConversation()
  await click('Fix in chat', card('Robo Run'))
  await settle()
  check("a game's prompt goes into its Build conversation's message box, not sent", () => {
    onBuild('Robo Run')
    assert.equal(doc.querySelector('textarea[aria-label="Message Hermes"]').disabled, false, 'the message box is live')
    assert.match(composer(), /212 tiles/)
  })

  await tab('Games')
  scenario.calls.length = 0
  const aceMenu = await menu('Ace Arena')
  check('Open its chat is offered for a game with no chat yet', () => {
    const item = [...aceMenu.querySelectorAll('button')].find(node => /Open its chat/.test(node.textContent))
    assert.equal(item.disabled, false)
  })
  await click('Open its chat', aceMenu)
  await settle()
  check('a game with no Build conversation opens a blank one on Build, bound by its first message', () => {
    onBuild('Ace Arena')
    assert.equal(composer(), '')
  })

  await tab('Games')
  scenario.calls.length = 0
  await click('Build in chat', card('Ace Arena'))
  await settle()
  check('a prompt for a game with no Build conversation waits in the blank one, never a new Hermes chat', () => {
    onBuild('Ace Arena')
    assert.match(composer(), /Ace Arena/)
  })
  await studio.close()
})
