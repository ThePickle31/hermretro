// A Hermes that does not answer one of these leaves the chat as it was.
import { host } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { DELEGATE_TOOL } from '#app/tools.js'
import { noticedTask, noticesOf, rosterHelpers } from './helpers.js'
import { BUILD_CHATS, chatRequest, patchChat } from './store.js'

// A page of a helper's transcript (the gateway's limit is 500).
const TRANSCRIPT_PAGE = 200

/** Whether a stored turn handed work to helpers whose outcome the conversation does not hold yet: a spawn still
 *  running, or one in the background with a started task no completion has spoken for. */
export function helpersMayRun(items) {
  const notices = noticesOf(items)

  return items.some(item => item.kind === 'tools' && item.tools.some(tool => {
    const delegation = tool.info?.helpers

    return tool.name === DELEGATE_TOOL && (tool.state === 'running' ||
      (delegation && !delegation.results.length && delegation.started.some(index => !noticedTask(notices, delegation, index))))
  }))
}

/** The events only tell of what happens from now on. */
export async function refreshHelpers(stored) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime || !helpersMayRun(chat.items ?? [])) {
    return
  }

  try {
    const reply = await chatRequest('subagent.list', { session_id: chat.runtime })

    if (Array.isArray(reply?.subagents)) {
      patchChat(stored, current => ({ ...current, helpers: rosterHelpers(current.helpers, reply.subagents) }))
    }
  } catch {
    // An older Hermes has no roster: the events and the stored results still show the helpers.
  }
}

/** Their own completion then says so. */
export async function stopHelpers(stored, ids) {
  const runtime = BUILD_CHATS.get()[stored]?.runtime

  if (!runtime || !ids.length) {
    return
  }

  const failures = await Promise.all(ids.map(id =>
    chatRequest('subagent.interrupt', { session_id: runtime, subagent_id: id }).then(
      reply => (reply?.found === false ? 'It had already finished.' : null),
      error => describeRequestError(error).message
    )
  ))
  const failure = failures.find(Boolean)

  if (failure && failures.every(Boolean)) {
    host.notify({ kind: 'error', message: `Could not stop the helper: ${failure}` })
  }
}

export async function readHelperTranscript(stored, subagentId, cursor = null) {
  const runtime = BUILD_CHATS.get()[stored]?.runtime

  if (!runtime) {
    return null
  }

  return chatRequest('session.transcript', {
    session_id: runtime,
    subagent_id: subagentId,
    order: 'oldest',
    limit: TRANSCRIPT_PAGE,
    ...(cursor ? { cursor } : {})
  })
}
