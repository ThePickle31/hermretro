// Delete, from a game's card menu: what each choice removes is the backend's (game_delete, backend/library/
// deletion.py), everything to the system trash. The dialog asks `Delete <title>?` with the game's choices (Delete; for
// a game downloaded with its source Game, Source and Both), each one that cannot run disabled with its short reason,
// and Cancel. A choice starts the delete as a job (install/use-jobs.js), which the card shows as `Deleting…`; its
// failure is told once. It is sent with the plan's `revision`, so a game that changed since is refused.
import { atom, Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, jsx, jsxs, useValue } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_GAME_DELETE } from '#app/rpc.js'
import { Working } from '#shared/ui/working.js'
import { startJob } from '#pages/games/install/use-jobs.js'

// { game, plan? }: the dialog on screen.
const DELETE = atom(null)

const REASONS = {
  OUTSIDE_GAMES: 'Not in the games folder',
  NESTED_GAME: 'Holds another game',
  NO_ROM_SHA: 'No checksum from its author',
  NO_CHECKED_ROM: 'Its checked ROM is gone'
}

/** Open the Delete dialog for `game`: its plan is read first. */
export async function askDelete(game) {
  const state = { game, plan: null }

  DELETE.set(state)

  let plan

  try {
    plan = await callStudioOnly(RPC_GAME_DELETE, { action: 'plan', id: game.id })
  } catch (error) {
    plan = { ok: false, error: studioError(error, 'delete games') }
  }

  if (DELETE.get() !== state) {
    return
  }

  if (plan?.ok !== true) {
    DELETE.set(null)
    host.notify({ kind: 'error', message: plan?.error || 'The game could not be read.' })
    return
  }

  DELETE.set({ game, plan })
}

const label = (part, single) => (single ? 'Delete' : { game: 'Game', source: 'Source', everything: 'Both' }[part])

function why(choice, plan) {
  if (plan.trash?.ok === false) {
    return 'No trash for this folder'
  }

  if (plan.hermes?.ok === false) {
    return 'Update Hermes to delete a game with chats'
  }

  if (plan.busy) {
    return 'Busy'
  }

  return choice.ok ? null : (REASONS[choice.code] ?? 'Not now')
}

export function DeleteDialog({ ctx }) {
  const state = useValue(DELETE)
  const plan = state?.plan
  const title = state ? state.game.displayTitle || state.game.title : ''

  const choose = async part => {
    DELETE.set(null)

    const started = await startJob(ctx, RPC_GAME_DELETE, { action: 'delete', id: state.game.id, part, revision: plan.revision })

    if (started.error) {
      host.notify({ kind: 'error', message: started.error })
    }
  }

  const buttons = plan
    ? plan.choices.map(choice => {
        const reason = why(choice, plan)

        return jsx(
          Button,
          {
            disabled: Boolean(reason),
            onClick: () => void choose(choice.part),
            size: 'sm',
            title: reason ?? undefined,
            variant: 'destructive',
            children: reason ? jsxs('span', { children: [label(choice.part, plan.choices.length === 1), jsx('em', { className: 'cs-why', children: reason })] }) : label(choice.part, plan.choices.length === 1)
          },
          choice.part
        )
      })
    : []

  return jsx(Dialog, {
    open: Boolean(state),
    onOpenChange: open => {
      if (!open) {
        DELETE.set(null)
      }
    },
    children: state
      ? jsxs(DialogContent, {
          className: 'cs-delete',
          children: [
            jsx(DialogHeader, { children: jsx(DialogTitle, { children: `Delete ${title}?` }) }),
            plan ? null : jsx(Working, { quiet: true, children: 'Reading the game…' }),
            jsx(DialogFooter, {
              children: [...buttons, jsx(Button, { onClick: () => DELETE.set(null), size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')]
            })
          ]
        })
      : null
  })
}
