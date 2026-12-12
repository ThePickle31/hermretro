import { host } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { studioTarget } from '#app/routing.js'
import { isUpdating, UPDATING_MESSAGE } from '#app/update/lock.js'
import { attachmentLine } from './attachments.js'
import { FAST_PROVIDERS, settleBuildPick } from './model-pick.js'
import { refreshHelpers } from './helper-actions.js'
import { historyItems } from './history.js'
import { answered, answersSoon, historyAnswers } from './history-answers.js'
import { endTurn, lostTurns, queuedTurns, sealText } from './reducer.js'
import { APPROVAL_LABELS, schedulePromptCheck } from './requests.js'
import { withInfo } from './steps.js'
import { BUILD_CHATS, buildChatIdle, buildRuntime, chatRequest, detachedChat, newId, patchChat, retainChatRoute } from './store.js'

export async function openBuildChat(stored, game) {
  const known = BUILD_CHATS.get()[stored]

  if (known?.runtime || known?.opening) {
    return
  }

  game ??= known?.game
  // A stored id can be opened again while the old connection is still answering.
  const openId = Symbol()
  const active = () => BUILD_CHATS.get()[stored]?.openId === openId
  patchChat(stored, chat => ({ ...chat, game, openId, opening: true, failure: null }))

  try {
    await retainChatRoute()
    if (!active()) return

    const result = await chatRequest('session.resume', { session_id: stored, display_projection: true }, 60_000)
    if (!active()) return
    const runtime = result?.session_id

    if (runtime) {
      buildRuntime.set(runtime, stored)
    }

    const running = typeof result?.running === 'boolean' ? result.running : Boolean(BUILD_CHATS.get()[stored]?.busy)
    const pending = result?.pending ?? result?.info?.pending_submissions
    const at = Date.now()
    const items = historyItems(result?.messages, running, result?.display_messages)
    // An idle conversation with nothing on screen yet stays undrawn (`unsettled`) until its history's answers are in.
    const unsettled = !running && !known?.items?.length

    patchChat(stored, chat => ({
      ...withInfo(chat, result?.info),
      runtime,
      opening: unsettled,
      unsettled,
      // Rejected submissions exist only in this page, never in the gateway's history.
      items: chat.failedTurn ? [...items, ...chat.failedTurn] : items,
      queued: queuedTurns(pending, at),
      lost: lostTurns(pending),
      lostFailure: null,
      missing: false,
      busy: running,
      // History's steps carry no turn id: the running turn's events settle them whatever turn this had.
      turn: null,
      activity: running ? (chat.activity ?? 'thinking') : null,
      turnStartedAt: running ? (chat.turnStartedAt ?? Date.now()) : null,
      lastEventAt: Date.now(),
      unreachable: 0
    }))
    if (!active()) return
    // A turn already running at attachment may never send another start event.
    if (runtime && running) schedulePromptCheck(stored)
    void refreshHelpers(stored)

    const answers = historyAnswers(stored, game, runtime, items)

    for (const answer of answers) {
      void answer.then(known => {
        if (active()) patchChat(stored, chat => ({ ...chat, items: answered(chat.items, known) }))
      })
    }

    if (unsettled) {
      await answersSoon(stored, answers)
      if (!active()) return
      patchChat(stored, chat => ({ ...chat, opening: false, unsettled: false }))
    }
  } catch (error) {
    if (!active()) return
    const { message } = describeRequestError(error)

    // Only a definite "no such session" means it was removed; anything else can be retried.
    const missing = error?.code === 4007 || /^session not found$/i.test(message.trim())

    patchChat(stored, chat => ({ ...chat, opening: false, unsettled: false, failure: message, missing }))
  }
}

export async function reopenBuildChat(stored) {
  const known = BUILD_CHATS.get()[stored]

  if (known?.opening) {
    return
  }

  for (const [runtime, owner] of buildRuntime) {
    if (owner === stored) {
      buildRuntime.delete(runtime)
    }
  }

  patchChat(stored, detachedChat)
  await openBuildChat(stored)
}

/** Fast mode is sent only for a ChatGPT or Codex Subscription or OpenAI API model. */
export async function createBuildChat(title, pick = null) {
  await retainChatRoute()

  const choice = {
    ...(pick?.model && pick?.provider ? { model: pick.model, provider: pick.provider } : {}),
    ...(pick?.effort ? { reasoning_effort: pick.effort } : {}),
    ...(typeof pick?.fast === 'boolean' && FAST_PROVIDERS.has(pick?.provider) ? { fast: pick.fast } : {})
  }
  // On the canonical gateway a title finds an existing session before creating one. This title is a Build label only.
  const result = await chatRequest('session.create', { hidden: true, source: 'gui', ...choice }, 60_000)
  const stored = result?.stored_session_id ?? result?.session_id
  const runtime = result?.session_id
  const info = result?.info

  if (!stored || !runtime) {
    throw new Error('Hermes did not return a session.')
  }
  if (result.message_count > 0 || result.messages?.length) {
    throw new Error('Hermes returned an existing conversation. Your message was not sent.')
  }
  if (choice.model && (info?.model !== choice.model || info?.provider !== choice.provider)) {
    throw new Error(`Hermes did not confirm ${choice.model} (${choice.provider}) for the new conversation. Your message was not sent.`)
  }

  buildRuntime.set(runtime, stored)
  patchChat(stored, chat => ({ ...withInfo(chat, info), runtime, title, items: [] }))

  return stored
}

/** True once the transcript owns the message, even if it must offer a retry; with `mustLand`, once Hermes accepted
 *  it. */
export async function sendBuildChat(stored, text, shown = text, attachments = [], { mustLand = false, assetChange = null, retryInPlayer = false } = {}) {
  // An update is swapping and reloading the plugin: no new turn starts until it is done.
  if (isUpdating()) {
    host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

    return false
  }

  if (!BUILD_CHATS.get()[stored]?.runtime) {
    await openBuildChat(stored)

    // An update may have started while the conversation opened.
    if (isUpdating()) {
      host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

      return false
    }
  }

  const before = BUILD_CHATS.get()[stored]
  // A model, effort or speed just picked is applied before the message goes, so the message runs on it.
  const settled = before?.runtime && !before.busy && before.heldPick ? await settleBuildPick(stored) : { ok: true }
  const chat = BUILD_CHATS.get()[stored]

  if (assetChange && (chat?.assetChange !== assetChange || !buildChatIdle(chat))) {
    return false
  }

  const now = Date.now()
  const live = Boolean(chat?.runtime)
  // Whether a turn was already running when this was sent: only then can the message really wait.
  // A lost turn pauses the conversation: Hermes keeps the message, and it runs once that is dropped.
  const paused = Boolean(chat?.lost?.length)
  const behindTurn = Boolean(chat?.busy) || paused
  const submission = newId()

  const user = {
    kind: 'user',
    text: shown,
    at: now,
    submission,
    followup: Boolean(chat?.busy),
    ...(assetChange ? { assetChange } : {}),
    ...(chat?.info?.model ? { model: chat.info.model, effort: chat.info.effort ?? '' } : {}),
    ...(attachments.length ? { attachments } : {})
  }

  patchChat(stored, current => ({
    ...current,
    busy: live && !paused,
    activity: live && !paused ? 'thinking' : current.activity,
    turnStartedAt: live && !paused ? (current.busy && current.turnStartedAt ? current.turnStartedAt : now) : current.turnStartedAt,
    lastEventAt: now,
    failedTurn: null,
    items: [...sealText(current).items, user]
  }))

  function failed(message) {
    // The player retains editable feedback and records results only after a successful send.
    const error = { kind: 'error', text: message }
    if (!retryInPlayer) error.resend = { text, shown, attachments }

    patchChat(stored, current => {
      const ended = endTurn({ ...current, items: [...current.items, error] }, 'error')
      return { ...ended, failedTurn: [{ ...user, followup: false }, error, ended.items.at(-1)] }
    })
  }

  if (!chat?.runtime) {
    failed('This conversation could not be opened, so the message was not sent.')

    return !mustLand
  }

  // The change it waited for failed ("Could not switch" says why): the message is kept to send again, not sent on
  // settings the user just moved away from.
  if (!settled.ok) {
    failed('The model change did not go through, so the message was not sent.')

    return !mustLand
  }

  schedulePromptCheck(stored)

  try {
    // `submission_id` makes a retried submit the same admission (the canonical gateway requires one).
    const named = attachments.length ? `${attachments.map(attachmentLine).join('\n')}\n${text}` : text

    const reply = await chatRequest('prompt.submit', { session_id: chat.runtime, submission_id: submission, text: named })

    // Sent while the agent worked, and Hermes queued it for after this turn (an attachment, or the
    // user's busy-input setting): it waits under the conversation until its turn starts. Hermes also
    // answers "queued" when it puts a message through the gateway's queue with nothing ahead of it (a
    // New Game's first message): that one starts at once, so it stays in the conversation.
    if (behindTurn && (reply?.status === 'queued' || reply?.status === 'streaming')) {
      patchChat(stored, current => {
        const index = current.items.findIndex(item => item.submission === submission)

        if (index === -1) {
          return current
        }

        const item = { ...current.items[index], followup: false }
        const items = current.items.filter(entry => entry.submission !== submission)

        if (reply.status === 'queued') {
          return { ...current, items, queued: [...(current.queued ?? []), item] }
        }

        // The running turn ended before Hermes admitted this as a new turn. Place its user
        // message after that end, including when the new turn's events arrived before the reply.
        const end = items.findIndex((entry, position) => position >= index && entry.kind === 'end')
        const start = end === -1 ? index : end + 1

        return { ...current, items: [...items.slice(0, start), item, ...items.slice(start)] }
      })
    }
  } catch (error) {
    const { message } = describeRequestError(error)

    failed(message)

    // The runtime went away (gateway restart): attach again so the next message works.
    if (/not.?found|4007|unknown session/i.test(message)) {
      void reopenBuildChat(stored)
    }

    return !mustLand
  }

  return true
}

export async function stopBuildChat(stored) {
  const chat = BUILD_CHATS.get()[stored]

  if (chat?.runtime) {
    await chatRequest('session.interrupt', { session_id: chat.runtime }).catch(() => {})
  }
}

/** Hermes does not run a dropped lost turn again; what it saved stays. */
export async function resumeBuildChat(stored) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime || chat.resuming) {
    return
  }

  // Dropping the lost turn releases the messages waiting behind it: not while an update reloads the plugin.
  if (isUpdating()) {
    host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

    return
  }

  patchChat(stored, current => ({ ...current, resuming: true, lostFailure: null }))

  try {
    // Read the lost turns fresh: this also gives the app the generation each acknowledgement needs.
    const snapshot = await chatRequest('session.resume', { session_id: stored, omit_messages: true }, 60_000)
    const runtime = snapshot?.session_id ?? chat.runtime
    const pending = snapshot?.pending ?? snapshot?.info?.pending_submissions ?? []

    for (const turn of lostTurns(pending)) {
      // An update may have started while this waited: stay paused, nothing released.
      if (isUpdating()) {
        patchChat(stored, current => ({ ...current, resuming: false }))
        host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

        return
      }

      await chatRequest('prompt.resolve_unknown', { session_id: runtime, admission_id: turn.id })
    }

    const waiting = Array.isArray(pending) && pending.some(row => row?.status === 'queued')

    patchChat(stored, current => ({ ...current, lost: [], resuming: false }))

    if (!waiting) {
      await sendBuildChat(stored, 'Your last turn was cut off when Hermes restarted. Continue where you left off.', 'Continue')
    }
  } catch (error) {
    patchChat(stored, current => ({ ...current, resuming: false, lostFailure: describeRequestError(error).message }))
  }
}

/** `answer` is the approval choice, or qid → text for a question. */
export async function answerBuildPrompt(stored, item, answer) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime) {
    return
  }

  const payload = item.payload ?? {}
  let call

  if (item.requestId && item.kind === 'clarify') {
    // A viewer attached to the session locks each answer; the last lock resolves the question.
    // `request.answer` is the older proxy path (a gateway without clarify.lock).
    call = (async () => {
      try {
        for (const [qid, value] of Object.entries(answer ?? {})) {
          await chatRequest('clarify.lock', { request_id: item.requestId, question_id: qid, answer: value ?? '' })
        }
      } catch (error) {
        if (!describeRequestError(error).notLoaded) {
          throw error
        }

        const reply = await chatRequest('request.answer', { id: item.requestId, result: { answers: answer, outcome: 'submitted' } })

        if (reply?.status === 'expired') {
          throw new Error('That question has already closed.')
        }
      }
    })()
  } else if (item.kind === 'approval') {
    call = chatRequest('approval.respond', { session_id: chat.runtime, choice: answer, ...(payload.request_id ? { request_id: payload.request_id } : {}) })
  } else {
    const id = payload.prompt_id ?? payload.request_id
    const text = typeof answer === 'string' ? answer : Object.values(answer ?? {}).filter(Boolean).join('; ')

    call = chatRequest('clarify.respond', { session_id: chat.runtime, answer: text, ...(id ? { request_id: id } : {}) })
  }

  try {
    await call

    const label = typeof answer === 'string' ? answer : Object.values(answer ?? {}).map(value => value ?? 'skipped').join('; ')

    const picked = typeof answer === 'string' ? [APPROVAL_LABELS[answer] ?? answer] : Object.values(answer ?? {}).map(value => String(value ?? 'skipped'))

    patchChat(stored, current => ({
      ...current,
      waiting: false,
      items: current.items.map(entry =>
        entry === item || (item.requestId && entry.requestId === item.requestId) ? { ...entry, answered: label, answers: picked } : entry
      )
    }))
  } catch (error) {
    host.notify({ kind: 'error', message: `Could not answer Hermes: ${describeRequestError(error).message}` })
  }
}

export function openInFullChat(stored) {
  const target = studioTarget()

  if (target && typeof host.openSession === 'function') {
    void host.openSession(stored, target.profile ? { profile: target.profile } : {}).catch(error =>
      host.notify({ kind: 'error', message: `Could not open the chat: ${describeRequestError(error).message}` })
    )
  }
}
