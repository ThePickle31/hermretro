// The same game from another source (game_inspect's `conflict`): the review card's install asks here first. Overwrite
// reads the Delete plan of the game the user has (game_delete) and asks again, listing what goes and what comes in;
// Rename installs it beside that game as `Title (1)`, `Title (2)`, …; Skip installs nothing. The card sends the
// choice with the install as `conflict` ({ choice, holder, revision? }): the plan's revision, so a game that changed
// since is refused.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, jsx, jsxs, useState } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_GAME_DELETE } from '#app/rpc.js'
import { Working } from '#shared/ui/working.js'

/** Why Overwrite cannot run now, from the Delete plan; null when it can. */
function blocker(plan) {
  if (plan.trash?.ok === false) {
    return 'No trash for this folder'
  }

  if (plan.busy) {
    return 'Busy'
  }

  return plan.choices?.find(choice => choice.part === 'everything')?.ok === false ? 'Not now' : null
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

function List({ title, items }) {
  return items.length
    ? jsxs('section', {
        children: [jsx('h4', { children: title }), jsx('ul', { children: items.map(item => jsx('li', { children: item }, item)) })]
      })
    : null
}

/** Overwrite's confirmation: what goes to the trash (the files, and the chats with them), what is replaced and what
 *  is added, for the mode being installed. */
function Changes({ changes, plan }) {
  const chats = plan.chats?.length ?? 0

  return jsxs('div', {
    className: 'cs-dl-changes',
    children: [
      jsx(List, { items: [...changes.deleted, ...(chats ? [plural(chats, 'chat')] : [])], title: 'Deleted' }),
      jsx(List, { items: changes.replaced, title: 'Replaced' }),
      jsx(List, { items: changes.added, title: 'Added' })
    ]
  })
}

/** `mode` (the install asked for; null: closed). `onChoose(conflict)` installs with that choice. */
export function ConflictDialog({ conflict, mode, onChoose, onClose }) {
  // null: Overwrite, Rename or Skip; { plan: null }: Overwrite's plan being read; { plan }: Overwrite's confirmation.
  const [confirming, setConfirming] = useState(null)
  const { holder } = conflict
  const changes = mode ? conflict.changes?.[mode] : null
  const plan = confirming?.plan

  const close = () => {
    setConfirming(null)
    onClose()
  }

  const choose = choice => {
    setConfirming(null)
    onChoose(choice)
  }

  const overwrite = async () => {
    const state = { plan: null }

    setConfirming(state)

    let read

    try {
      read = await callStudioOnly(RPC_GAME_DELETE, { action: 'plan', id: holder.id })
    } catch (error) {
      read = { ok: false, error: studioError(error, 'overwrite games') }
    }

    if (read?.ok !== true) {
      close()
      host.notify({ kind: 'error', message: read?.error || 'The game could not be read.' })
      return
    }

    setConfirming(current => (current === state ? { plan: read } : current))
  }

  const asking = () => [
    jsx(DialogHeader, { children: jsx(DialogTitle, { children: `You already have ${holder.title}` }) }, 'head'),
    jsx(
      DialogFooter,
      {
        children: [
          jsx(Button, { onClick: () => void overwrite(), size: 'sm', variant: 'destructive', children: 'Overwrite' }, 'overwrite'),
          jsx(Button, { onClick: () => choose({ choice: 'rename', holder: holder.id }), size: 'sm', variant: 'default', children: 'Rename' }, 'rename'),
          jsx(Button, { onClick: close, size: 'sm', variant: 'outline', children: 'Skip' }, 'skip')
        ]
      },
      'foot'
    )
  ]

  const confirmation = () => {
    const why = plan ? blocker(plan) : null

    return [
      jsx(DialogHeader, { children: jsx(DialogTitle, { children: `Overwrite ${holder.title}?` }) }, 'head'),
      plan ? jsx(Changes, { changes, plan }, 'changes') : jsx(Working, { quiet: true, children: 'Reading the game…' }, 'reading'),
      jsx(
        DialogFooter,
        {
          children: [
            jsx(
              Button,
              {
                disabled: !plan || Boolean(why),
                onClick: () => choose({ choice: 'overwrite', holder: holder.id, revision: plan.revision }),
                size: 'sm',
                title: why ?? undefined,
                variant: 'destructive',
                children: why ? jsxs('span', { children: ['Overwrite', jsx('em', { className: 'cs-why', children: why })] }) : 'Overwrite'
              },
              'overwrite'
            ),
            jsx(Button, { onClick: close, size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')
          ]
        },
        'foot'
      )
    ]
  }

  return jsx(Dialog, {
    open: Boolean(mode && changes),
    onOpenChange: open => {
      if (!open) {
        close()
      }
    },
    children: mode && changes ? jsx(DialogContent, { className: 'cs-dl-conflict', children: confirming ? confirmation() : asking() }) : null
  })
}
