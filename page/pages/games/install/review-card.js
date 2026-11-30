// What a game link holds, before anything is installed: its cover, title, author, version, the size of what each
// action installs and licence, what stops each install mode, and Install game / Install game + source (or, for a game
// already installed from the same source, Update or Installed), with Contains code beside any action that takes the
// source. The same game from another source asks Overwrite, Rename or Skip first (conflict-dialog.js). Installing is a
// job (use-jobs.js): the button says so while it runs, the card closes when it succeeds, and a link that moved since it
// was read disables both until it is read again.
import { Button, host, jsx, jsxs, useEffect, useState } from '#sdk'
import { formatBytes } from '#app/format.js'
import { RPC_GAME_INSTALL } from '#app/rpc.js'
import { ConflictDialog } from './conflict-dialog.js'
import { jobFor, jobLabel, running, startJob } from './use-jobs.js'

const MODES = [
  ['game', 'Install game'],
  ['game+source', 'Install game + source']
]

/** The first thing that stops a mode, for its button's title; null when it installs. */
function blocker(report) {
  if (!report) {
    return 'This game has no source to install.'
  }

  return report.ok ? null : (report.problems?.[0]?.message ?? 'This game cannot be installed this way.')
}

const bytes = size => formatBytes(size, size < 1e6 ? { unit: 'KB' } : {})

/** The size of what the card's actions install: the holder's mode for Update or Installed; else the game alone, and
 *  the game with its source when that is offered too. */
function sizes(answer, same) {
  const size = mode => answer.modes?.[mode]?.size
  const withSource = answer.modes?.['game+source']?.ok ? size('game+source') : null

  if (same) {
    return size(same.mode) ? bytes(size(same.mode)) : null
  }

  return [size('game') ? bytes(size('game')) : null, withSource ? `${bytes(withSource)} with source` : null].filter(Boolean).join(', ') || null
}

/** Every finding the read made, once each. */
function findings(answer) {
  const seen = new Set()
  const all = [...(answer.problems ?? []), ...Object.values(answer.modes ?? {}).flatMap(report => report?.problems ?? []), ...(answer.warnings ?? [])]

  return all.filter(finding => {
    const key = finding.message ?? finding.code

    return seen.has(key) ? false : seen.add(key)
  })
}

export function ReviewCard({ ctx, answer, jobs, games, onClose }) {
  // { requestId, mode }: the install this card started. Only its outcome closes the card or stops its actions; any
  // install of this game running now (another window's, or one started before this card was read) shows as progress
  // and blocks a second one.
  const [asked, setAsked] = useState(null)
  // The mode whose install asks about the game the user already has from another source (conflict-dialog.js).
  const [conflicted, setConflicted] = useState(null)
  const job = asked ? jobs[asked.requestId] : null
  const live = Object.values(jobs).find(each => each.kind === 'install' && each.game === answer.id && running(each)) ?? null
  const holders = answer.alreadyInstalled ?? []
  const same = holders.find(holder => holder.sameSource) ?? null
  const conflict = same ? null : (answer.conflict ?? null)
  const holderId = same?.id ?? conflict?.holder.id
  const holderGame = holderId ? games.find(game => game.id === holderId) : null
  const holderJob = holderGame ? jobFor(jobs, holderGame) : null
  const moved = job?.state === 'failed' && job.error?.code === 'SOURCE_MOVED'
  const busy = running(job) || running(holderJob) || Boolean(live)

  useEffect(() => {
    if (job?.state === 'succeeded' || job?.state === 'needsChoice') {
      onClose() // the game is on the shelf now, or its choice is asked (choice.js)
    }
  }, [job?.state])

  const install = async (mode, extra = {}) => {
    const params = { source: answer.source, commit: answer.commit, mode, title: answer.title, identity: answer.id, ...extra }
    const started = await startJob(ctx, RPC_GAME_INSTALL, params)

    if (started.error) {
      host.notify({ kind: 'error', message: started.error })
    } else {
      setAsked({ requestId: started.job?.id ?? started.requestId, mode })
    }
  }

  const button = (mode, label, why, run) =>
    jsx(
      'span',
      {
        title: why ?? undefined,
        children: jsx(Button, {
          disabled: Boolean(why) || busy || moved,
          onClick: run,
          size: 'sm',
          variant: mode === 'game' ? 'default' : 'outline',
          children: running(job) && asked?.mode === mode ? jobLabel(job) : label
        })
      },
      mode
    )

  const current = Boolean(same) && same.ref === answer.source?.ref && same.commit === answer.commit
  const actions = same
    ? [current
        ? button('installed', 'Installed', 'This version is installed.', null)
        : button(same.mode, 'Update', blocker(answer.modes?.[same.mode]), () => install(same.mode, { holder: same.id }))]
    : MODES.map(([mode, label]) => button(mode, label, blocker(answer.modes?.[mode]), () => (conflict ? setConflicted(mode) : install(mode))))
  // The modes the card's actions install: the source's code is told beside any that takes it.
  const installs = current ? [] : same ? [same.mode] : MODES.map(([mode]) => mode)
  const code = answer.containsCode && installs.includes('game+source')
    ? jsxs('span', { className: 'cs-gst warn', title: (answer.plugins ?? []).join('\n') || undefined, children: [jsx('i', {}), 'Contains code'] }, 'code')
    : null

  return jsxs('article', {
    'aria-label': answer.title,
    className: 'cs-dl-review',
    children: [
      answer.cover ? jsx('img', { alt: `${answer.title} cover art`, className: 'cover', src: answer.cover }) : null,
      jsxs('div', {
        className: 'cs-col',
        children: [
          jsx('h3', { children: answer.title }),
          jsx('p', { className: 'cs-dl-meta', children: [answer.author, answer.version, sizes(answer, same), answer.licence].filter(Boolean).join(' · ') }),
          jsx('ul', { className: 'cs-dl-findings', children: findings(answer).map(finding => jsx('li', { children: finding.message }, finding.message ?? finding.code)) }),
          jsxs('div', {
            className: 'cs-dl-actions',
            children: [...actions, live && !(running(job) && live.id === job.id) ? jsxs('span', { className: 'cs-gst', children: [jsx('i', {}), jobLabel(live)] }, 'job') : null, code, jsx(Button, { disabled: busy, onClick: onClose, size: 'sm', variant: 'ghost', children: 'Cancel' }, 'cancel')]
          })
        ]
      }),
      conflict
        ? jsx(ConflictDialog, {
            conflict,
            games,
            mode: conflicted,
            onChoose: choice => {
              const mode = conflicted

              setConflicted(null)
              void install(mode, { conflict: choice })
            },
            onClose: () => setConflicted(null)
          })
        : null
    ]
  })
}
