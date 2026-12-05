// The build card's reading of a `chromatic_build_report` (page/pages/build/chat/report.js).
import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { mergeUnfinished, normalizeReport, normalizeUnfinished, reportLines } = await import('#pages/build/chat/report.js')

test('test-plan checks stay structured; the card lists passed, failed and untested ones apart', () => {
  const report = normalizeReport({
    title: 'Seeds and gates',
    summary: 'The gate opens with three seeds.',
    tested: ['Hop around'],
    untested: ['Sound'],
    checks: [
      { id: 'T1', text: 'Title shows', result: 'passed' },
      { id: 'T2', text: 'Gate stays shut', result: 'failed' },
      { id: 'T3', text: 'One run to the ending', result: 'not run' },
      { id: 'AUD1', text: 'Seed chime', result: 'needs review' },
      { id: 'GATE-12B', text: 'Gate key', result: 'blocked' },
      { id: 'T4', text: 'Odd result', result: 'maybe' },
      { id: '', text: 'No id', result: 'passed' },
      'T5'
    ],
    difficulty: '  Finished in one run; the last room took 3 tries. '
  })

  assert.deepEqual([report.tested, report.untested], [['Hop around'], ['Sound']])
  assert.deepEqual(report.checks.map(check => [check.id, check.result]), [['T1', 'passed'], ['T2', 'failed'], ['T3', 'not run'], ['AUD1', 'needs review'], ['GATE-12B', 'blocked'], ['T4', 'not run']])
  assert.deepEqual(reportLines(report), {
    tested: ['Hop around', 'T1 · Title shows'],
    failed: ['T2 · Gate stays shut'],
    untested: ['Sound', 'T3 · One run to the ending', 'AUD1 · Seed chime (needs review)', 'GATE-12B · Gate key (blocked)', 'T4 · Odd result']
  })
  assert.equal(report.difficulty, 'Finished in one run; the last room took 3 tries.')
})

test('a report holds as many checks as the backend allows', () => {
  const checks = Array.from({ length: 120 }, (_, index) => ({ id: `T${index + 1}`, text: 'Step', result: 'passed' }))

  assert.equal(normalizeReport({ title: 'Long', summary: 'Many checks.', checks }).checks.length, 100)
})

test('a report without checks or difficulty keeps its own lines', () => {
  const report = normalizeReport({ title: 'Robin', summary: 'It flies.', tested: ['Flap'] })

  assert.deepEqual([report.tested, report.untested, report.checks, report.difficulty], [['Flap'], [], [], null])
  assert.deepEqual(reportLines(report), { tested: ['Flap'], failed: [], untested: [] })
})

test('an unfinished report keeps its reason and what was not verified, and a presentation adds its own', () => {
  const report = normalizeReport({
    title: 'Lantern', summary: 'A lamp.', unfinished: '  The user asked to see it. ', notVerified: ['T1 has no result on this ROM.', '', 7]
  })
  const shown = normalizeUnfinished('The user asked to see it.', ['T1 has no result on this ROM.', 'F1 failed on this ROM.'], 'Game files changed after the playable copy was made.')

  assert.deepEqual(report.unfinished, { reason: 'The user asked to see it.', notVerified: ['T1 has no result on this ROM.'], notCurrent: null })
  assert.equal(normalizeReport({ title: 'Robin', summary: 'It flies.' }).unfinished, null)
  assert.equal(normalizeUnfinished('  ', ['x']), null, 'no reason: not unfinished')
  assert.deepEqual(mergeUnfinished(report.unfinished, shown), {
    reason: 'The user asked to see it.',
    notVerified: ['T1 has no result on this ROM.', 'F1 failed on this ROM.'],
    notCurrent: 'Game files changed after the playable copy was made.'
  })
  assert.equal(mergeUnfinished(null, null), null)
})

const { buildCardArt } = await import('#pages/build/transcript/build-card.js')

test('a result lists the pictures its report leaves out as the turn left them, and a turn without a report as they are now', () => {
  const root = '/g'
  const turn = { assets: [{ path: '/g/assets/sprites/bot.png', kind: 'Sprite' }, { path: '/g/assets/backgrounds/sky.png', kind: 'Background' }], replies: [], end: { at: 9000 } }
  const versions = parts => buildCardArt(parts, root).changes.map(change => [change.text, change.image.version])

  assert.deepEqual(versions({ ...turn, report: { changes: [{ kind: 'changed', text: 'A brighter bot', asset: 'assets/sprites/bot.png' }] }, reportAt: 5000 }), [
    ['A brighter bot', 'reply:5000'],
    ['sky.png', 'reply:9000']
  ])
  assert.deepEqual(versions({ ...turn, report: { title: 'A brighter bot' }, reportAt: 5000 }), [['bot.png', 'reply:9000'], ['sky.png', 'reply:9000']], 'a report without a list of changes')
  assert.deepEqual(versions({ ...turn, report: null }), [['bot.png', 'card'], ['sky.png', 'card']])
})
