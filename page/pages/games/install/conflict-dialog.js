// The same game from another source (game_inspect's `conflict`): the review card's install asks here first. Overwrite
// reads the Delete plan of the game the user has (game_delete) and asks again, listing what goes and what comes in;
// Rename asks the title it installs beside that game as, starting from the suggested `Title (1)`, `Title (2)`, …
// (a title another library game has is refused); Skip installs nothing. The card sends the choice with the install
// as `conflict` ({ choice, holder, revision?, title? }): the plan's revision, so a game that changed since is refused,
// and Rename's title.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, Input, jsx, jsxs, useEffect, useState } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { on } from '#app/events.js'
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

const TITLE_LIMIT = 60 // a game card's title (game_card.LIMITS)

// Letter case aside, as the backend compares (install_conflict.fold: `ß` and `ẞ` are `ss`, `ı` is `i`).
const fold = text => text.toLowerCase().toUpperCase().toLowerCase()

/** Why Rename cannot install as `title` now (longer than a card's title, in code points as the backend counts, or
 *  one of `titles`); null when it can. */
function titleBlocker(title, titles) {
  if ([...title].length > TITLE_LIMIT) {
    return 'Too long'
  }

  return titles.some(other => fold(other) === fold(title)) ? 'Taken' : null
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
  // null: Overwrite, Rename or Skip; { plan: null }: Overwrite's plan being read; { plan }: Overwrite's confirmation;
  // { title }: Rename's title being typed.
  const [step, setStep] = useState(null)
  const { holder, rename } = conflict
  const changes = mode ? conflict.changes?.[mode] : null
  const plan = step?.plan
  // The library ids of the games that left the library since this Read (games.removed's `left`): their titles are
  // free again. A new Read starts again from its own `taken`.
  const [gone, setGone] = useState(() => new Set())

  useEffect(() => setGone(new Set()), [conflict])
  useEffect(
    () =>
      on('games.removed', removed => {
        if (removed?.left) {
          setGone(current => new Set(current).add(removed.id))
        }
      }),
    []
  )

  const close = () => {
    setStep(null)
    onClose()
  }

  const choose = choice => {
    setStep(null)
    onChoose(choice)
  }

  const overwrite = async () => {
    const state = { plan: null }

    setStep(state)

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

    setStep(current => (current === state ? { plan: read } : current))
  }

  const asking = () => [
    jsx(DialogHeader, { children: jsx(DialogTitle, { children: `You already have ${holder.title}` }) }, 'head'),
    jsx(
      DialogFooter,
      {
        children: [
          jsx(Button, { onClick: () => void overwrite(), size: 'sm', variant: 'destructive', children: 'Overwrite' }, 'overwrite'),
          jsx(Button, { onClick: () => setStep({ title: rename.title }), size: 'sm', variant: 'default', children: 'Rename' }, 'rename'),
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

  const renaming = () => {
    const title = step.title.trim()
    const why = titleBlocker(title, rename.taken.filter(game => !gone.has(game.id)).map(game => game.title))
    const ready = Boolean(title) && !why
    const submit = () => {
      if (ready) {
        choose({ choice: 'rename', holder: holder.id, title })
      }
    }

    return [
      jsx(DialogHeader, { children: jsx(DialogTitle, { children: 'Rename' }) }, 'head'),
      jsx(
        Input,
        {
          'aria-label': 'Title',
          autoFocus: true,
          onChange: event => setStep({ title: event.target.value }),
          onFocus: event => event.target.select(),
          onKeyDown: event => {
            if (event.key === 'Enter' && !event.nativeEvent?.isComposing) {
              event.preventDefault()
              submit()
            }
          },
          value: step.title
        },
        'title'
      ),
      jsx(
        DialogFooter,
        {
          children: [
            jsx(
              Button,
              {
                disabled: !ready,
                onClick: submit,
                size: 'sm',
                title: why ?? undefined,
                variant: 'default',
                children: why ? jsxs('span', { children: ['Rename', jsx('em', { className: 'cs-why', children: why })] }) : 'Rename'
              },
              'rename'
            ),
            jsx(Button, { onClick: close, size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')
          ]
        },
        'foot'
      )
    ]
  }

  const shown = () => (step === null ? asking() : 'title' in step ? renaming() : confirmation())

  return jsx(Dialog, {
    open: Boolean(mode && changes),
    onOpenChange: open => {
      if (!open) {
        close()
      }
    },
    children: mode && changes ? jsx(DialogContent, { className: 'cs-dl-conflict', children: shown() }) : null
  })
}
