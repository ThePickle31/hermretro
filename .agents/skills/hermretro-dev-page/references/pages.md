# The pages

This file is the shared contract between the
page (`page/`, bundled into `desktop/plugin.js`) and the backend (`backend/`). Both halves must match it exactly.

## Pages (one segmented control in the header, always in the same place)

The **HermRetro** entry in the Hermes Desktop sidebar opens `/hermretro`.

`Build · Games · Emulator`, and `Benchmark` after them while its flag is on (`page/pages/benchmark/README.md`). Chromatic and Guide are not designed yet: do not add them. The page opens on
Build, or on the page the user last chose (a remembered page that no longer exists opens Build).

| Page | Design (details below) |
|---|---|
| Build | Game conversations and New Game |
| Games | **Shelf**, layout "A1 · split Play" |
| Emulator | ModRetro's **real player**, always: the game picked on the Games page, else the demo cartridge |

At its end, the header shows an update chip (`page/app/update/`) only
while a newer hermretro exists, while an update runs, or just after one. A newer version is one Hermes's own daily
check found (`plugins.manage list` in the profile named by status `plugin.installed_in`) or a published release newer
than the installed version (the `releases` RPC, GitHub's releases with each one's New and Fixed notes, asked every
30 minutes; not for a linked checkout, nor for an install Hermes pinned to a commit, `pinned_sha`). Once per version a corner card (`update-card.js`) shows what the new
versions changed, with Later and Update; Later, Escape or a click anywhere else puts it away for that version
(storage `updateLater`: the release and Hermes's update target it was known by) and the chip stays. The chip, and the card's Update, open the full dialog
(`update-dialog.js`, a modal: focus moves in and stays, Escape or a click beside it closes it except while updating),
which runs the update: Hermes's
`plugins.manage update` in that profile (a caution scan or a widened plugin is shown and needs "Install anyway"; a
dangerous verdict is never offered), then the `studio_profile` RPC there, then `plugins.manage toggle` off and on in
the hermretro profile (Hermes reloads only the profile that ran the update), then the app's
`hermesDesktop.reconcileDesktopPlugins` (the call Hermes Market > Plugins makes; not in the plugin SDK, used only when
present) so the app copies and reloads the new page. A storage marker (`update`, with the version it came `from`)
makes the reloaded page open the dialog on the new version and what the releases it brought changed. No update while
something is being built: while a chat in the hermretro profile has a turn under way (`session.active_list` there:
`working`, `waiting`, `streaming` or `starting`; checked every 5 s while an update is ready, and again right before
anything changes) or the page's toolchain install runs, Update waits ("Waiting…", Cancel forgets it) and starts by
itself once nothing is, keeping any yes already given to Hermes; a failed install status refuses it. A turn started while Hermes updates is waited for before
the hermretro profile reloads (only after a successful check: five failed checks in a row stop there); everything that starts
work (Build sends, Continue after a lost turn, New Game, Restore, the toolchain install, removing the tools, setting up
the hermretro profile) checks the update lock in its handler and greys its control out while an update runs
(`app/update/lock.js`); a toolchain install already running is waited for before the reload. A failed profile lookup,
or a hermretro profile the status reports but the app cannot reach, stops the update before anything changes, and a
failed profile-settings step leaves it unfinished. Each yes given to Hermes (caution scan,
widened plugin) is kept for the next try. An update Hermes installed whose later steps failed is remembered
(`updatePending`) and shown as "Finish update", which runs the remaining steps even though Hermes then answers
"unchanged"; it never says "nothing was changed". An update made outside the page (status `restart_needed`: a
terminal, Hermes Market > Plugins) is loaded by itself, once per update, as soon as nothing is being built (a build the live check finds is
retried only on a newer check): the same steps from `studio_profile` on, shown by the chip; the marker is written only
once Hermes runs the new code; a linked checkout is left to the dev loop.

### First-time setup

The shell reads the passive first-run record before opening any page, behind a quiet "Checking HermRetro…" line (no Setup screen, no background). A studio this page already confirmed for the same connection, profile and route revision opens at once on a return to the page, while the record is read again; any other answer replaces it. The shell draws with the newest good status of that connection and profile (whichever chat was focused) while the focused chat's own status is read; actions still wait for their own checks (`canOpenPlayer`). The welcome screen waits for **Setup HermRetro**. While installation runs, the provider picker lists connections by profile and account. Users select providers, confirm individual plugins or sign-ins and then choose the studio model and reasoning level. Settings reopens the same picker for reconnecting or adding providers. The image generation step follows (approved design: mockup rounds `image-setup` and `image-setup-2`, C1–C6): one provider as a card with its model list, **Other providers** opening the rest under **Ready** (Use) and **Needs setup** (Add key, Sign in), Continue and Skip for now. Verification on the studio route opens the ready scene and hands its running platformer to New Game. See `page/app/setup/first-run/` for the flow and settings controls.

### Games

- **Cartridge grid**: the HermRetro cartridge (`art/cart-hermretro.png`, 299×340, dark grey, HERMRETRO on its top plate) with the game's title screen filling the label window (`left 13.38%, top 28.82%, width 73.24%, height 56.76%`, `border-radius 1.5cqw`, no border). The shell sets the picture as `--cs-cart` once the `page_art` answer arrives; until then, or when it fails, only the label is drawn.
- Under each (layout "A1 · split Play", rows line up across the shelf): title (the card's); one line of tagline (failed: the build error in red; none: "No description yet"; description and genres in its tooltip); a status line (coloured dot + Ready / Changed / Build failed / Not built, then "built … ago"; size in its tooltip); one split control.
- Its main half is the next action: Play (→ Emulator page), Build & play when changed since the last build (build prompt into its chat, not sent), Fix in chat when failed, Build in chat when never built.
- Its arrow opens a menu: Play last build (changed only), Install on Chromatic ([Install](player.md#install); disabled with the reason), Check (an install whose outcome is unknown), Open its chat, Make cover art / Finish card (incomplete card only), Show in folder, Delete.
- A game's chat is always its Build conversation: every action that opens one (Open its chat, Fix / Build in chat, Build & play, the player's Ask Hermes, annotations and Build it in chat) calls `openGameChat` (`page/app/chat-insert.js`), which opens the game on Build with any prompt in its message box, not sent. A game without a Build conversation gets a blank one, bound by its first message; no Hermes chat is ever opened for a game. From the emulator tab beside the chat the hermretro page opens on Build.
- A downloaded game without its source (`source` false) has no chat: none of those actions shows for it, on the card, in the players (Ask Hermes, annotate, the stage's Build it in chat) or on Build (it is left out of Build's games; a selection of it falls back to New game). Nor do they for a game whose `source` is not known yet (`chatless` in `page/app/chat-insert.js`: a tab beside the chat before its status). The demo cartridge keeps its Ask Hermes.
- **Delete** asks `Delete <title>?` with the game's choices (`Delete`; for a game downloaded with its source `Game`, `Source`, `Both`), each that cannot run disabled with its short reason (`No trash for this folder` when the trash cannot take it), and Cancel; it runs as a job (`Deleting…`), everything to the system trash (`page/pages/games/delete/`).
- **My games** and **Downloaded**: two sections, each a plain heading over a shelf. My games holds the user's own games (a remix too) and the Blank cartridge; Downloaded the games installed from a link.
- A game showing its title screen rather than a cover gets a small "No cover" tag on the label.
- The hardware state is one chip beside New game ("Chromatic tools on", or the button "Emulator only · Set up my Chromatic"); the full strip stays only on the empty library.
- The label shows the game card's cover art when it has one ([The game card (`game.json` + `cover.png`)](../../hermretro-dev-architecture/references/game-data.md#the-game-card-gamejson--coverpng)), else the captured title screen.
- A game without a complete card offers **Make cover art** (or Finish card) in its menu, which opens that game on Build with the request in its message box, not sent.
- **New game** (header and faded Blank cartridge, or the action in the empty or unreadable library) opens Build's
  New Game form with **Build it** and **Plan first**. Navigation alone does not start a chat.
- The empty library keeps the Chromatic status strip.
- **Downloaded** (`page/pages/games/install/`, `page/pages/games/README.md`): the section below My games, its heading
  always shown (an empty library too), with the `Game link` field and Read, then the downloaded games' cards. A link read shows its review card (cover, title, author,
  version, size, licence, each finding as a line, `Install game` and `Install game + source`, each disabled with its
  blocker, `Contains code` beside the source option, Cancel; for a game already installed from the same source
  `Update` or `Installed`). Installs, updates and go backs are the backend's jobs: the button or the card's tag says
  `Installing…`, `Updating…` or `Going back…` while one runs, and nothing else on that card can be used. A downloaded
  game's card shows `Update available: 0.0.1 → 0.0.2` (plain without both versions) and its menu `Update`,
  `Go back to 0.0.1` (or `Go back`) and `Reinstall`. An edited game's change asks in a dialog, `You edited this
  game`: Keep mine, Take theirs, Keep both.

### Emulator

- ModRetro's **real player** in a `SandboxedFrame`, served by the backend (`player.md`, the `player` RPC), always. It plays only the game picked with Play on the Games page (remembered across visits in `ctx.storage` `emulatorGame`, `page/app/studio-page.js`); a game a chat builds or presents never loads here by itself (presentations open in the tab beside the chat). A picked game waits for a successful library answer, and one no longer in the library is forgotten (a new game later made in its folder has the same id). With none picked it loads the **demo cartridge** (Hello Color; no chip or extra button for it, and no Install). Tests: `tests/page/page-emulator-pick.test.mjs`.
- A failed or missing `player` RPC shows a compact notice with the reason and Refresh above an empty device area (for -32601: reload the plugin, Hermes Market › Plugins).
- Above it a thin bar with only the player's controls: keyboard-focus indicator, Install, Ask Hermes, Captures drawer, Full screen (no game tabs: Play on the Games shelf picks the game).
- Below 700 px of page width the bar stops wrapping, and below 560 px its buttons keep only their icons, each with a tooltip; the header likewise stays one row (tighter segments, the update chip's dot only, and below 600 px no wordmark).
- "Hermes rebuilt <game> · Load the new build" banner when the game's web ROM (`web.sha256`) changed after the frame loaded. It lies over the foot of the player's stage (`over-player.js`, given to `PlayerStage` as its `over`: the page's `OverPlayer` field on the Emulator page, directly in the tab beside the chat), so a game being played never moves or changes size when it comes or goes and the player's own header (Pause, More) stays in reach. The Captures strip, which the user opens, is in the page under the bar.
- A loading frame stays unseen behind "Starting the player for <game>…" until its document reports its player (the bridge's `frame.ready`, for that `frameKey`; the frame shim reports once the handheld's picture is decoded), then fades in and stays shown. A document that never reports is shown after 8 s; a new document in the same frame starts unseen again.
- Under the player: a one-line hint ("Hermes shows your game beside the chat when it is ready for you to try.") and the user's own **Open beside the chat** button ([The emulator beside the chat](player.md#the-emulator-beside-the-chat)).
- Default device finish: the first skin in `player/skins/` (**Hermes Edition · Nous Black**).
