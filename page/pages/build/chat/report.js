import { REPORT_TOOL } from '#app/tools.js'

const REPORT_KINDS = new Set(['added', 'changed', 'removed'])
const CHECK_RESULTS = new Set(['passed', 'failed', 'not run', 'blocked', 'needs review'])
// backend/library/plan_checks.py: MAX_CHECKS and MAX_CHECK_ID; backend/library/pipeline.py: MAX_OVERRIDE.
const MAX_CHECKS = 100
const MAX_CHECK_ID = 9
const MAX_OVERRIDE = 160

const line = (text, max) => (typeof text === 'string' && text.trim() ? text.trim().slice(0, max) : null)
const lines = (list, count, max) => (Array.isArray(list) ? list.map(item => line(item, max)).filter(Boolean).slice(0, count) : [])

export function normalizeUnfinished(reason, notVerified, notCurrent = null) {
  const why = line(reason, MAX_OVERRIDE)

  return why ? { reason: why, notVerified: lines(notVerified, 8, 300), notCurrent: line(notCurrent, 300) } : null
}

export function mergeUnfinished(...marks) {
  const given = marks.filter(Boolean)

  return given.length
    ? { reason: given[0].reason, notVerified: [...new Set(given.flatMap(mark => mark.notVerified))], notCurrent: given.find(mark => mark.notCurrent)?.notCurrent ?? null }
    : null
}

export function normalizeReport(value) {
  if (!value || typeof value !== 'object') {
    return null
  }

  const title = line(value.title, 60)
  const summary = line(value.summary, 400)

  if (!title && !summary) {
    return null
  }

  const checks = (Array.isArray(value.checks) ? value.checks : [])
    .map(check => ({ id: line(check?.id, MAX_CHECK_ID), text: line(check?.text, 100), result: CHECK_RESULTS.has(check?.result) ? check.result : 'not run' }))
    .filter(check => check.id && check.text)
    .slice(0, MAX_CHECKS)

  return {
    title,
    summary,
    changes: (Array.isArray(value.changes) ? value.changes : [])
      .map(change => ({
        kind: REPORT_KINDS.has(change?.kind) ? change.kind : 'changed',
        text: line(change?.text, 140),
        asset: line(change?.asset, 4096)
      }))
      .filter(change => change.text)
      .slice(0, 8),
    questions: (Array.isArray(value.questions) ? value.questions : []).slice(0, 6).map(item => ({
      check: line(item?.check, 80),
      question: line(item?.question, 140),
      works: line(item?.works, 32),
      issues: lines(item?.issues, 2, 32)
    })).filter(item => item.check && item.question && item.works && item.issues.length),
    tested: lines(value.tested, 6, 100),
    untested: lines(value.untested, 6, 100),
    checks,
    difficulty: line(value.difficulty, 240),
    notes: lines(value.notes, 3, 200),
    suggestions: lines(value.suggestions, 4, 60),
    unfinished: normalizeUnfinished(value.unfinished, value.notVerified)
  }
}

export const checkLine = check => `${check.id} \u00B7 ${check.text}`

export function reportLines(report) {
  const checks = report?.checks ?? []
  const settled = new Set(['passed', 'failed'])

  return {
    tested: [...(report?.tested ?? []), ...checks.filter(check => check.result === 'passed').map(checkLine)],
    failed: checks.filter(check => check.result === 'failed').map(checkLine),
    untested: [
      ...(report?.untested ?? []),
      ...checks.filter(check => !settled.has(check.result)).map(check => `${checkLine(check)}${check.result === 'not run' ? '' : ` (${check.result})`}`)
    ]
  }
}

export const reportOf = (name, args) => (String(name ?? '') === REPORT_TOOL ? normalizeReport(args) : null)
