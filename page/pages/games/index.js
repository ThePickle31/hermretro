// Games: the front door of the page (its descriptor; fields in app/registry.js), what other pages use from
// the library model, and the Install button it puts into the Emulator page's bar.
import { GAMES_CSS } from './games.css.js'
import { DEVICE_CSS } from './device/device.css.js'
import { forgetDeviceStatus } from './device/use-device-ops.js'
import { Games, InstallButton } from './games-page.js'
import { INSTALL_CSS } from './install/install.css.js'
import { watchJobs } from './install/use-jobs.js'

export { Cartridge, CartridgeButton } from './cartridge.js'
export { GAME_STATES, gameMeta } from './model.js'
export { StateTag } from './state-tag.js'

export const GAMES_PAGE = {
  id: 'games',
  label: 'Games',
  Page: Games,
  css: [GAMES_CSS, INSTALL_CSS, DEVICE_CSS],
  // The downloaded games' jobs and update checks, heard for the plugin's whole life (install/use-jobs.js).
  register: watchJobs,
  // A deleted game's install on Chromatic is forgotten with the Studio closed too (device/use-device-ops.js).
  listens: {
    'games.removed': forgetDeviceStatus
  },
  events: {
    'games.coverRequested': 'Make cover art (or Finish card) was picked for a game: { game, prompt }. The game opens on Build with the prompt in its message box, not sent.',
    'games.chatPromptRequested': "A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation when it has none. Never for a game without its source, which has no chat.",
    'games.removed': "A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."
  },
  slots: {
    'games.cardMenu':
      "Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g. 'folder-opened', 'copy'."
  },
  contributes: {
    'emulator.barActions': [InstallButton]
  }
}
