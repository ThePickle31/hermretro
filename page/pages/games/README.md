# Games

**Shows:** the shelf of cartridges from the `games` RPC (`games-page.js`), one card each with its split
action and menu (`game-card.js`; the cartridge itself is `cartridge.js`, exported for Build's New Game shelf), the games folder, and the hardware chip. `model.js` is the library model.
The cards read these fields of each game as the `games` RPC returns it (every field: [.agents/skills/hermretro-dev-architecture/references/contract.md, "The game object"](../../../.agents/skills/hermretro-dev-architecture/references/contract.md#the-game-object)):
`id`, `title`, `displayTitle`, `state` (the status and the split action; `romChanged`: a game without its source whose checked ROM changed, Play disabled), `error`, `thumb` (the label art),
`cover` (whether `thumb` is the cover art), `card` (`tagline`, `description`, `genres`, `complete`), `layout`
(a problem or warning shows the Layout tag, titled with each finding's message), `rom`,
`webExport`, `install` (an installed game's Install on Chromatic prompt, `installPrompt`, names its ROM and where it came from; `update`, `previous` and `repair` its Downloaded rows), `job` (a change running on it), `chat` and `projectRoot`. A game whose `thumb` is the title screen (`cover` false) gets the
"No cover" tag (`.nocover`, in `cartridge.js`, styled in `games.css.js`); the same `Cartridge` draws Build's New
Game shelf, so a change to it shows on both pages.

**Downloaded** (`install/`): installing and updating games from a link, below the shelf. `install/downloaded.js` is the
section (its heading and the link field, always shown; the review card; a card for each install still running, which
has no folder yet; the choice dialog; a visually hidden `aria-live` region announcing what each change is doing).
`install/link-box.js` reads a link (`game_inspect`, waiting up to 11 minutes; only the answer to the latest Read, for the link
still in the field, is kept). `install/review-card.js` shows what it holds and starts `game_install` (with `holder` for a
game already installed from the same source: `Update`, or `Installed` at that very commit; from another source the
`ALREADY_HAVE` sentence, both buttons disabled; a link that moved since it was read disables both until Read). Every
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

**Tabs:** none.

**Gateway events:** hears `plugin.hermretro.job` and `plugin.hermretro.updates` (`install/use-jobs.js` `watchJobs`,
the page's `register`).

**Events:** emits `games.coverRequested` `{ game, prompt }` when Make cover art (or Finish card) is picked, and
`games.chatPromptRequested` `{ game, prompt }` (through `openGameChat`, `#app/chat-insert.js`) for Install on Chromatic,
Fix in chat, Build in chat and Build & play, so Build can draft the message in the game's own Build conversation. The Games page navigates to the selected game or to the New Game form. Listens to none.

**Slots:** declares `games.cardMenu`: extra items at the end of a game's arrow menu, props
`{ ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }` (return `item(...)`; starts empty).
Contributes `InstallButton` to `emulator.barActions` (Install on Chromatic in the Emulator page's bar).

**Exposes** (`index.js`): `GAME_STATES`, `gameMeta`, `StateTag`.

**Uses from other pages:** none.

**Tests:** Downloaded in `tests/page/page-games-install.test.mjs` (every state with its labels, the late Read reply,
jobs, the choice, the lost answer), `tests/page/page-games-install-reload.test.mjs` (a reload during an install) and
`tests/page/page-games-install-studio.test.mjs` (the studio profile only). The Games card is covered in two files: `tests/page/page-games.test.mjs` (the cards' states, the split
Play/Fix button, the arrow menu with its contributed items, and New Game navigation) and
`tests/page/page-games-cover-art.test.mjs` (the card's cover art, display title, tagline and genres, and Make cover art for a game without a card);
`tests/page/registry.test.mjs` (its events and slots); `tests/page/install-prompt.test.mjs` (`installPrompt`).

## Adding a tab here

Make a folder `page/pages/games/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/games/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
`.agents/skills/hermretro-dev-page/references/adding.md`, "Adding to the page".
