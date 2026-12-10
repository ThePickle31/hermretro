import assert from 'node:assert/strict'

import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
const session = fields => ({ all: STAGES, approved: [], shown: null, review: 0, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
const history = () => [
  { role: 'user', content: 'a frog delivers the post', timestamp: 1000 },
  { role: 'assistant', reasoning: 'A pond needs lily pads.', content: 'Three looks for the pond.', timestamp: 1010 }
]

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) => {
  buildScenario({ selected: 'fff666fff666' })
  const game = fields => answered({ games: [frogPost({ session: { storedId: 'st-frog' }, ...fields })], device: { hardwareEnabled: false, skipped: true } })
  const calls = []
  const sent = []
  let plan = session({ questions: ['How does the frog move?', 'How many levels?'] })
  scenario.games = game({ stages: { all: STAGES, approved: [], shown: null, questions: plan.questions, building: false } })
  scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: history() })
  scenario.byMethod['config.get'] = () => ({ key: 'show_reasoning', value: '1', scope: 'session' })
  scenario.byMethod['prompt.submit'] = params => { sent.push(params.text); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = params => {
    calls.push(params)
    return params.action === 'plan' ? { ok: true, plan } : { ok: true }
  }

  const view = await mount(page)
  await settle(50)
  const find = selector => view.node.querySelector(selector)
  const reply = async next => {
    plan = next
    scenario.games = game({ stages: next })
    await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'Done.' } }))
    await settle(50)
  }

  check('a planning game shows its steps, with the questions step current', () => {
    assert.deepEqual(calls.find(call => call.action === 'plan'), { action: 'plan', game: 'fff666fff666' })
    const steps = [...find('.cs-b-pm-track').children]
    assert.deepEqual(steps.map(step => step.textContent), ['Questions', 'Brief', 'Style', 'Art', 'Title', 'Cover', 'First level', 'Levels', 'Build'])
    assert.equal(find('.cs-b-pm-track [aria-current="step"]').textContent, 'Questions')
  })
  check('the questions replace the message box, one at a time', () => {
    assert.match(find('.cs-b-pm-form').textContent, /Question 1 of 2How does the frog move\?/)
    assert.doesNotMatch(find('.cs-b-pm-form').textContent, /How many levels/)
    assert.ok(!view.node.querySelector('.cs-b-comp textarea:not(#cs-b-pm-answer)'))
  })
  check('the agent’s thinking stays out of the way until Show work', () => {
    assert.doesNotMatch(view.node.textContent, /Thought/)
  })
  await click('Show work', view.node)
  check('Show work brings the usual chat back', () => assert.match(view.node.textContent, /Thought/))
  await click('Hide work', view.node)

  await typeInto(find('#cs-b-pm-answer'), 'It hops between lily pads')
  await click('Next', view.node)
  check('the next question follows the answer', () => assert.match(find('.cs-b-pm-form').textContent, /Question 2 of 2How many levels\?/))
  await click('Decide for me', view.node)
  await settle()
  check('the answers go back as one message, undecided ones left to the agent', () => {
    assert.equal(sent.at(-1), 'How does the frog move?\nIt hops between lily pads\n\nHow many levels?\nYou decide.')
  })

  const options = ['Dusk', 'Noon', 'Night'].map(name => ({ name, image: PIXEL, note: '' }))
  check('while the agent works there is nothing to review, and its work is one folded line', () => {
    assert.ok(!find('.cs-b-pm-form')); assert.ok(!find('.cs-b-pm-review'))
    assert.equal(find('.cs-b-wk.live').dataset.open, 'false')
  })
  await act(async () => emit({ type: 'tool.start', session_id: 'rt-frog', payload: { tool_id: 't1', name: 'chromatic_project_inspect', args: {} } }))
  check('a step under way stays folded', () => assert.ok(!find('.cs-b-wk.live .cs-b-tr')))
  await act(async () => { find('.cs-b-wk.live .cs-b-wk-head').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await settle()
  check('the line opens to what the agent is doing', () => {
    assert.equal(find('.cs-b-wk.live').dataset.open, 'true')
    assert.equal(view.node.querySelectorAll('.cs-b-wk.live .cs-b-tr').length, 1)
  })
  await reply(session({ approved: ['brief'], shown: 'style', review: 4, cards: { style: { options } }, sheet: [{ section: 'Game', text: 'A frog delivers the post', by: 'user' }] }))
  const approve = () => [...view.node.querySelectorAll('.cs-b-pm-review button')].find(button => button.textContent === 'Approve')
  check('the finished turn’s work is hidden again', () => assert.ok(!find('.cs-b-wk')))
  check('a style review shows its versions and waits for a pick', () => {
    assert.equal(find('.cs-b-pm-track [aria-current="step"]').textContent, 'Style')
    assert.deepEqual([...view.node.querySelectorAll('.cs-b-pm-shot b')].map(name => name.textContent), ['ADusk', 'BNoon', 'CNight'])
    assert.equal(approve().disabled, true)
    assert.match(find('.cs-b-pm-sheet').textContent, /A frog delivers the post/)
  })
  await act(async () => { view.node.querySelectorAll('.cs-b-pm-shot')[1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await click('Approve', view.node)
  await settle()
  check('Approve records the pick and tells the agent', () => {
    assert.deepEqual(calls.find(call => call.action === 'approve'), { action: 'approve', game: 'fff666fff666', pick: 1, rest: false, review: 4, stage: 'style' })
    assert.equal(sent.at(-1), 'Approved: style (Noon).')
  })
  await reply(plan)
  await act(async () => { view.node.querySelectorAll('.cs-b-pm-shot')[2].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  await click('Skip the rest', view.node)
  check('Skip the rest asks first, naming what is skipped', () => {
    assert.match(find('[role="dialog"]').textContent, /Approve the style and skip the rest\?ArtTitleCoverFirst levelLevels/)
  })
  await click('Skip the rest', find('[role="dialog"]'))
  await settle()
  check('then approves every review left', () => {
    assert.equal(calls.filter(call => call.action === 'approve').at(-1).rest, true)
    assert.equal(sent.at(-1), 'Approved: style (Night). Skip the rest of the reviews and build the game.')
  })

  await reply(session({ approved: STAGES, building: true, tasks: [{ name: 'Pond level', state: 'done' }, { name: 'Post office', state: 'now' }, { name: 'Ending', state: 'next' }] }))
  check('the build shows its list as it goes', () => {
    assert.equal(view.node.querySelector('.cs-b-pm-track [aria-current="step"]').textContent, 'Build')
    assert.match(view.node.textContent, /Pond level.*Post office.*Ending/)
    assert.ok(!view.node.querySelector('.cs-b-pm-review'))
  })

  const before = calls.length
  scenario.games = game({ stages: null })
  await view.close()
  const plain = await mount(page)
  await settle(50)
  check('a game that is not being planned keeps the usual chat', () => {
    assert.ok(!plain.node.querySelector('.cs-b-pm-head'))
    assert.ok(!plain.node.querySelector('.cs-b-plan'))
    assert.match(plain.node.textContent, /Thought/)
    assert.equal(calls.slice(before).some(call => call.action === 'plan'), false)
  })
  await plain.close()
})
