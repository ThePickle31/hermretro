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
  let status = {ok:true, git:true, gh:true, accounts:['ada']}
  scenario.byMethod['plugin.hermretro.game_share_setup'] = params => {
    calls.push(params.action)
    return status
  }
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params.action)
    if (params.kind === 'publish' && params.action === 'review' && !params.account) {
      return { ok:false, github:{signedIn:false}, blocking:[{code:'GH_SIGNED_OUT'}] }
    }
    if (params.action === 'confirm') {
      assert.equal(params.review,'pinned')
      return {ok:true, job:{ id:params.requestId, state:'succeeded', game:game.id, kind:'publish', result:{url:'https://github.com/ada/comet', repo:'ada/comet',version:'0.0.1'} }}
    }
    return {ok:true,version:'0.0.1',manifest,rom:null,review:'pinned',name:'comet',destination:'/Downloads',
      warnings: params.kind === 'publish' ? [{code:'PUBLIC_HISTORY',message:'Earlier source remains public in Git history.'}] : warnings,
      removed: params.kind === 'publish' ? ['old.txt'] : [],
      github:{signedIn:true,login:'ada'},repo:{name:'ada/comet',state:'missing'},licenses:['MIT'],licence:'MIT',copyright:'Ada'}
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
  const selector=panel().querySelector('select[aria-label=Account]')
  check('a failed default leaves the other signed-in account available',()=>{
    assert.equal(selector.options[1].value,'ada')
  })
  await act(async () => {
    selector.value='ada'
    selector.dispatchEvent(new dom.window.Event('change',{bubbles:true}))
  })
  await settle()
  await typeInto(panel().querySelector('[aria-label=Changelog]'),'First release')
  await click('Review upload',panel())
  await settle()
  check('a ready account skips sign-in and requires confirmation for a new public repository',()=>{
    assert.match(panel().textContent,/Create & publish/)
    assert.match(panel().textContent,/Public repository/)
    assert.match(panel().textContent, /Earlier source remains public in Git history/)
    assert.match(panel().querySelector('details[open]').textContent, /old.txt/)
    assert.match(panel().textContent,/@ada/)
    assert.equal(calls.includes('confirm'),false)
  })
  await click('Create & publish',panel())
  await settle()
  check('the confirmation consumes the review and shows a link',()=>{
    assert.equal(calls.at(-1),'confirm')
    assert.match(panel().textContent,/Open on GitHub/)
  })
})
