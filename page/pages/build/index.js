import { chatless } from '#app/chat-insert.js'
import { ASSETS_CSS } from './assets/assets.css.js'
import { NEW_GAME_GLASS_CSS } from './new-game-glass.css.js'
import { BUILD_RESPONSIVE_CSS } from './build-responsive.css.js'
import { BUILD_CSS } from './build.css.js'
import { CART_SHELF_CSS } from './cart-shelf.css.js'
import { Build } from './build-entry.js'
import { watchBuildChats } from './chat/events.js'
import { forgetDeletedChats, injectBuildDraft, notePresented } from './chat/store.js'
import { restoreNewGameDraft } from './new-game-draft.js'
import { COMPOSER_CSS } from './composer/composer.css.js'
import { keepCatalogs } from './composer/model-catalog.js'
import { MENTIONS_CSS } from './composer/mentions.css.js'
import { MODEL_PICKER_CSS } from './composer/model-picker.css.js'
import { HEADER_CSS } from './header.css.js'
import { HELPER_PANEL_CSS } from './helper-panel.css.js'
import { NEW_GAME_CSS } from './new-game.css.js'
import { INLINE_PLAYER_CSS } from './player/inline-player.css.js'
import { BUILD_CARD_CSS } from './transcript/build-card.css.js'
import { CARDS_CSS } from './transcript/cards.css.js'
import { HELPERS_CSS } from './transcript/helpers/helpers.css.js'
import { TRANSCRIPT_CSS } from './transcript/transcript.css.js'
import { WORKED_CSS } from './transcript/worked.css.js'
import { VIEWER_CSS } from './viewer/viewer.css.js'
import { PLAN_CSS } from './plan/plan.css.js'

export { buildShowing, isBuildSession } from './chat/store.js'
export { catalogRead } from './composer/model-catalog.js'
export { connectProvider, starKey } from './composer/model-list.js'
export { ModelBrowser, useModelBrowse } from './composer/model-browser.js'
export { EFFORTS, effortLabel, effortLevels, fixedEffort, modelName, modelTitle, providerMarks } from './composer/model-names.js'
export { useNewChatModel } from './composer/model-default.js'
export { useStartPlan } from './new-game-draft.js'
export { radioProps } from './composer/model-settings.js'
export { openInFullChat } from './chat/actions.js'
export { stepWords } from './transcript/step-words.js'
export { historyItems } from './chat/history.js'
export { deriveTurns, turnParts } from './transcript/turns.js'
export { Said, TraceRow, Worked } from './transcript/worked.js'
export { StepRow } from './transcript/step-row.js'
export { AgentText } from './transcript/reply.js'
export { useModelStars } from './composer/model-picker.js'
export { ProviderMark } from './composer/provider-logo.js'
export { createBuildPlayerVisit } from './player/use-inline-player.js'
export { usePlayerPrefs } from './player/prefs.js'
export { scaleLabel, SCALES } from './player/scale.js'
export { moveFocus } from './player/arrow-keys.js'
export { toolResultObject, unwrapCalls } from './chat/tool-results.js'

/** Its own Build conversation only, never another chat it had. */
function coverRequested({ game, prompt }) {
  if (chatless(game)) {
    return // a game without its source has no chat
  }

  const own = game.session && game.session.thisProfile !== false && game.session.exists !== false

  injectBuildDraft(own ? game.session.storedId : '', prompt)
}

export const BUILD_PAGE = {
  id: 'build',
  label: 'Build',
  Page: Build,
  pad: 'build',
  css: [
    BUILD_CSS,
    NEW_GAME_CSS,
    TRANSCRIPT_CSS,
    WORKED_CSS,
    ASSETS_CSS,
    VIEWER_CSS,
    INLINE_PLAYER_CSS,
    CARDS_CSS,
    COMPOSER_CSS,
    MODEL_PICKER_CSS,
    BUILD_CARD_CSS,
    HEADER_CSS,
    MENTIONS_CSS,
    NEW_GAME_GLASS_CSS,
    CART_SHELF_CSS,
    HELPERS_CSS,
    HELPER_PANEL_CSS,
    PLAN_CSS,
    BUILD_RESPONSIVE_CSS
  ],
  register: ctx => {
    watchBuildChats(ctx)
    restoreNewGameDraft(ctx)
    keepCatalogs(ctx)
  },
  listens: {
    'games.coverRequested': coverRequested,
    'games.chatPromptRequested': coverRequested,
    'emulator.presented': presentation => notePresented(presentation),
    'games.removed': removed => forgetDeletedChats(removed?.deleted)
  }
}
