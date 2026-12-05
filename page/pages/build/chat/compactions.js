// What a Build chat's compactions put in the earlier messages' place: the text of each "Context compacted" row.
import { callStudioOnly } from '#app/backend.js'
import { RPC_COMPACTIONS } from '#app/rpc.js'
import { BUILD_CHATS, chatRequest, patchChat } from './store.js'

/** A game's chat's compactions as the backend reads them from Hermes's store, oldest first (`{ at, text }`), or
 *  null where they cannot be read (then the chat's own rows say what they can). */
export async function requestCompactions(game, stored) {
  const answer = game ? await callStudioOnly(RPC_COMPACTIONS, { game, stored }, 20_000).catch(() => null) : null

  return answer?.ok && Array.isArray(answer.compactions) ? answer.compactions : null
}

/** A stored chat as it is opened: what Hermes resumes, and its compactions. */
export const openStoredChat = (stored, game) =>
  Promise.all([chatRequest('session.resume', { session_id: stored, display_projection: true }, 60_000), requestCompactions(game, stored)])

/** `items` once the chat's compactions are `read`: the rows without text take the compactions no row shows yet,
 *  newest to newest; a row left without one is dropped (Hermes says a compaction is over when it saved nothing
 *  too). */
export function withCompactionTexts(items, read) {
  const rows = items.filter(item => item.kind === 'compaction')
  const shown = new Set(rows.map(row => row.text))
  const unread = read.map(compaction => compaction.text).filter(text => !shown.has(text))
  const empty = rows.filter(row => !row.text)
  const texts = new Map(empty.map((row, index) => [row, unread[unread.length - empty.length + index]]))

  return items.flatMap(item => (!texts.has(item) ? [item] : texts.get(item) ? [{ ...item, text: texts.get(item) }] : []))
}

/** After a compaction seen live: read the chat's compactions and settle its rows. */
export async function fillCompactions(stored) {
  const read = await requestCompactions(BUILD_CHATS.get()[stored]?.game, stored)

  if (read) {
    patchChat(stored, chat => ({ ...chat, items: withCompactionTexts(chat.items, read) }))
  }
}
