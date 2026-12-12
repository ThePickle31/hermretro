import { chatless } from '#app/chat-insert.js'
import { keepCatalogs } from '#app/models/catalog.js'
import { notePresented } from '#app/player/inline-visit.js'
import { ASSETS_CSS } from './assets/assets.css.js'
import { NEW_GAME_GLASS_CSS } from './new-game-glass.css.js'
import { BUILD_RESPONSIVE_CSS } from './build-responsive.css.js'
import { BUILD_CSS } from './build.css.js'
import { CART_SHELF_CSS } from './cart-shelf.css.js'
import { Build } from './build-entry.js'
import { watchBuildChats } from './chat/events.js'
import { forgetDeletedChats, injectBuildDraft } from './chat/store.js'
import { restoreNewGameDraft } from './new-game-draft.js'
import { COMPOSER_CSS } from './composer/composer.css.js'
import { MENTIONS_CSS } from './composer/mentions.css.js'
import { MODEL_PICKER_CSS } from './composer/model-picker.css.js'
import { HEADER_CSS } from './header.css.js'
import { HELPER_PANEL_CSS } from './helper-panel.css.js'
import { NEW_GAME_CSS } from './new-game.css.js'
import { PLAYTEST_CSS } from './player/playtest.css.js'
import { INLINE_PLAYER_CSS } from './player/inline-player.css.js'
import { BUILD_CARD_CSS } from './transcript/build-card.css.js'
import { CARDS_CSS } from './transcript/cards.css.js'
import { HELPERS_CSS } from './transcript/helpers/helpers.css.js'
import { TRANSCRIPT_CSS } from './transcript/transcript.css.js'
import { WORKED_CSS } from './transcript/worked.css.js'
import { VIEWER_CSS } from './viewer/viewer.css.js'
import { ART_CARD_CSS } from './plan/art-card.css.js'
import { PLAN_CSS } from './plan/plan.css.js'

export { buildShowing, isBuildSession } from './chat/store.js'
export { openInFullChat } from './chat/actions.js'
export { stepWords } from './transcript/step-words.js'
export { historyItems } from './chat/history.js'
export { deriveTurns, turnParts } from './transcript/turns.js'
export { Said, TraceRow, Worked } from './transcript/worked.js'
export { StepRow } from './transcript/step-row.js'
export { AgentText } from './transcript/reply.js'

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
    ART_CARD_CSS,
    PLAYTEST_CSS,
    BUILD_RESPONSIVE_CSS
  ],
  register: ctx => {
    watchBuildChats(ctx)
    restoreNewGameDraft(ctx)
    keepCatalogs(ctx)
  },
  slots: {
    'build.gameActions': 'Actions beside Builds for the active local game. Props: { ctx, game, busy }.'
  },
  listens: {
    'games.coverRequested': coverRequested,
    'games.chatPromptRequested': coverRequested,
    'emulator.presented': presentation => notePresented(presentation),
    'games.removed': removed => forgetDeletedChats(removed?.deleted)
  }
}
