# Build

**Shows:** one game, one conversation with the agent (`build-page.js`): the game switcher in the header, the
transcript (`transcript/`), the message box (`composer/`), the game playing inside the reply (`player/`), the
art popup (`viewer/`), the image cache (`assets/`) and the `platformer` background behind New Game (`page/backgrounds/platformer/`, shown with `jsx(Background, { id: 'platformer' })`) with the shelf of games being worked on standing on its floor (`cart-shelf.js`) and the form as frosted glass over it (`new-game-glass.css.js`). `chat/` holds the conversations, the gateway events
and the actions. While the hermretro profile is missing it shows `studio-needed.js` instead (the choice is the page's
`Page`, `build-entry.js`). Descriptor: `index.js` (padding `build`, no footer, its stylesheet last). Its games are the `games` RPC's game
objects ([the game object](../../../.agents/skills/hermretro-dev-architecture/references/game-data.md#the-game-object)). A game's conversation is
`BUILD_CHATS.get()[game.session.storedId]` (`chat/store.js`, inside this page); its `busy` is true while a turn runs.
If the library read fails, the page shows the error and keeps the current selection (`selection.js`) and any cached
games or conversations. The page also keeps a selected game listed as unavailable by the shelf. A successful
read confirming removal returns the page to New Game.

`player/use-inline-player.js` opens the player when the selected game has a new presentation and its
conversation is idle. A New Game conversation can receive its first presentation before the library lists
its game. The shell keeps pending presentations and the open or closed player choice through a backend
reconnect. Switching games closes the player and skips earlier presentations, including delayed lookup
results. Build keeps the current game visible while the backend timestamps the switch, then compares both
live and saved presentations with that time. A new conversation keeps its own presentations through
acknowledgement and project binding, including when the time lookup fails. Leaving Build ends the visit.
The transcript and empty conversation each place the player in their own layout.

**Tabs:** none (its areas are subfolders, not tabs).

**Events:** emits none. Listens to `games.coverRequested` (queues the cover draft in the game's message box,
not sent) and `emulator.presented` (plays the presented game in its conversation). The Games cover action separately opens the game
with `shell.go('build', game.id)`.

**Slots:** declares none, contributes none.

**Exposes** (`index.js`): `isBuildSession(runtimeId)` and `buildShowing()`, for the Emulator page's tab beside the chat.
(Tool-result helpers `toolResultObject` and `unwrapCalls` live in `#app/tool-results.js`.)

**Starts with the plugin** (`register`): `watchBuildChats(ctx)`, the gateway listeners that keep a conversation
streaming while the page is closed, and `restoreNewGameDraft(ctx)`, the New Game box's kept draft.
Replacing the listeners preserves queued tokens, open-request checks and the retained profile connection.
Final disposal cancels queued renders and prompt timers and releases each connection, including handles
still being acquired. Replies from those checks cannot update the chat, apply held model choices or
restart polling after disposal. Disposal also detaches live sessions and invalidates pending opens.
Selecting a conversation again retains its current studio route and reloads the transcript. A failed
submission stays available for retry with its attachments. Only an attached running turn can show
prompt controls, and a fresh check restores questions and approvals that are still open.
`transcript/step-words.js` reads backend tool labels and hidden steps from `#app/tool-words.js`. Change
`Tool.step_words` on the backend declaration and run `node tools/bundle/bundle.mjs` to update it.

Build and Benchmark share `ModelBrowser`, starred models, provider logos and the model catalog in `page/app/models/`.
The Benchmark page also draws a run's chat with the chat's own parts (`historyItems`, whose steps keep `sent`, `returned`
and `call`; `deriveTurns`, `turnParts`, `Worked`, `TraceRow`, `Said`, `StepRow`, `AgentText`) and switches its readings
with `radioProps` from `#shared/ui/arrow-keys.js`.

**Shared modules** `#app/games/cartridge.js` and `#app/games/model.js` (game states, and the `Cartridge` of the New Game shelf), `#app/setup/index.js` (creating the studio
profile).

**Kept while the page lives** (in memory, `#shared/ui/kept-state.js` and `transcript/reading-place.js`): each
conversation's unsent draft and attachments (they never follow into another conversation), the traces its reader
opened or folded, and the turn that was at the top of their view when they left it anywhere but its end. A stored conversation not attached yet shows "Opening the conversation…" from its first frame. A
turn's key is its place among the turns (`deriveTurns`). A trace that opens or closes in view moves
(`transcript/fold-body.js`); one already there when its turn is drawn does not.

**Page state** (`shell.ctx.storage`, [Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page)): `buildSelected`, `buildModel` (the model, effort and Fast new chats start on, shared live with the OPTIONS menu's Game tab through `useDraftPick`), `buildModelStars`, `buildNewGame` (the New Game draft), `buildStartWith` (`build` or `plan`, how New Game starts, set in the Game tab), `modelCatalogs` (the models each gateway last settled on, the Benchmark page's too), `inlinePlayer` (read and changed live by the OPTIONS menu's Player tab too, through `usePlayerPrefs`) and `playtest`.

**Tests:** `tests/page/page-build.test.mjs` (New Game and the streamed conversation),
`tests/page/page-build-transcript-media.test.mjs` (a turn's trace, build results, pictures, suggestions and mentions),
`tests/page/build-trace.test.mjs` (thoughts from the stream and from a stored session, and what a turn's trace holds),
`tests/page/build-thought.test.mjs` (a thought's two lines and its fold),
`tests/page/page-build-inline-player.test.mjs` (playing builds and keyboard focus),
`tests/page/page-build-feedback.test.mjs` (guided feedback, game controls and frame pins),
`tests/page/page-build-player-switching.test.mjs` (game switches and delayed presentations),
`tests/page/page-build-player-presentation.test.mjs` (first presentations, binding, and reconnects),
`tests/page/page-build-interrupted-conversations.test.mjs` (removed conversations and lost turns),
`tests/page/page-build-model-picker.test.mjs` (model and effort picks, plus questions in other games),
`tests/page/page-build-builds.test.mjs` (the Builds menu),
`tests/page/page-build-history-restore.test.mjs` (exact and dated restores), `tests/page/page-build-saved-snapshot.test.mjs` (legacy snapshots for an unbound game),
`tests/page/page-build-restore.test.mjs` (a build card's Undo redraws the file's pictures),
`tests/page/page-build-viewer.test.mjs` (the art popup: its pieces, a sprite's states, views and keys, focus),
`tests/page/page-build-viewer-change.test.mjs` (asking for a change from the art popup),
`tests/page/page-build-art-card.test.mjs` (the Plan mode Art card: its rail, New, Noted, a sprite's animations, opening the popup),
`tests/page/page-build-speed.test.mjs` (the model panel's rail, stars and Standard / Fast),
`tests/page/build-model-catalog.test.mjs` (the read of `model.options`: asked again, twice when the second answer leaves out models, the models kept until then, and what is saved of a settled answer),
`tests/page/page-build-model-gateway.test.mjs` (New Game's models follow the gateway the app is on, and a read for the one it left is not sent),
`tests/page/page-build-model-routing.test.mjs` (fresh sessions and the picked route),
`tests/page/build-player.test.mjs`, `tests/page/registry.test.mjs` (its listeners), `tests/page/platformer-run.test.mjs`
(the New Game form over the platformer),
`tests/page/page-build-shelf.test.mjs` and `tests/page/cart-shelf.test.mjs` (the New Game shelf),
`tests/page/page-setup-handoff.test.mjs` and `tests/page/new-game-draft.test.mjs` (the kept draft and the provider
notice), `tests/page/build-helpers.test.mjs`, `tests/page/build-helper-pick.test.mjs` and
`tests/page/page-build-helpers.test.mjs` (helpers, their panel and the completion row).

## Helpers

When the agent hands tasks to helpers (Hermes's `delegate_task` sub-agents), the turn shows one row for all its spawns
instead of their steps (approved mockups A1-A4): their faces (each its provider's logo, `transcript/helpers/helper-provider.js`: the chat's provider for a helper on the chat's model, else the one connected provider offering its model, else its maker by name, else a robot) with status dots, "N helpers", "2 working · 1 finished" and the time,
opening to one row per helper (one helper is just its row) with its title (its goal), one line (what it is doing, its
result once settled), Working / Finished / Failed / Stopped and its time; hovering one shows its card (model, time,
latest output). "Waiting on N helpers" with Stop shows while the agent waits on them; a settled group fades until
hovered. Clicking a helper opens its own chat in a column beside the Build chat (`helper-panel.js`, the `.cs-b`
grid's second column; its left edge drags or arrow-keys its width, kept in the page's storage for every helper and game, between 320 px and what leaves the chat 420 px, a double-click restoring the default: `helper-width.js`): its task, its steps and replies drawn with the chat's own `StepRow` and `AgentText`, Stop and
Back to chat. The gateway's completion message (`display_kind: async_delegation_complete`) opens its turn as a
"Helper finished" row, from history and live, and never waits as a queued message: a row without a kind (a queued
one, an old stored one) is read as one only by Hermes's own completion text, and a queued one's turn says by its kind
what it was.

| Part | Where |
|---|---|
| Helpers per conversation (`chat.helpers`, by subagent id): `subagent.*` events (`HELPER_EVENTS`, in `BUILD_EVENTS`), the `subagent.list` roster, a spawn's result, the completion message | `chat/helpers.js` (pure), folded by `chat/reducer.js` |
| The roster (only when a stored spawn may still run: its step runs, or a task it started has no completion yet), Stop (`subagent.interrupt`), a helper's transcript (`session.transcript` with `subagent_id`) | `chat/helper-actions.js` |
| Which helper's panel is open (`BUILD_HELPER_PANEL`: its subagent id, else its origin: the spawn's delegation id or the gateway's id for its call, its task index and goal). `findHelper` resolves it to one row (the row with that id; else the one row of that origin; else none, and the panel closes), so a reconnect or Hermes trimming older history never shows or stops another helper; the row's highlight, the panel, its Stop and the completion row's opener all use that row | `chat/store.js`, `transcript/helpers/helper-groups.js` |
| A turn's group (each spawn's helpers keyed by its step, oldest spawn first; live state, completions by delegation or unit id, result, refusals; a live helper joins the newest spawn that matches it, by the id a spawn named it with, never a refused task); a spawn nothing is known about keeps its step row | `transcript/helpers/helper-groups.js` |
| The group, row, card, completion row, waiting line and their words | `transcript/helpers/` (`HELPERS_CSS`) |
| The panel, one per helper: its transcript read again every few seconds while it works (a failed read too; only a Hermes without the read stops it), from the start after a reconnect | `helper-panel.js` (`HELPER_PANEL_CSS`) |
| Its replies and steps in runs, drawn as the Build chat draws them | `transcript/work-blocks.js` |

Every one of these calls failing (an older Hermes) leaves today's step row and no panel transcript.

## The art popup

| Part | File |
|---|---|
| The dialog, the piece shown, its views and keys | `viewer/asset-popup.js` (opened through `OpenAsset`, `viewer/open-asset.js`; `build-page.js` draws it over `.cs-b-body`) |
| The pieces and a sprite's states | `viewer/pieces.js`, `viewer/piece-list.js` |
| The stage: zoom, pan, arrows, the working overlay | `viewer/stage.js`, `viewer/stage-viewport.js` |
| Playback, On a background, In game | `viewer/playback-bar.js`, `viewer/on-background.js`, `viewer/in-game.js` |
| The note or change bar, the key hints, the keys | `viewer/note-bar.js`, `viewer/hint-bar.js`, `viewer/popup-keys.js` |

It focuses the dialog on open and returns focus to the opening button on close when the button is still present.
`viewer/in-game.js` requests the background and actor images for the selected scene when its canvas is shown.

## The planning session

A Plan first game (a game or a pending conversation whose row has `stages`) is drawn as a planning session by
`plan/plan-session.js` `usePlanSession`, which `build-page.js` calls once; every other game gets `null` from it and
the usual chat. It reads the session with the `build` RPC's `plan` action (again whenever the turn starts, ends or
gains a step) and approves with its `approve` action, then sends `Approved: <stage> (<pick>).` as the user's message.

| Part | File | Where it goes |
|---|---|---|
| The step track and Show work | `plan/plan-track.js` `PlanTrack` | the header, in place of the status pill |
| The plan panel | `plan/plan-sheet.js` `PlanSheet` | beside the chat (`.cs-b-plan`) |
| The questions, one at a time | `plan/question-form.js` `QuestionForm` | the composer's `ask` (replaces the message box) |
| Approve, Skip the rest and its confirm, Send notes | `plan/review-bar.js` `ReviewBar` | the composer's `review` |
| The stage's card (brief, options, art, tuning; an art piece opens the art popup to note it) | `plan/stage-card.js`, `plan/brief-card.js`, `plan/options-card.js`, `plan/art-card.js` | the end of the transcript (`PlanView.tail`) |
| The Art card: its rail, a sprite's row of animations, a tile | `plan/art-card.js`, `plan/art-rail.js`, `plan/sprite-row.js`, `plan/sprite-set.js`, `plan/state-tile.js`, `plan/art-tile.js` | inside the stage's card |
| The build's progress and the finished card | `plan/build-progress.js` | the end of the transcript |

`PlanView` (`plan/plan-view.js`) is the context the transcript and the player read: `quiet` hides each finished turn's
Worked section until Show work and starts the running turn's folded, `tail` is drawn after the last turn, and `aside` (the first level's tuning) puts
the in-chat player's controls and that card beside a smaller screen. Styles: `plan/plan.css.js` (`.cs-b-pm-*`), the Art card's
`plan/art-card.css.js`.

The Art card (approved mockups N1 + N2, `chromatic-studio-mockups/art-many`) has a rail (All, Sprites, Backgrounds,
Interface, New, Noted, each with its count; New is a piece changed since the user's last message, Noted one with a
Plan note) beside its pieces, which scroll inside a card of fixed height. A sprite is a row of its animations (the
popup's states), playing, read from its `asset_info` only once the row comes near view; Backgrounds and Interface
are tiles. A piece opens the art popup on it, an animation on that state (the open request's `state`).

## The header

`build-page.js` builds the header (`header.cs-b-head`) from these parts (and a Discard button for a game not made yet):

| Part | File | Classes |
|---|---|---|
| The game's title and the game switcher (its menu of games, the library view, the right-click menu, and the "N needs you" / "N working" / new-reply marks for other games) | `switcher.js` `BuildSwitcher` (`switcherEntries` gives its rows) | `.cs-b-sw*`, `.cs-b-ctx`, `.cs-b-needs`, `.cs-b-others`, `.cs-b-otherdot` |
| The status pill (working, up to date, edited since a build, failed, outcome unknown, no builds yet) | `builds-menu.js` `BuildPill` | `.cs-b-pill*` |
| The Builds menu (the conversation's builds, Show and Restore) | `builds-menu.js` `BuildsMenu` | `.cs-b-brow*`, `.cs-b-sw-pop.cs-b-builds` |

Their styles are in `header.css.js` (`HEADER_CSS`; narrow-window and reduced-motion changes in
`build-responsive.css.js`); the header row itself, `.cs-b-head`, is in `transcript/transcript.css.js`.
`build-page.js` is near the size limit (`tests/repo/test_layout.py`: a warning above 400 lines, a failure above 600),
so a new header part goes in its own file in `page/pages/build/`, with a row in the table above.

`snapshotFor` (`build-snapshots.js`) matches ROM builds using the result's `buildRef`. When the compact
transcript omits the result body, it requires the call ID and exact tool-result timestamp confirmed
by the `builds` RPC for the bound conversation. Compact ROM results without that evidence show an
unknown outcome. A raw validation error from a single wrapped tool call is paired with that step by
its outer call ID. Optimistic follow-ups in a running turn share the original request's work and build.
Legacy snapshots that have no exact match and before-restore backups get their own dated Restore rows.
The confirmation restores the chosen snapshot by ID.
`build-restore.js` submits a rebuild after a complete restore. It reports an incomplete restore with
the backup ID and reports a failed rebuild submission separately.

## Adding a tab here

The page has no tabs yet, so its current content becomes the first: a tab `main` labelled Chat whose `Page` is the
page's own (`build-entry.js`; the id `chat` is taken by the conversations folder `chat/`). After that, make a folder `page/pages/build/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/build/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
[Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).
