// "Use in chat": prompts go into a chat's message box, never sent for the user. A game's go into its Build conversation.
import { host } from '#sdk'
import { emit } from './events.js'
import { DEMO_ID, ROUTE } from './ids.js'
import { studioTarget } from './routing.js'

// The studio page's `go` while it is mounted, so a game opens on Build in place.
let openPage = null

/** The studio page lends its `go` while it is mounted; answers the function that takes it back. */
export function lendGo(go) {
  openPage = go

  return () => {
    if (openPage === go) {
      openPage = null
    }
  }
}

async function insertText(target, text) {
  try {
    return (await host.composer.insertText(target, text, { mode: 'block' })) === true
  } catch {
    return false
  }
}

/** A freshly opened chat needs a beat to mount its composer. */
async function insertWhenMounted(ctx, target, text, canUseBackend) {
  const sleep = ms => new Promise(resolve => ctx.setTimeout(resolve, ms))

  for (const delay of [150, 250, 400, 600, 900]) {
    await sleep(delay)

    if (!canUseBackend()) return false
    if (await insertText(target, text)) {
      return true
    }
  }

  return false
}

const promptAdded = () => host.notify({ kind: 'success', message: 'Prompt added to the composer' })

/** Put a prompt into a chat composer without sending it. Order: the composer
 *  the user is in → the focused chat's composer → a fresh chat → clipboard.
 *  `fresh` skips straight to a new chat ("Start a new chat"). */
export async function sendPromptToChat(ctx, prompt, { fresh = false, target = studioTarget(), canUseBackend = () => true } = {}) {
  if (!canUseBackend()) return
  // Only a chat in the hermretro profile has hermretro's tools; no other profile is ever used.

  if (!target) {
    const copied = await ctx.os.writeClipboard(prompt).catch(() => false)

    host.notify({
      kind: 'warning',
      message: `The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${copied ? '; the prompt is copied' : ''}.`
    })

    return
  }

  const profile = target.profile

  if (!profile && !fresh) {
    if (await insertText(null, prompt)) {
      promptAdded()

      return
    }

    if (!canUseBackend()) return
    const focused = host.state.focusedSessionId.get()

    if (focused && (await insertText(focused, prompt))) {
      promptAdded()

      return
    }
  }

  if (!canUseBackend()) return
  if (typeof host.newChat === 'function') {
    try {
      await (profile ? host.newChat(target.chatRoute ?? profile) : host.newChat())

      if (await insertWhenMounted(ctx, 'new', prompt, canUseBackend)) {
        promptAdded()

        return
      }
    } catch {
      // fall through to the clipboard
    }
  }

  if (!canUseBackend()) return
  const copied = await ctx.os.writeClipboard(prompt).catch(() => false)

  host.notify(
    copied
      ? { kind: 'info', message: 'Prompt copied — paste it into a chat to use it.' }
      : { kind: 'warning', message: 'Could not reach a chat composer or the clipboard. Copy the prompt from the page.' }
  )
}

/** Whether a library game's source is known to be there (`source` in the games and game_build_status answers). From a
 *  gateway older than that field, a game read from the library is a game installed without its source when its
 *  install record says so; from the release before installs, every game read from the library (its `projectRoot`)
 *  is the user's own. A game known only by its id and title (a tab beside a chat before its status) is not. */
function hasSource(game) {
  if (typeof game.source === 'boolean') {
    return game.source
  }

  if ('install' in game) {
    return game.install?.mode !== 'game'
  }

  return typeof game.projectRoot === 'string'
}

/** Whether a library game has no chat: any game whose source is not known to be there, so every chat action waits for
 *  its answer. The demo cartridge keeps its Ask Hermes, which opens a fresh general chat. */
export const chatless = game => Boolean(game) && game.id !== DEMO_ID && !hasSource(game)

/** Open the game on the Build page, in its own Build conversation: never a Hermes chat. A game without one gets a
 *  blank conversation, bound to it by the first message. `prompt` goes into that message box, not sent. A game
 *  without its source has no chat: nothing opens. */
export function openGameChat(ctx, game, prompt = null, canUseBackend = () => true) {
  if (!canUseBackend()) return

  // The demo cartridge is not one of the user's games and has no Build page.
  if (game.id === DEMO_ID) {
    return prompt ? sendPromptToChat(ctx, prompt, { fresh: true, canUseBackend }) : undefined
  }

  if (chatless(game)) {
    return undefined
  }

  if (prompt) {
    emit('games.chatPromptRequested', { game, prompt })
  }

  if (openPage) {
    openPage('build', game.id)

    return undefined
  }

  // The page is not on screen (the emulator tab beside a chat): it opens on Build with this game selected.
  try {
    ctx.storage.set('page', 'build')
    ctx.storage.set('buildSelected', game.id)
  } catch {
    // Build opens on what it remembers.
  }

  host.navigate(ROUTE)

  return undefined
}
