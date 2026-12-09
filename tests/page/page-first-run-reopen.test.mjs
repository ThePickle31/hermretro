// Coming back to a studio this page already confirmed shows it at once; anything else waits for the answer.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, mount, page, check, settle, dom }) => {
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  scenario.storage = { page: 'games' }
  const ready = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', installation: 'here', completed: true, session: 'mine', snapshot: 'snapshot' }
  let answer = () => ready
  let asked = 0
  scenario.byMethod['plugin.hermretro.first_run'] = () => { asked++; return answer() }
  const waiting = () => { const held = Promise.withResolvers(); answer = () => held.promise; return held }
  const nav = studio => studio.node.querySelector('nav[aria-label="Studio pages"]')

  let held = waiting()
  let studio = await mount(page)
  check('a first opening waits quietly: no studio, no Setup screen and no background behind it', () => {
    assert.ok(nav(studio) === null, 'no studio nav')
    assert.match(studio.node.textContent, /Checking HermRetro/)
    assert.ok(studio.node.querySelector('.cs-fr-title') === null, 'no Setup title')
    assert.ok(dom.window.document.querySelector('.cs-bg') === null, 'no background')
  })
  held.resolve(ready)
  await settle()
  check('the confirmed studio opens', () => assert.ok(nav(studio)))
  await studio.close()

  held = waiting()
  const before = asked
  studio = await mount(page)
  check('reopening the confirmed studio shows it before the answer, and still asks', () => {
    assert.ok(nav(studio))
    assert.doesNotMatch(studio.node.textContent, /Checking HermRetro/)
    assert.equal(asked, before + 1)
  })
  held.resolve({ ok: true, state: 'welcome', installation: 'here', manifest: { bytes: 1, disk_bytes: 1 } })
  await settle()
  check('an answer that the studio is gone replaces it with setup', () => {
    assert.ok(nav(studio) === null, 'no studio nav')
    assert.ok(studio.node.querySelector('.cs-fr-title'))
  })
  await studio.close()

  held = waiting()
  studio = await mount(page)
  check('a studio no longer confirmed waits for its answer again', () => {
    assert.ok(nav(studio) === null, 'no studio nav')
    assert.match(studio.node.textContent, /Checking HermRetro/)
  })
  held.resolve(ready)
  await settle()
  await studio.close()

  scenario.connectionId = 'other'
  held = waiting()
  studio = await mount(page)
  check('another connection is never shown the studio confirmed on this one', () => assert.ok(nav(studio) === null, 'no studio nav'))
})
