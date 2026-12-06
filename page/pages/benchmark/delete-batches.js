// Delete, for one batch or the batches ticked: asked once in a dialog, then `benchmark_batch_delete` takes them out of
// the history at once and the backend deletes their folders and chats for good.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, jsx, jsxs, useState } from '#sdk'
import { RPC_BENCHMARK_BATCH_DELETE } from '#app/rpc.js'
import { useStoreChange } from './use-store-change.js'

/** `{ ask(ids, title), dialog, busy, problem }`: `ask` opens the dialog for the batches `ids` (`title` names them);
 *  `onDeleted(ids)` is told once the store has taken them out. */
export function useDeleteBatches({ target, store, reread, onDeleted }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const [asking, setAsking] = useState(null)

  const remove = async () => {
    const { ids } = asking

    setAsking(null)

    const answer = await change.ask(RPC_BENCHMARK_BATCH_DELETE, { batches: ids })

    if (answer) {
      onDeleted(answer.deleted)
    }
  }

  const dialog = jsx(Dialog, {
    open: Boolean(asking),
    onOpenChange: open => {
      if (!open) {
        setAsking(null)
      }
    },
    children: asking
      ? jsxs(DialogContent, {
          children: [
            jsx(DialogHeader, { children: jsx(DialogTitle, { children: `Delete ${asking.title}?` }) }),
            jsx(DialogFooter, {
              children: [
                jsx(Button, { onClick: () => void remove(), size: 'sm', variant: 'destructive', children: 'Delete' }, 'delete'),
                jsx(Button, { onClick: () => setAsking(null), size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')
              ]
            })
          ]
        })
      : null
  })

  return { ask: (ids, title) => setAsking({ ids, title }), dialog, busy: change.busy, problem: change.problem }
}
