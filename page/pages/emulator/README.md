# Emulator

**Shows:** ModRetro's real player. The player itself is the shell's (it stays loaded while other pages are
shown); this page's `Page` (`emulator-page.js`) adds the bar above it (`emulator-bar.js`) and the notice, and its `OverPlayer` what lies over the foot of the player's stage without moving it
(`over-player.js`: the rebuilt banner);
the captures strip (`Captures` in `emulator-bar.js`, shown while the bar's captures toggle is open, refetched
every 5 s) lists the `captures` RPC (`backend/library/rpcs.py`, which reads `list_captures` in
`backend/player/captures.py`: the game's `captures/` folder, newest first by `createdAt`);
the descriptor adds the row under it (`beside-chat/row.js`). `beside-chat/` is the emulator tab beside the chat that opens when
the agent presents a game: a tab of the tool panel in Hermes's new layout, where it takes the game once it is on screen,
a column of its own in the classic one. The nav segment carries a live dot while a game is loaded elsewhere (`Badge`).
Padding `flush`, no footer.

**Tabs:** none.

**Events:** emits `emulator.presented` `{ gameId, seq, note, t, fromHistory, sessionId?, conversationId? }` each time
the agent presents a game (`beside-chat/present.js`). The timestamp uses the registry clock. Session IDs let Build
recognize presentations from the conversation it just created. The tab beside the chat also hears `games.removed` (it reads its
game again: a game gone from the library closes the tab, unless the shelf lists it as away; one whose ROM is gone has its
player read again), and a game without its source shows no Ask Hermes in either bar (the demo keeps its own).

**Slots:** declares `emulator.barActions`: buttons in the bar after the keyboard light, for the user's own game
(not the demo), rendered both on the Emulator page and in the emulator tab beside the chat
(`beside-chat/tab.js`). Props `{ ctx, game, hardwareOn }`. Games fills it with Install.

**Starts with the plugin** (`register`): `watchBuilds(ctx)`, which opens the tab beside the chat on a
presentation and refreshes the live beside-chat tab after builds. Both players check their own game through
`game_build_status` and use the shelf for build notifications when an older backend lacks that RPC.

**Uses from other pages:** `#pages/build/index.js` (is a session a Build conversation, which game Build shows,
tool results).

**Tests:** `tests/page/page-emulator.test.mjs` (the Emulator page), `tests/page/page-emulator-side.test.mjs` (the tab beside the chat),
`tests/page/slots.test.mjs` (the slot's props, the same on the Emulator page and beside the chat, and a host recipe
for each place it is drawn); the first two also show Games' Install in each bar.

## When the player stays black

Errors inside the player frame reach the app's developer console as `[Chromatic player] <text>` warnings
(`page/shared/player/bridge.js`, forwarded by `page/frame/sandbox.js`). The stage (`page/app/player/stage.js`)
says what it is waiting for: "Starting the player for <game>…" while the `player` RPC runs, "The player could not
start" with Refresh when that RPC failed, and with Build it in chat when the game has no playable build. If a frame
loads but stays black, compare the game's `web.buildId` or `web.sha256` (`game_build_status`) with `buildId` or
`romSha256` (`player`). When they differ after a successful status check, the bar offers "Load the new build"
(`emulator-bar.js`). More in
[Common symptoms](../../../.agents/skills/hermretro-dev-debugging/references/debugging.md#common-symptoms).

## Adding a tab here

Make a folder `page/pages/emulator/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/emulator/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
[Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).
