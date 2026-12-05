// What a Build chat's compactions put in the earlier messages' place: the text of each "Context compacted" row.
import { callStudioOnly } from '#app/backend.js'
import { RPC_COMPACTIONS } from '#app/rpc.js'
import { patchChat } from './store.js'

/** A Build chat's compactions as the backend reads them from Hermes's store, oldest first (`{ at, text }`), or
 *  null where they cannot be read (then the chat's own rows say what they can). */
export async function requestCompactions(stored) {
  const answer = await callStudioOnly(RPC_COMPACTIONS, { stored }, 20_000).catch(() => null)

  return answer?.ok && Array.isArray(answer.compactions) ? answer.compactions : null
}

/** `items` once the chat's compactions are `read`. The rows without text take the compactions no row shows yet,
 *  newest to newest, and one left without is dropped (Hermes says a compaction is over when it saved nothing
 *  too); a compaction no row is left for gets its row where its time falls. */
export function withCompactions(items, read) {
  const rows = items.filter(item => item.kind === 'compaction')
  const shown = new Set(rows.map(row => row.text))
  const unread = read.filter(compaction => !shown.has(compaction.text))
  const empty = rows.filter(row => !row.text)
  const texts = new Map(empty.map((row, index) => [row, unread[unread.length - empty.length + index]?.text]))
  const settled = items.flatMap(item => (!texts.has(item) ? [item] : texts.get(item) ? [{ ...item, text: texts.get(item) }] : []))

  for (const compaction of unread.slice(0, Math.max(0, unread.length - empty.length))) {
    const after = settled.findIndex(item => item.at > compaction.at)

    settled.splice(after < 0 ? settled.length : after, 0, { kind: 'compaction', ...compaction })
  }

  return settled
}

/** Put a chat's compactions, once `reading` answers, into its trace. `opened` and `history` are for a chat just
 *  opened: while its items are still the ones the resume gave, they are built again from the stored rows with
 *  the compactions (`history(read)`); a trace that live events have changed since takes them in as it is. */
export async function settleCompactions(stored, reading, opened = null, history = null) {
  const read = await reading

  if (read) {
    patchChat(stored, chat => ({ ...chat, items: chat.items === opened ? history(read) : withCompactions(chat.items, read) }))
  }
}
