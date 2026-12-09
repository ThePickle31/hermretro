# Games

**Shows:** the games from the `games` RPC in two sections (`games-page.js`), each a plain heading over a shelf:
**My games** (`section` `mine`: the user's own, a remix too, then the Blank cartridge) and **Downloaded** (`section`
`downloaded`, below), one card each with its split action and menu (`game-card.js`), the games folder, and the hardware chip.
`model.js` supplies the library labels.
`games {summary: true, catalog: true}` reads the whole shelf in order. Direct builds later in each section may
have state `unchecked`. They show Play and omit the build status. Their Play and Install actions check the
selected build through the same backend calls as any other card.
The cards read these fields from the shelf summary (every field: [.agents/skills/hermretro-dev-architecture/references/contract.md, "The game object"](../../../.agents/skills/hermretro-dev-architecture/references/contract.md#the-game-object)):
`id`, `title`, `displayTitle`, `state` (the status and the split action; `romChanged`: a game without its source whose checked ROM changed, Play disabled), `error`,
`imageVersion`, `card` (`tagline`, `description`, `genres`, `complete`), `layout`
(a problem or warning shows the Layout tag, titled with each finding's message), `rom`,
`webExport`, `install` (`update`, `previous` and `repair` a downloaded game's menu rows), `job` (a change running on it), `section`, `source` (false: a game without its source, with no chat: no Open its chat, cover art, Build or Fix in chat; `chatless`, `#app/chat-insert.js`), `flash` (why Install on Chromatic is disabled), `deviceOp` (its newest write to a Chromatic), `chat` and `projectRoot`.
When a cartridge enters the viewport, `useVisibleGameImage` resolves its `imageVersion` through `game_image`. Older
gateways supply the inline `thumb` and `cover` fields. `CartridgeButton` in `cartridge.js` draws the artwork and adds
the "No cover" tag (`.nocover`, styled in `games.css.js`) for an image that shows the title screen. Build's New Game
shelf uses the same button through `Cartridge`.

**Downloaded** (`install/`): installing and updating games from a link, below My games. `install/downloaded.js` is the
section (its heading and the link field, always shown; the review card; the downloaded games' cards and a card for each
install still running, which has no folder yet; the choice dialog; a visually hidden `aria-live` region announcing what each change is doing).
`install/link-box.js` reads a link (`game_inspect`, waiting up to 11 minutes; only the answer to the latest Read, for the link
still in the field, is kept). `install/review-card.js` shows what it holds and starts `game_install` (with `holder` for a
game already installed from the same source: `Update`, or `Installed` at that very commit; a link that moved since it
was read disables both until Read). For the same game from another source (`conflict`), either install opens
`install/conflict-dialog.js`: Overwrite, Rename or Skip. Overwrite reads the Delete plan of the game the user has
(`game_delete`) and asks again with what it changes (Deleted: the files and its chats; Replaced; Added), then installs
with `conflict` `{ choice: 'overwrite', holder, revision }`; Rename asks the title, starting from the one `conflict.rename`
suggests (the title of a game in its `taken` not deleted since, letter case aside, or one over 60 characters, turns Rename
off), and installs with `{ choice: 'rename', holder, title }`; Skip installs
nothing. An install that overwrote a game tells `games.removed` for it and shows a `warning` its result has. Every
change is a job (`install/use-jobs.js`): its `requestId` is kept in `ctx.storage` (`gameJobs`, with what was sent) before it
is asked, `plugin.hermretro.job` events (heard from `register`, for the plugin's whole life) and `game_jobs` (when the
page opens, and every 2 s while one runs) follow it, a failure's sentence (a `RECOVERY_NEEDED` one names where the copy
is) is told once with `host.notify`, a job the gateway no longer knows is dropped, and the shelf is read again when one
ends. `install/choice.js` asks an edited game's update or go back (`needsChoice`): Keep mine changes nothing, Take theirs and
Keep both send the change again with `choice` and the `expect` it was asked with; it closes by itself when the game's
job or installed version changes. `install/use-updates.js` asks `game_updates` when the page opens and every hour
(`refetchOnMount: 'always'`), and reads the shelf again on its answer and on each `plugin.hermretro.updates`. On a
downloaded game's card (`game-card.js`): the tag (`Installing…`, `Updating…`, `Going back…`, else `Update available:
0.0.1 → 0.0.2`, plain when a version is unknown or the same) and the menu rows `Update` (`install.update.available`),
`Go back to <version>` or `Go back` (`install.previous`) and `Reinstall` (`install.repair`); while the game's job runs
(`game.job`, or the page's fresher record of it) its split control, menu and cartridge are disabled. All of these RPCs
go to the hermretro profile only (`callStudioOnly`); the shelf stays on `callStudio`.

**Install on Chromatic** (`device/`): one `startFlash(game, surface)` (`device/flash.js`) for the card's menu, the
Emulator bar and the tab beside the chat (`InstallButton`): hermretro's own dialog (`device/flash-dialog.js`), asked
every time, with no chat: finding the Chromatic (`device_install devices`, `timeoutMs` 120000), none found (its
diagnostics, Try again), one row per device (the only one chosen by itself), then the confirmation (title, version,
device, ROM size, full SHA-256, `Last flashed from this computer: …`, the erase warning, Install, Cancel; Escape too);
the scan's diagnostics show at every step after it. The card follows the write (`device/use-device-ops.js`:
`device_install status` every second while one runs, the card busy; its end in `host.notify` once, for a write this
page started even when it first sees it ended; `Installed on Chromatic`, `Install failed`, or `Install outcome unknown`
and Check, on its card). Disabled with `Needs your Chromatic`, `Build it
first`, `Changed since its build`, `ROM changed`, `No checksum from its author` or `Busy`.

**Delete** (`delete/delete-dialog.js`): the menu's Delete reads `game_delete plan` and asks `Delete <title>?` with the
game's choices (`Delete`, or `Game`, `Source`, `Both`), each that cannot run disabled with its short reason (`No trash for
this folder` for all of them; `Update Hermes to delete a game with chats` when this Hermes cannot read them), and
Cancel; a choice is a job (`Deleting…` on the card, its failure told once). Its end emits `games.removed`, a failure
that moved something too.

**Tabs:** none.

**Gateway events:** hears `plugin.hermretro.job` and `plugin.hermretro.updates` (`install/use-jobs.js` `watchJobs`,
the page's `register`); a delete's end, heard there, emits `games.removed` with the Studio closed too.

**Events:** emits `games.coverRequested` `{ game, prompt }` when Make cover art (or Finish card) is picked, and
`games.chatPromptRequested` `{ game, prompt }` (through `openGameChat`, `#app/chat-insert.js`) for Fix in chat, Build in
chat and Build & play, so Build can draft the message in the game's own Build conversation (never for a game without its
source), and `games.removed` `{ id, part, deleted }` when a delete removed something (the Studio reads the library
again whichever page is shown, `#app/removed-games.js`; Build lets go of the deleted chats; the tab beside the chat
reads the game again). The Games page navigates to the selected game or to the New Game form. Listens to its own
`games.removed` for the plugin's whole life (`listens`): the Chromatic writes' status is read under a new key, so a game
installed again into the deleted one's folder shows none of the deleted copy's install (`device/use-device-ops.js`).

**Slots:** declares `games.cardMenu`: extra items at the end of a game's arrow menu, props
`{ ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }` (return `item(...)`; starts empty).
Contributes `InstallButton` to `emulator.barActions` (Install on Chromatic in the Emulator page's bar).

**Exposes** (`index.js`): `Cartridge`, `CartridgeButton`, `GAME_STATES`.

**Uses from other pages:** none.

**Tests:** Downloaded in `tests/page/page-games-install.test.mjs` (every state with its labels, the late Read reply,
jobs, the choice, the lost answer), `tests/page/page-games-install-reload.test.mjs` (a reload during an install) and
`tests/page/page-games-install-studio.test.mjs` (the studio profile only). The Games card is covered in two files: `tests/page/page-games.test.mjs` (the cards' states, the split
Play/Fix button, the arrow menu with its contributed items, and New Game navigation) and
`tests/page/page-games-cover-art.test.mjs` (the card's cover art, display title, tagline and genres, and Make cover art for a game without a card);
`tests/page/registry.test.mjs` (its events), `tests/page/slots.test.mjs` (the props `games.cardMenu` passes) and
`tests/page/page-emulator.test.mjs` with `tests/page/page-emulator-side.test.mjs` (Install in each emulator bar); `tests/page/page-games-sections.test.mjs` (the two sections, no
chat for a game without its source, Delete, and Install on Chromatic followed on the card, through a reload too) and
`tests/page/page-emulator-chatless.test.mjs` (the players: no Ask Hermes, Install from `game_build_status`, the tab
closed once the game is gone); `tests/page/page-games-legacy.test.mjs` (a gateway from before installs: its rows keep their chats).

## Adding a tab here

Make a folder `page/pages/games/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/games/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
`.agents/skills/hermretro-dev-page/references/adding.md`, "Adding to the page".
