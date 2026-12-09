// Build transcript, a turn's trace, result cards, reply pictures, suggestions and @ mentions.
import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { frogPost, frogSprite, lamplight, reportedRobinBuild, robinBuildReport, resumeConversation, toolCall } from './frog-post-fixture.mjs'

await runScenario(async ({ answered, buildScenario, button, check, click, key, mount, page, scenario, settle, typeInto }) => {
  const frog = frogPost()
  const otherGame = lamplight()
  buildScenario({ selected: frog.id })
  const showConversation = storedId => {
    scenario.games = answered({ games: [{ ...frog, session: { storedId } }, otherGame], device: { hardwareEnabled: false, skipped: true } })
  }
  showConversation('st-long')
  const submits = []
  scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
  let flagReads = 0
  scenario.byMethod['config.get'] = () => {
    if (!flagReads++) throw new Error('the gateway is away')
    return { key: 'show_reasoning', value: '1', scope: 'session' }
  }

  const assetRoots = new Set()
  const coverAsked = new Set()
  scenario.byMethod['plugin.hermretro.asset'] = params => {
    assetRoots.add(params.root)
    if (params.path === '/home/u/games/FrogPost/cover.png') coverAsked.add(params.at)
    if (params.path.startsWith(otherGame.projectRoot + '/')) {
      return { ok: false, code: 'OTHER_GAME', error: 'That image belongs to another game.' }
    }
    return frogSprite(params.path)
  }
  // A long turn: its trace lists every step and thought in order, and reply pictures are small cards.
  const report = robinBuildReport()
  scenario.byMethod['session.resume'] = resumeConversation(() => [
    { role: 'user', content: 'make a bird game', timestamp: 2000 },
    { role: 'assistant', content: 'Planning.', timestamp: 2001, tool_calls: [
      toolCall('p1', 'skill_view', { name: 'hermretro:game-development' }), toolCall('p2', 'skill_view', { name: 'hermretro:pixel-art' }), toolCall('p3', 'chromatic_project_inspect'), toolCall('p4', 'chromatic_project_inventory'),
      toolCall('a1', 'chromatic_asset_import', { assetPath: 'assets/sprites/bird.png' }), toolCall('a2', 'chromatic_sprite_edit'), toolCall('a3', 'terminal', { command: 'python draw.py' }),
      toolCall('w1', 'chromatic_scene_update'), toolCall('w2', 'chromatic_actor_update'),
      toolCall('b1', 'chromatic_rom_build'), toolCall('b2', 'chromatic_emulator_step'), toolCall('r1', 'chromatic_build_report', report)] },
    ...['p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3', 'w1', 'w2', 'b1', 'b2', 'r1'].map((id, index) => ({
      role: 'tool', tool_call_id: id, timestamp: 2002 + index,
      ...(id === 'b1' ? { content: JSON.stringify({ structuredContent: { success: true } }) } : {})
    })),
    { role: 'assistant', reasoning: 'The robin flies. Show the sprite and the cover.', content: 'Here they are:\n\nMEDIA:/home/u/games/FrogPost/assets/sprites/bird.png\nMEDIA:/home/u/games/FrogPost/cover.png\nMEDIA:/home/u/games/Lamplight/cover.png\n\nWant it to flap all the time?', timestamp: 2100 },
    { role: 'user', content: 'add music', timestamp: 3000 },
    // As the gateway resumes it: the build went through Hermes's tool_call door, and its result row has no name.
    { role: 'assistant', content: '', timestamp: 3001, tool_calls: [toolCall('m1', 'tool_call', { calls: [{ name: 'chromatic_rom_build', arguments: {} }] })] },
    // The engine's own shape for a build that ran and stopped: success false, the reason in a diagnostic.
    { role: 'tool', tool_call_id: 'm1', content: JSON.stringify({ result: 'Operation failed (diagnostics: 1).', structuredContent: { success: false, diagnostics: [{ severity: 'error', code: 'BANK_FULL', message: 'The song is 2.4 KB too big for the cartridge.' }] } }), timestamp: 3050 },
    { role: 'assistant', content: 'The music did not fit.', timestamp: 3060 }])
  // The session's reasoning flag cannot be read at first: its stored thought stays held, and is asked for again when
  // the conversation is back on screen.
  const early = await mount(page)
  await settle(100)
  await click('11 steps', early.node.querySelector('.cs-b-turn'))
  check('a stored thought is not drawn until Hermes says this session shows its reasoning', () => {
    assert.equal(early.node.querySelectorAll('.cs-b-turn .cs-b-wk-body .cs-b-tr').length, 11); assert.equal(flagReads, 1)
  })
  await early.close()
  const transcript = await mount(page)
  await settle(100)
  check('the trace the reader opened is still open when the conversation comes back', () => {
    assert.equal(transcript.node.querySelector('.cs-b-turn .cs-b-wk-head').getAttribute('aria-expanded'), 'true')
  })
  await click('11 steps', transcript.node.querySelector('.cs-b-turn'))
  check('every turn stays in the conversation, with its reply', () => {
    assert.equal(transcript.node.querySelectorAll('.cs-b-turn').length, 2)
    assert.equal(transcript.node.querySelectorAll('.cs-b-turn .cs-b-her').length, 2)
  })
  await click('Builds', transcript.node.querySelector('.cs-b-head'))
  await settle()
  await click('Show', transcript.node.querySelectorAll('.cs-b-brow')[1])
  await settle()
  check('the report becomes build #1’s result: its title, its number and what was tested, the rest in Details', () => {
    const card = transcript.node.querySelector('.cs-b-bc[data-build="1"]')
    assert.ok(card); assert.match(card.querySelector('.cs-b-bc-title').textContent, /Robin in the sky/)
    assert.match(card.querySelector('.cs-b-bc-meta').textContent, /^Build #1 · /)
    assert.ok(!card.querySelector('.cs-b-bc-sum') && !card.querySelector('.cs-b-bc-changes'))
    assert.deepEqual([...card.querySelectorAll('.cs-b-bc-counts li')].map(node => node.textContent), ['2play-tested', '1not tested', '1note'])
    assert.ok(!/chromatic_build_report|Using build report/.test(transcript.node.textContent), 'the report is not a step')
  })
  check('the reply leads its build result, and its pictures are small cards in one row', () => {
    const turn = transcript.node.querySelectorAll('.cs-b-turn')[0]
    const order = [...turn.querySelector('.cs-b-her').children].map(node => node.className.split(' ')[0])
    assert.ok(order.lastIndexOf('cs-b-agent') < order.indexOf('cs-b-bc'), 'reply before the result')
    const cards = turn.querySelectorAll('.cs-b-rimgs .cs-b-rchip')
    assert.equal(cards.length, 2, 'a build’s new pictures stay in the reply')
    assert.ok(!turn.querySelector('.cs-b-ba'), 'the result shows a picture only beside the one it replaced')
  })
  check('every picture is asked for as Frog Post\u2019s, so the backend can refuse another game\u2019s', () => {
    assert.deepEqual([...assetRoots], [frog.projectRoot])
  })
  check('another game\u2019s picture in the reply stays an inert line the app does not open', () => {
    const turn = transcript.node.querySelectorAll('.cs-b-turn')[0]
    const inert = [...turn.querySelectorAll('[data-markdown][data-inert]')].map(node => node.textContent)
    assert.deepEqual(inert, ['MEDIA:/home/u/games/Lamplight/cover.png'])
  })
  await click('Details', transcript.node.querySelector('.cs-b-bc[data-build="1"]'))
  check('Details gives the summary, what changed, what was play-tested and not, the notes and the difficulty', () => {
    assert.deepEqual([...transcript.node.querySelectorAll('.cs-b-bc-details .cs-b-bc-changes li')].map(node => node.textContent), ['+Robin sprite, 3 views', '~Camera follows the player', '~cover.png'], 'Frog Post’s cover, which the report leaves out, is listed by name; Lamplight’s is not')
    assert.deepEqual([...coverAsked].sort(), [2_000_000, 2_100_000], 'the cover is asked for as the turn began and left it, never at the report’s time')
    const details = transcript.node.querySelector('.cs-b-bc-details').textContent
    assert.match(details, /^A little red robin.*Changed.*Play-tested.*Robin faces where it flies.*Not tested.*Sound.*You might notice.*only flaps while moving.*Difficulty.*nothing can hurt the robin/)
  })
  check('a failed compile is build #2 that didn\u2019t finish, with what went wrong, and the pill says so', () => {
    const card = transcript.node.querySelector('.cs-b-bc[data-build="2"]')
    assert.ok(card); assert.ok(card.classList.contains('bad'))
    assert.match(card.textContent, /^Build #2 didn’t finish.*2\.4 KB too big/)
    assert.ok(button('Ask HermRetro to fix it'))
    assert.match(transcript.node.querySelector('.cs-b-pill').textContent, /Build #2 didn’t finish/)
    assert.match(transcript.node.querySelectorAll('.cs-b-turn')[1].textContent, /1 step(?!s)/, 'the result row is the build step, not another one')
    assert.ok(transcript.node.querySelectorAll('.cs-b-turn')[1].querySelector('.cs-b-wk-head .cs-b-ico.error'), 'its steps line is marked failed')
  })
  check('next-step chips show only under the newest reply', () => {
    assert.equal(transcript.node.querySelectorAll('.cs-b-next-steps').length, 0, 'the last turn reported nothing to suggest')
  })
  check('a finished turn\u2019s trace is folded into its steps line, above the words that close the reply', () => {
    const turn = transcript.node.querySelector('.cs-b-turn')
    assert.equal(turn.querySelector('.cs-b-wk-head').getAttribute('aria-expanded'), 'false')
    assert.equal(turn.querySelectorAll('.cs-b-tr').length, 0)
    const order = [...turn.querySelector('.cs-b-her').children].map(node => node.className.split(' ')[0])
    assert.deepEqual(order.slice(0, 3), ['cs-b-agent', 'cs-b-wk', 'cs-b-agent'], 'the words before the first step, the trace, the closing words')
  })
  await click('11 steps', transcript.node.querySelector('.cs-b-turn'))
  check('opened, it lists every step in the order it ran with its tool and command, then the stored thought', () => {
    const rows = [...transcript.node.querySelectorAll('.cs-b-turn .cs-b-wk-body .cs-b-tr')]
    assert.deepEqual(rows.slice(0, 11).map(row => row.querySelector('.cs-b-tool-id').textContent), ['skill_view', 'skill_view', 'project_inspect', 'project_inventory', 'asset_import', 'sprite_edit', 'terminal', 'scene_update', 'actor_update', 'rom_build', 'emulator_step'])
    assert.match(rows[6].textContent, /^0:01Ran a commandterminalpython draw\.py/)
    assert.equal(rows.length, 12)
    assert.ok(rows[11].querySelector('.cs-b-thought')); assert.match(rows[11].textContent, /^1:40The robin flies\. Show the sprite and the cover\.$/)
    assert.equal(scenario.paramsByMethod['session.resume'].display_projection, true, 'the stored rows as Hermes shows them')
    assert.equal(scenario.paramsByMethod['config.get'].key, 'show_reasoning'); assert.ok(scenario.paramsByMethod['config.get'].session_id, 'this session’s own flag')
    assert.equal(flagReads, 2); assert.equal(scenario.calls.filter(([, method]) => method === 'session.resume').length, 1, 'asked again on the same attachment')
  })
  await click('11 steps', transcript.node.querySelector('.cs-b-turn'))
  await click('Builds', transcript.node.querySelector('.cs-b-head'))
  await settle(30)
  await key('keydown', 'Escape')
  await transcript.close()
  // On a conversation whose newest turn reported suggestions, try those chips and the @ picker.
  showConversation('st-long2')
  scenario.byMethod['session.resume'] = resumeConversation(() => reportedRobinBuild('Want it to flap all the time?', report))
  const gamePictures = []
  scenario.byMethod['plugin.hermretro.assets'] = params => {
    gamePictures.push(params.game)
    return { ok: true, assets: [
      { path: '/home/u/games/FrogPost/cover.png', name: 'Cover', file: 'cover.png', kind: 'cover', modifiedAt: 5 },
      { path: '/home/u/games/FrogPost/assets/sprites/bird.png', name: 'Robin', file: 'bird.png', kind: 'sprite', modifiedAt: 5 },
      { path: '/home/u/games/FrogPost/assets/backgrounds/sky.png', name: 'Open Sky', file: 'sky.png', kind: 'background', modifiedAt: 5 }] }
  }
  const composer = await mount(page)
  await settle(100)
  check('the newest reply ends with its suggestions as chips', () => {
    assert.deepEqual([...composer.node.querySelectorAll('.cs-b-next-steps button')].map(node => node.textContent), ['Flap while idle', 'Fly faster'])
  })
  await click('Fly faster', composer.node.querySelector('.cs-b-next-steps'))
  await settle()
  check('a suggestion fills the message box and is not sent', () => {
    assert.equal(composer.node.querySelector('textarea[aria-label="Message Hermes"]').value, 'Fly faster')
  })
  const messageBox = composer.node.querySelector('textarea[aria-label="Message Hermes"]')
  await typeInto(messageBox, 'make @')
  await settle(50)
  check('typing @ lists the game\u2019s pictures', () => {
    assert.deepEqual(gamePictures.slice(-1), ['fff666fff666'])
    assert.deepEqual([...composer.node.querySelectorAll('.cs-b-mention-row b')].map(node => node.textContent), ['Cover', 'Robin', 'Open Sky'])
  })
  await typeInto(messageBox, 'make @rob')
  await settle(20)
  check('what follows @ filters the list', () => {
    assert.deepEqual([...composer.node.querySelectorAll('.cs-b-mention-row b')].map(node => node.textContent), ['Robin'])
  })
  await key('keydown', 'Enter', messageBox)
  await settle()
  check('Enter picks it: the @word leaves the text and the picture is attached as a mention', () => {
    assert.ok(!composer.node.querySelector('.cs-b-mention'))
    assert.equal(messageBox.value, 'make ')
    assert.match(composer.node.querySelector('.cs-b-comp .cs-b-chip.mention').textContent, /@Robin/)
  })
  await typeInto(messageBox, 'make it chubbier')
  await click('Send', composer.node.querySelector('.cs-b-comp'))
  await settle()
  check('the message names the file for the agent and shows the mention in the bubble', () => {
    assert.match(submits.at(-1).text, /^About \/home\/u\/games\/FrogPost\/assets\/sprites\/bird\.png:\nmake it chubbier$/)
    assert.match([...composer.node.querySelectorAll('.cs-b-user')].at(-1).textContent, /@Robin/)
  })
  await composer.close()
})
