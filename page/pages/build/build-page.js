import { Slot } from '#app/slots.js'
import { Button, jsx, jsxs, useEffect, useState, useValue } from '#sdk'
import { Background } from '#app/background.js'
import { AGENT } from '#app/ids.js'
import { Working } from '#shared/ui/working.js'
import { AssetGame } from './assets/cache.js'
import { sendAssetChange } from './assets/changes.js'
import { restoreProjectBuild } from './build-restore.js'
import { BuildPill, BuildsMenu } from './builds-menu.js'
import { CartShelf } from './cart-shelf.js'
import { openInFullChat, reopenBuildChat, stopBuildChat } from './chat/actions.js'
import { BUILD_HELPER_PANEL } from './chat/store.js'
import { BuildComposer } from './composer/composer.js'
import { ChatModelPicker, DraftModelPicker } from './composer/model-picker.js'
import { HelperPanel } from './helper-panel.js'
import { useHelperWidth, widthStyle } from './helper-width.js'
import { BuildNewGame } from './new-game.js'
import { usePlanSession } from './plan/plan-session.js'
import { PlanView } from './plan/plan-view.js'
import { InlinePlayer } from './player/inline-player.js'
import { canPlayInBuild, PlayCard } from './player/play-card.js'
import { BuildSwitcher } from './switcher.js'
import { rootOf } from './transcript/project-root.js'
import { BuildPromptCard } from './transcript/questions.js'
import { BuildStatus } from './transcript/status.js'
import { Transcript } from './transcript/transcript.js'
import { useBuildConversation } from './use-build-conversation.js'
import { AssetPopup } from './viewer/asset-popup.js'
import { OpenAsset } from './viewer/open-asset.js'

export function BuildPage({ ctx, games, selection, onSelect, pendingGames, localPending, changePending, loaded, libraryError, unavailable = [], onLibraryChanged, playerVisit, hardwareOn = false, backendReady = true, updating = false }) {
  const helperPanel = useValue(BUILD_HELPER_PANEL)
  const [helperWidth, setHelperWidth] = useHelperWidth(ctx)
  // A turn to scroll to (the Builds menu's Show).
  const [focusTurn, setFocusTurn] = useState(null)
  // The New Game shelf's All games tile opens the switcher: { view, seq }, a new seq each time.
  const [switcherRequest, setSwitcherRequest] = useState(null)

  const conv = useBuildConversation({
    backendReady, changePending, ctx, games, loaded, localPending,
    onLibraryChanged, onSelect, pendingGames, playerVisit, selection, unavailable
  })
  const {
    builds, composerKey, discard, draftOptions, draftPick, elsewhere, entries, fresh, game,
    inlinePlayer: { onClosePlayer, onFrame, onPlay, playerOpen },
    library, opening, pendingItem, refuseWhileUpdating, select, selected, send, setDraftPick,
    shownChat, shownStored, startGame, startingGame, startOver, stopEditing, stored, title,
    unreadable, waitingForSelection
  } = conv
  const [popup, setPopup] = useState(null)

  useEffect(() => setPopup(null), [shownStored, game?.id])

  const sendFromTurn = (text, shown, attachments, options) => send(text, attachments ?? [], shown ?? text, options)
  const switcher = jsx(BuildSwitcher, {
    entries,
    library,
    onRequestSeen: () => setSwitcherRequest(null),
    request: switcherRequest,
    onDiscard: item => discard(item),
    onOpenChat: openInFullChat,
    onSelect: select,
    onStop: stopEditing,
    selected,
    title
  })
  const plan = usePlanSession({ chat: shownChat, ctx, game, hardwareOn, onLibraryChanged, onPlay, pending: pendingItem, playing: playerOpen, send: text => send(text) })
  const header =
    selected === 'new'
      ? jsx('header', { className: 'cs-b-head', children: switcher })
      : jsxs('header', {
          className: 'cs-b-head',
          children: [
            switcher,
            plan ? plan.track : jsx(BuildPill, { builds, chat: shownChat, game }),
            plan ? null : jsx('span', { className: 'cs-grow' }),
            game && !elsewhere ? jsx(Slot, { name: 'build.gameActions', props: { ctx, game, busy: Boolean(updating || shownChat?.busy) } }) : null,
            game && !elsewhere
              ? jsx(BuildsMenu, {
                  builds,
                  busy: Boolean(shownChat?.busy || shownChat?.opening || shownChat?.missing || shownChat?.failure || startingGame || updating),
                  game,
                  stored: shownStored,
                  onRestore: (snapshot, target, buildTitle) => !refuseWhileUpdating() && restoreProjectBuild(
                    game.id, snapshot, target, buildTitle, (text, shown) => send(text, [], shown, { mustLand: true }), onLibraryChanged
                  ),
                  onShow: key => setFocusTurn({ key, stored: shownStored })
                }, game.id)
              : null,
            pendingItem && !shownChat?.busy
              ? jsx(Button, { onClick: () => void discard(pendingItem), size: 'sm', variant: 'ghost', children: 'Discard' })
              : null
          ]
        })

  // Ask the oldest open request only while attached to its running turn. A detached
  // transcript can still contain unanswered cards until the next resume.
  const openPrompt = shownChat?.runtime && shownChat.busy
    ? shownChat.items?.find(item => (item.kind === 'clarify' || item.kind === 'approval') && !item.answered)
    : null
  const emptyState = jsx('div', {
    className: 'cs-b-hello',
    children: jsxs('div', {
      className: 'cs-col',
      children: [
        jsx('p', { className: 'cs-small', children: opening ? 'Opening the conversation…' : `Tell ${AGENT} what to make or change in ${title}.` }),
        opening ? jsx('div', { className: 'cs-b-skel', children: [jsx('i', {}, 'a'), jsx('i', {}, 'b'), jsx('i', {}, 'c')] }) : null
      ]
    })
  })

  const selectionError = libraryError || (unreadable ? 'Could not read the selected game.' : null)
  const libraryNotice = selectionError ? jsx('p', { className: 'cs-error cs-b-library-error', role: 'alert', children: selectionError }, 'library-error') : null
  let body

  if (waitingForSelection) {
    body = selectionError ? null : jsx('div', {
      className: 'cs-b-empty',
      children: jsx(Working, { quiet: true, children: 'Reading your games…' })
    })
  } else if (elsewhere) {
    body = jsx('div', {
      className: 'cs-b-empty',
      children: jsx('p', {
        className: 'cs-small',
        children: `This game\u2019s conversation is in the ${game.session.profileName ? `\u201c${game.session.profileName}\u201d` : 'other'} Hermes profile. Switch to that profile to keep working on it here.`
      })
    })
  } else if (shownChat?.missing) {
    body = jsxs('div', {
      className: 'cs-b-empty',
      children: [
        jsx('p', { className: 'cs-small', children: 'This game\u2019s conversation was removed from Hermes. The game itself is fine.' }),
        game ? jsx(Button, { disabled: startingGame, onClick: startOver, size: 'sm', children: 'Start a new conversation' }) : null
      ]
    })
  } else if (shownChat?.failure) {
    body = jsxs('div', {
      className: 'cs-b-empty',
      children: [
        jsx('p', { className: 'cs-error', children: `Could not open this conversation: ${shownChat.failure}` }),
        jsx(Button, { onClick: () => void reopenBuildChat(shownStored), size: 'sm', variant: 'outline', children: 'Try again' })
      ]
    })
  } else if ((!shownChat?.items?.length || shownChat.unsettled) && !shownChat?.busy) {
    // Nothing said yet: a playable game can still be played right here.
    body = jsx('div', {
      className: 'cs-b-tx',
      children: jsxs('div', {
        className: 'cs-b-col',
        children: [
          emptyState,
          (playerOpen || canPlayInBuild(game)) && !opening
            ? jsx('div', {
                className: 'cs-b-her',
                children: playerOpen
                  ? jsx(InlinePlayer, { ctx, game, onSend: sendFromTurn, note: null, onClose: onClosePlayer, onFrame, stored: shownStored }, `player:${game.id}`)
                  : jsx(PlayCard, { game, onPlay, state: 'ready' })
              })
            : null
        ]
      })
    })
  } else {
    body = jsx(Transcript, {
      chat: shownChat,
      ctx,
      empty: emptyState,
      game,
      onClosePlayer,
      onFrame,
      onPlay,
      onSend: sendFromTurn,
      focusTurn: focusTurn?.stored === shownStored ? focusTurn : null,
      onFocusHandled: setFocusTurn,
      playerOpen,
      stored: shownStored
    }, shownStored ?? 'none')
  }

  const composer = !waitingForSelection && jsx(BuildComposer, {
    busy: Boolean(shownChat?.busy),
    game,
    fresh,
    disabled: Boolean(!backendReady || updating || startingGame || elsewhere || shownChat?.opening || shownChat?.missing || shownChat?.failure || (!fresh && !shownChat?.runtime)),
    onSend: send,
    onStop: () => void stopBuildChat(shownStored),
    picker: elsewhere || shownChat?.missing
      ? null
      : fresh
        ? jsx(DraftModelPicker, { ctx, disabled: startingGame || updating, onPick: setDraftPick, options: draftOptions, pick: draftPick })
        : shownStored
          ? jsx(ChatModelPicker, { chat: shownChat, ctx, disabled: !shownChat?.runtime, stored: shownStored })
          : null,
    placeholder: updating
      ? 'hermretro is updating. You can send again in a moment.'
      : startingGame
        ? 'Starting the conversation…'
        : shownChat?.busy
          ? `Reply to ${AGENT}…`
          : (plan?.placeholder ?? `Tell ${AGENT} what to change in ${title}…`),
    status: shownChat ? jsx(BuildStatus, { chat: { ...shownChat, stored: shownStored }, onStop: () => void stopBuildChat(shownStored) }) : null,
    ask: openPrompt && shownStored ? jsx(BuildPromptCard, { item: openPrompt, stored: shownStored }, openPrompt.requestId ?? 'prompt') : (plan?.ask ?? null),
    review: plan?.review ?? null,
    stored: shownStored,
    draftKey: stored ?? game?.id ?? null
  }, `composer:${composerKey}`)

  const main =
    selected === 'new'
      ? jsxs('div', {
          className: 'cs-b-chat cs-b-attract',
          children: [
            jsx(Background, { id: 'platformer' }, 'level'),
            header,
            libraryNotice,
            jsx(BuildNewGame, { onStart: startGame, updating, picker: jsx(DraftModelPicker, { ctx, onPick: setDraftPick, options: draftOptions, pick: draftPick, up: false }) }, 'new'),
            jsx(CartShelf, { entries, onAll: view => setSwitcherRequest(current => ({ view, seq: (current?.seq ?? 0) + 1 })), onSelect: select, others: library }, 'shelf')
          ]
        })
      : jsxs('div', {
          className: 'cs-b-chat',
          children: [
            header,
            libraryNotice,
            jsxs('div', {
              className: 'cs-b-body',
              children: [
                ...(plan
                  ? [jsxs('div', { className: 'cs-b-plan', children: [jsxs('div', { className: 'cs-b-plan-main', children: [jsx(PlanView.Provider, { value: plan.view, children: body }, 'body'), composer] }, 'main'), plan.sheet] }, 'plan')]
                  : [body, composer]),
                popup
                  ? jsx(AssetPopup, { ...popup, chat: shownChat, game, notes: plan?.notes, onClose: () => setPopup(null), onNotes: plan?.onNotes,
                      onSend: shownStored ? (...args) => sendAssetChange(shownStored, ...args) : null }, 'popup')
                  : null
              ]
            })
          ]
        })

  // A helper's own chat opens beside this conversation's (always two children, so opening it keeps the chat mounted),
  // one panel per helper: another helper's opens empty, never showing the last one's chat.
  const panel = selected !== 'new' && shownChat && helperPanel?.stored === shownStored
    ? jsx(HelperPanel, { chat: shownChat, onWidth: setHelperWidth, picked: helperPanel, stored: shownStored, width: helperWidth }, `helper:${shownStored}:${helperPanel.key}`)
    : null
  // The game whose images this page shows (the backend answers no other game's).
  return jsx(AssetGame.Provider, { value: rootOf(game, shownChat?.items ?? []), children: jsx(OpenAsset.Provider, { value: setPopup, children: jsxs('div', { className: 'cs-b', 'data-helper': panel ? 'true' : undefined, style: panel ? widthStyle(helperWidth) : undefined, children: [main, panel] }) }) })
}
