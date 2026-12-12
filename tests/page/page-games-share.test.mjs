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
    return {ok:true,version:'0.0.1',manifest:[{path:'game.json',size:100}],rom:null,review:'pinned',name:'comet',destination:'/Downloads',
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
    assert.equal(panel().querySelector('[aria-label=Contents] [aria-pressed=true]').textContent,'Source')
    assert.match(panel().textContent,/Not included/)
    assert.match(panel().textContent,/Export folder/)
    assert.doesNotMatch(panel().textContent,/Manual|Automatic/)
  })
  await click('ZIP',panel())
  await settle()
  check('ZIP is explicit',()=>assert.match(panel().textContent,/Export ZIP/))
  status = {...status,gh:false}
  await click('GitHub',panel())
  await settle()
  check('only missing tools are offered and nothing installs automatically',()=>{
    assert.match(panel().textContent,/Install GitHub CLI for HermRetro/)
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
    assert.match(panel().textContent,/Public/)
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
