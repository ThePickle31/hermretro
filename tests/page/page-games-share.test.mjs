import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { libraryGames } from './games-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const game = libraryGames(Math.round(Date.now()/1000))[0]
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const calls = []
  const manifest = Array.from({ length: 99 }, (_, i) => ({ path: 'src/level' + i + '.c', size: 100 }))
  const warnings = Array.from({ length: 8 }, (_, i) => ({ code: 'NOT_TEXT', message: 'Binary asset ' + i }))
  let published = null
  let status = {ok:true, git:true, gh:true, accounts:['ada']}
  scenario.byMethod['plugin.hermretro.game_share_setup'] = params => {
    calls.push(params.action)
    return status
  }
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params.action)
    if (params.action === 'confirm') {
      assert.equal(params.review,'pinned')
      published = {version:'0.0.1', source:true, commit:'0123456789abcdef'}
      return {ok:true, job:{ id:params.requestId, state:'succeeded', game:game.id, kind:'publish', result:{url:'https://github.com/ada/comet', repo:'ada/comet',version:'0.0.1'} }}
    }
    const upload = params.kind === 'publish'
    const signedOut = upload && !params.account
    const blocking = signedOut ? [{code:'GH_SIGNED_OUT', message:'Choose a signed-in GitHub account.'}] : []
    if (signedOut && !published) blocking.push({code:'BAD_CARD', message:'Check the game title.'})
    const gameOnly = params.mode === 'game'
    const removingSource = upload && published?.source && gameOnly
    const rom = gameOnly ? 'build/game.gbc' : null
    return {
      ok:!blocking.length, blocking, version:published ? '0.0.2' : '0.0.1', published, rom,
      manifest:gameOnly ? [{path:rom, size:32768}] : manifest,
      review:!signedOut && (!upload || params.changes) ? 'pinned' : null, name:'comet', destination:'/Downloads',
      warnings:removingSource ? [{code:'PUBLIC_HISTORY',message:'Earlier source remains public in Git history.'}] : warnings,
      removed:removingSource ? manifest.map(file => file.path) : [],
      github:signedOut ? {signedIn:false} : {signedIn:true,login:'ada'}, repo:{name:'ada/comet',state:published ? 'occupied' : 'missing'},
      licenses:['MIT'], licence:'MIT', copyright:'Ada'
    }
  }
  await mount(page)
  await settle()
  const doc = dom.window.document
  const panel = () => doc.querySelector('.cs-share')
  await click('Share',doc.querySelector('.cs-gcard'))
  await settle()
  check('Share opens offline in Source mode and makes no GitHub call',()=>{
    assert.deepEqual(calls,['review'])
    assert.equal(panel().querySelector('h2').textContent, 'Share game')
    assert.match(panel().textContent, /No GitHub access/)
    assert.match(panel().textContent, /99 files/)
    assert.match(panel().textContent, /8 warnings/)
    assert.doesNotMatch(panel().textContent, /Binary asset|level98/)
    assert.equal(panel().querySelector('[aria-label=Contents] [aria-pressed=true]').textContent,'Source')
    assert.match(panel().textContent,/Not included/)
    assert.match(panel().textContent,/Export folder/)
    assert.doesNotMatch(panel().textContent,/Manual|Automatic/)
  })
  await click('Review files (99)', panel())
  check('the file list opens without expanding the warnings', () => {
    assert.match(panel().textContent, /src\/level98\.c/)
    assert.doesNotMatch(panel().textContent, /Binary asset/)
  })
  await click('8 warnings', panel())
  check('warnings replace the file list without starting an export', () => {
    assert.match(panel().textContent, /Binary asset 7/)
    assert.doesNotMatch(panel().textContent, /level98/)
    assert.deepEqual(calls, ['review'])
  })
  await click('ZIP',panel())
  await settle()
  check('ZIP is explicit',()=>assert.match(panel().textContent,/Export ZIP/))
  status = {...status,gh:false}
  await click('GitHub',panel())
  await settle()
  check('only missing tools are offered and nothing installs automatically',()=>{
    assert.match(panel().textContent,/Install GitHub CLI for HermRetro/)
    assert.doesNotMatch(panel().textContent, /No GitHub access|Binary asset|8 warnings/)
    assert.doesNotMatch(panel().textContent,/Install Git with/)
    assert.equal(calls.at(-1),'status')
  })
  status = {...status,gh:true}
  await click('Check again',panel())
  await settle()
  await click('Review files (99)', panel())
  check('a signed-out user can inspect files before selecting an account', () => {
    assert.match(panel().textContent, /src\/level98\.c/)
    assert.match(panel().textContent, /Sign in with GitHub CLI/)
    assert.equal(calls.at(-1), 'review')
  })
  check('sign-in keeps game errors visible and leaves the account prompt to setup', () => {
    assert.deepEqual([...panel().querySelectorAll('[role=alert]')].map(node => node.textContent), ['Check the game title.'])
    assert.doesNotMatch(panel().textContent, /Choose a signed-in GitHub account|Review upload/)
  })
  await click('8 warnings', panel())
  check('ordinary warnings can be read before sign-in', () => {
    assert.match(panel().textContent, /Binary asset 7/)
    assert.match(panel().textContent, /Check the game title/)
    assert.equal(calls.at(-1), 'review')
  })
  status = {...status, gh:false}
  await click('Check again', panel())
  await settle()
  check('a missing tool clears the previous review when a fresh one cannot run', () => {
    assert.match(panel().textContent, /Install GitHub CLI for HermRetro/)
    assert.doesNotMatch(panel().textContent, /Check the game title|8 warnings|Review files/)
    assert.equal(calls.at(-1), 'status')
  })
  status = {...status, gh:true}
  await click('Check again', panel())
  await settle()
  async function chooseAccount() {
    const selector = panel().querySelector('select[aria-label=Account]')
    await act(async () => {
      selector.value = 'ada'
      selector.dispatchEvent(new dom.window.Event('change', {bubbles:true}))
    })
    await settle()
  }
  check('a failed default leaves the other signed-in account available',()=>{
    assert.equal(panel().querySelector('select[aria-label=Account]').options[1].value,'ada')
  })
  await chooseAccount()
  check('a fresh review clears resolved game errors', () => {
    assert.doesNotMatch(panel().textContent, /Check the game title/)
  })
  await typeInto(panel().querySelector('[aria-label=Changelog]'),'First release')
  await click('Review upload',panel())
  await settle()
  check('a ready account skips sign-in and requires confirmation for a new public repository',()=>{
    assert.match(panel().textContent,/Create & publish/)
    assert.match(panel().textContent,/Public repository/)
    assert.doesNotMatch(panel().textContent, /Earlier source|Removed from this version/)
    assert.match(panel().textContent,/@ada/)
    assert.equal(calls.includes('confirm'),false)
  })
  await click('Create & publish',panel())
  await settle()
  check('the confirmation consumes the review and shows a link',()=>{
    assert.equal(calls.at(-1),'confirm')
    assert.match(panel().textContent,/Open on GitHub/)
  })
  await click('Done', panel())
  await click('Share', doc.querySelector('.cs-gcard'))
  await settle()
  await click('GitHub', panel())
  await settle()
  await click('Game only', panel())
  await settle()
  check('before sign-in the public history notice precedes the expanded list of removed files', () => {
    const text = panel().textContent
    assert.match(text, /Sign in with GitHub CLI/)
    assert.match(text, /Earlier source remains public in Git history\..*Removed from this version/)
    assert.match(panel().querySelector('details[open]').textContent, /src\/level98\.c/)
    assert.doesNotMatch(text, /Publish update|Review upload/)
  })
  await chooseAccount()
  await typeInto(panel().querySelector('[aria-label=Changelog]'), 'Share the ROM')
  await click('Review upload', panel())
  await settle()
  check('a Game only update shows removed source and public history before publishing', () => {
    assert.match(panel().textContent, /Publish update/)
    assert.match(panel().textContent, /Earlier source remains public in Git history/)
    assert.match(panel().querySelector('details[open]').textContent, /src\/level98\.c/)
    assert.equal(calls.filter(action => action === 'confirm').length, 1)
  })
})
