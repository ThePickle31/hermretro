// The choice a change of an edited downloaded game asks for (an update or a go back ended in needsChoice): Keep mine
// changes nothing, Take theirs drops the edits, Keep both makes the edited copy a game of the user's own. The choice
// is sent with what it was asked about (`expect`), so the backend refuses it for a game that changed since; the
// dialog closes by itself once the game's job or its installed version changes.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, jsx, jsxs, useEffect } from '#sdk'
import { forget, jobFor, running, startJob, useStarted } from './use-jobs.js'

const CHOICES = [
  ['keep_mine', 'Keep mine'],
  ['take_theirs', 'Take theirs'],
  ['keep_both', 'Keep both']
]

/** Whether the game is no longer the one the choice was asked about. */
function changedSince(game, job, jobs) {
  const baseline = job.expect?.baseline ?? {}
  const now = game ? jobFor(jobs, game) : null

  return (
    !game ||
    (running(now) && now.id !== job.id) ||
    game.install?.commit !== baseline.commit ||
    game.install?.mode !== baseline.mode
  )
}

export function ChoiceDialog({ ctx, jobs, games }) {
  const ours = useStarted(ctx)
  const job = Object.values(jobs).find(record => record.state === 'needsChoice' && ours[record.id]) ?? null
  const game = job ? (games.find(item => item.id === job.game) ?? null) : null
  const stale = job ? changedSince(game, job, jobs) : false

  useEffect(() => {
    if (job && stale) {
      forget(ctx, job.id)
    }
  }, [job?.id, stale])

  const choose = async choice => {
    const asked = ours[job.id]

    forget(ctx, job.id)

    if (choice === 'keep_mine' || !asked) {
      return // nothing changes
    }

    const started = await startJob(ctx, asked.method, { ...asked.params, choice, expect: job.expect })

    if (started.error) {
      host.notify({ kind: 'error', message: started.error })
    }
  }

  return jsx(Dialog, {
    open: Boolean(job && !stale),
    onOpenChange: open => {
      if (!open && job) {
        forget(ctx, job.id)
      }
    },
    children: jsxs(DialogContent, {
      className: 'cs-dl-choice',
      children: [
        jsx(DialogHeader, { children: jsx(DialogTitle, { children: 'You edited this game' }) }),
        jsx(DialogFooter, {
          children: CHOICES.map(([choice, label]) =>
            jsx(Button, { onClick: () => void choose(choice), size: 'sm', variant: choice === 'keep_mine' ? 'outline' : 'default', children: label }, choice)
          )
        })
      ]
    })
  })
}
