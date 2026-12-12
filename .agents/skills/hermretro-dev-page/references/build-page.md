# The Build page

## Build: one game, one conversation

The Build page drives an ordinary Hermes session itself instead of sending prompts to the chat:
this game's conversation, where the game also plays, with the trimmed New Game screen (idea box and the
**Build it** and **Plan first** choices). There is no games rail (user picked mockup B to give the chat room beside
Hermes's own sidebar): the title in the header is the game switcher. Its menu (user picked mockups
A1 + A2 + E) lists New game, Edit a game, then "Editing now": New Game conversations still being set
up and the games that have a conversation (plus the game just picked, until its first message makes
one), each with its screen, status (working, needs your answer, new reply) and Ctrl+1…9 (Hermes binds
no Ctrl+digit). Edit a game swaps the menu for a searchable list of the other library games, with a
footer naming the ones already open; picking one opens it with a blank conversation. Right-click (or
the context-menu key / Shift+F10) on a game being edited offers Open in full chat and Stop editing
(Discard for a New Game still being set up); both are off for a conversation in another profile, and
Stop editing / Discard wait while the agent works. Beside the title, other games show as "N needs you"
(yellow, names in the tooltip), else "N working", else a new-reply dot. Arrow keys move through the
menu, Escape closes the right-click menu, then the library list, then the menu. User decisions:

- **One game = one session.** Game sessions are created `hidden` (not in the Hermes sidebar); the
  Build page's game switcher is the way in, and "Open in full chat" (`host.openSession`) shows the same session.
- **New Game** creates a fresh hidden session (without a title; see [gateway calls under Page](#page)), then sends
  the new-game (or planning) prompt. It is pending in the game switcher until the library shows the game it made.
- **A game with no conversation** opens a blank one; the session is created on the first message. The composer waits
  for one creation and binding at a time and keeps the message and attachments if either is refused.
- **Stop editing** unbinds the game (`build` `unbind`) and un-hides its session (`session.set_hidden
  {hidden: false}`), so the old conversation shows up in the Hermes sidebar instead of being lost. The
  game goes back under Edit a game; editing it again starts a new conversation.
- **Guards (broker, `guard_selection`):** a library game is opened and edited only from its own conversation. A
  game's conversation that tries to create a project or select a different one is refused
  (`ONE_GAME_PER_CONVERSATION`, "start a new game from Build"). Any other chat selecting a library game, or a project
  inside a game's folder, is refused (`GAME_CHAT_ONLY`), whether or not the game has a conversation yet: the user
  opens it on the Build page, which gives it one. Such a chat may still make a new project or open one the library
  does not have, and becomes that game's conversation in the same locked step that registers it (`upsert(claim=…)`,
  from the broker's `observe`); one that lost that race to another chat has its worker closed again
  (`confirm_selection`). Paths are read as the engine reads them (`catalog.ownership.engine_path`: `..` first, then links), and
  the game is the deepest library folder holding the path. Every call that changes or runs a project
  (`guard_ownership`) is refused unless the open project is this chat's own game, so a chat that stopped editing a
  game (or whose worker restarted) cannot keep changing it, and a path argument (`WRITE_PATH_KEYS`) into a game inside
  this one is refused (`INSIDE_ANOTHER_GAME`). A New Game
  conversation creates its project and opens no project (`NEW_GAME_ONLY`): what it opened would stay selected after
  its new project claims it; nor does it name one in the card, present or report tools. Hermes's file tools follow
  the same rule (the library's `pre_tool_call`). No chat creates a project inside another game's folder, a library game's or any folder
  holding a `.gbsproj` (`INSIDE_ANOTHER_GAME`; the same folder is the engine's `PROJECT_ALREADY_EXISTS`, so a
  default name still moves to the next number). Selector paths are read as the engine reads them (trimmed; relative
  only against an open project). A game's conversation that has another project open is moved back to its game, and
  runs nothing while its worker cannot switch (`select_bound_game`). A game's
  conversation whose game folder is gone is told so (`GAME_FOLDER_MISSING`); the warning applies to
  chats in every profile, since the rule is about the game.
  Start fresh is out for now.
- **Auto-select:** the first read, write or runtime call of a game's conversation selects its game
  (`select_bound_game`) and the result's `notice` says so. A failed attempt is not repeated for the
  same worker; a failed status sync after a good select still records the selection.
- **Per-turn context:** a `pre_llm_call` hook tells a game's conversation which game it is, and a New
  Game conversation how to start (name, Plan it first, and in C when Custom games was on as it started). The page
  therefore sends the user's own words.

### Binding (`games.json`)

`games[id].session = {storedId, profile, createdAt, aliases}` (aliases: live session ids after
compression rotates them, noted on each compaction and engine tool call) and `pending[storedId] = {storedId, profile, name,
plan, createdAt, aliases, stages?}` (`stages`: a Plan first conversation's planning session, which moves to its game; New Game conversations whose project does not exist yet; the newest `games.MAX_PENDING` are kept).
The first project a pending conversation creates is bound to it (`observe` → `claim_pending`);
selecting an existing game does not claim it. Unknown top-level keys in `games.json` are kept, since
every hermretro copy shares the file.
The `games` RPC returns `games[].session = {storedId, createdAt, thisProfile, profileName, exists} |
null` and `pending: [{storedId, name, createdAt, exists, stages}]` for this profile (`stages` as the game object's). `exists` is read from
the profile's session database (`null` when unknown).

### `build` RPC

Params name the session `stored`, never `session_id` (the gateway would authorize it as live):
`{action: "start", stored, name?, plan?}` → `{ok, pending}` (`plan: true` is Plan first: the record gets a
planning session); `{action: "plan", game | stored}` → `{ok, plan}` (the session with its cards, or null) and
`{action: "approve", game | stored, stage, review, pick?, rest?}` → `{ok, stages}` (the contract's "Planning
session"; `STALE`, `NO_PICK`, `NO_PLAN`); `{action: "bind", game, stored,
replace?}` → `{ok, game, session}` (`replace` is the stored id of the conversation the page saw was
removed, and the swap happens only while the game is still bound to exactly that one; omit it otherwise);
`{action: "cancel", stored}` → `{ok, cancelled}`; `{action: "unbind", game, stored}` → `{ok, unbound}`
(only when `stored` is the game's current conversation, so a stale page cannot drop a newer one). Failures are `{ok: false, code, error}` with
`code` one of `INVALID` (also for a `replace` that is not a nonempty string, such as `true`), `NO_GAME`,
`BOUND` (the session belongs to another game), `HAS_CONVERSATION` (the game has another session and
`replace` was not set), `STALE` (the game is no longer bound to the conversation `replace` names: another
page replaced or freed it first) and `OTHER_PROFILE` (`replace` never takes another profile's conversation).

### `asset` RPC

`{path, root}` (`path` absolute, or `file://`; `root` the project folder of the game the Build page shows) →
`{ok, path, relative, name, kind, width, height, bytes, modifiedAt, dataUrl, sprite?}` for PNG, GIF, JPEG or WebP up
to `versions.ASSET_MAX_BYTES`, only from that library game's own folder or the plugin's saved frames (symlinks are
resolved first; folders are matched by identity, not spelling). An image of another game, including a game inside
this one's folder (the deepest library folder holding a file owns it, read from the registry's entries), is
`OTHER_GAME`, and so is every game image when `root` is missing or not a library game; the reply then shows the
`MEDIA:` line as inert text (`MessageTextContent` with `media: false, previewOnly: true`), so a reply in one game's
chat never shows another game's files. `sprite = {name, frameWidth,
frameHeight, animSpeed, canvasWidth, canvasHeight, palette, standing: {tiles, flip}, moving: {frames,
flip}}` from the `.gbsres` sidecar and the project: GB Studio stores sprites in four placeholder
greens with `#65ff00` as transparency, so the page paints every sprite thumbnail with `palette` (the
one its first use in a scene is painted with, else the default sprite palette) and draws the frame
that use stands in. The project lookup is cached per game until a settings, palette, scene, actor or
sprite file changes. Failures: `INVALID`, `NOT_IMAGE`, `OUTSIDE` (in no game), `OTHER_GAME`,
`TOO_LARGE`, `MISSING`. With `at` (a reply or report's time, ms) it answers the version the file had then; with
`version` (an id from `asset_info`) that kept version. Every answer carries `versionId` and `earlier`.
When history is unavailable, a readable live file can still be previewed. Requests for a specific kept
version require access to that version.

Versions: the plugin keeps a copy of a game image (up to 40 per file, named by modification time in
ns, identical rewrites skipped, under `<plugin data>/asset-versions/`, filed under the game that owns the
image: a folder that later becomes a game of its own starts with none) when a reply delivers it
(`MEDIA:` line, `post_llm_call`), a step looks at or writes it (`post_tool_call`), a build report names it,
or the page shows it. Replies and reports can still show their images after a later rewrite.

### `asset_info` RPC

`{path, root}` (as for `asset`) → `{ok, path, relative, kind, versions}`, `kind` one of `cover` (the game card's cover),
`sprite`, `background`, `ui`, `frame`, `capture`, `image`; `versions = [{id, at, file, current}]`
oldest first, exactly one `current` when history is available, otherwise empty. A sprite adds
`sprite = {name, id, type, flipLeft, states, canvasWidth, canvasHeight, animSpeed, numTiles, animations: [{slot, name, frames: [[tile]]}]}` (the
first state's animations, named by GB Studio slot: "Walk right"…; a tile is `{x, y, sliceX, sliceY,
flipX, flipY}`, 8×16, `y` up from the canvas bottom) and `palette = {id, name, colors[4]}` (the one
it is painted with in its first scene). Sprites and backgrounds add `usedIn = [{scene, sceneId, as,
count}]` and `scenes` (up to 6): `{id, name, width, height, background, actors: [{name, spriteId,
sprite, x, y, player, canvasWidth, canvasHeight, tiles, flip, palette}]}`, each actor's standing frame
for its facing, the player at the start position of the start scene. Read from the distributed
project files; nothing is compiled.

### `asset_restore` RPC

`{path, root, version}` (`path` and `root` as for `asset`) → `{ok, path, versions}`: puts a kept version back in
place, keeping the one it replaces first. Not for saved frames.
The current file stays in place if the backup or restore record fails to save. The record tells the
next history reader which two versions to keep when an interrupted restore still needs pruning.
Restore answers `CONFLICT` if the engine writer lock is held or the image changes after backup.
When the replacement succeeds but its history cannot be listed, the result is successful
with an empty `versions` list.

### `assets` RPC

`{game}` (a library id) or `{root}` (a library game's folder) → `{ok, root, assets, truncated}`, the
pictures the Build page's @ picker lists: the game card's cover first, then every image under
`assets/sprites`, `assets/backgrounds`, `assets/ui` and `assets/fonts` (symlinks leaving the game are
skipped, and so are a nested game's pictures), at most 400. Each is `{path, relative, name, file, kind, modifiedAt, bytes}`; `name` is the
sidecar's (`.gbsres`) name when there is one, `kind` one of `cover`, `sprite`, `background`, `ui`.
Within each asset folder, paths are sorted by component. `truncated` is true only when an eligible image
was left out. The page loads image data through `asset`. Failure: `NO_GAME`.

### Page

Gateway calls go to the `hermretro` profile ONLY (`studioTarget()` in `app/routing.js`: its route, or the app's
own connection when the app is on that profile). When it is missing or not answering, every Build/chat call
throws `STUDIO_PROFILE_MISSING`, the Build page shows `StudioNeeded` (Repair re-runs `studio_profile` from the
profile the plugin was installed into) and "Use in chat" copies the prompt with a notice; nothing ever runs in
another profile. Gateway calls (on that route, `host.retainProfile` held): `session.create
{hidden: true}` (no title: the canonical gateway treats it as a lookup for an existing session),
`session.resume` (history; `omit_messages` while polling), `prompt.submit`
(with `submission_id`), `session.interrupt`, `clarify.lock` (fallback `request.answer`),
`approval.respond`, and for helpers `subagent.list`, `subagent.interrupt` and `session.transcript` (with
`subagent_id`). The stream is `host.onEvent` filtered by `session_id`, de-duplicated by `seq`
and the delta `offset`. Questions and approvals are server requests the page never receives: while
a tool runs it reads the session's `open_requests` and renders them as cards. A backend without the
`build` RPC (-32601) keeps bindings for the visit only and names the project in the first message.

- **Studio Conversation** keeps the message column and composer aligned at a maximum width of 56rem. The current request is a
  right-aligned bubble, followed by the turn's trace, the agent's closing words and the game result. Every
  turn stays in the conversation as it was, to scroll through (user: "I should just be able to scroll the entire
  thing"): nothing folds an earlier build away. A live correction stays in the request's turn, including work
  that started before it.
- **The trace** (`transcript/worked.js`) is everything a turn did, in the order it happened: every step as its own
  row (its time into the turn, its state, what it did in plain words, the tool's name, its command or detail, the
  pictures it made or looked at, how long it took) and every thought between them, under a thinking bubble and cut
  to its first two lines; a longer one opens and folds by click, Enter or Space. Two kinds of call have
  no row: plumbing (`HIDDEN_STEPS`) and a spawn whose helpers show in the turn's helper group under the trace. In a
  narrow chat (a helper's panel beside it) a step's command or detail takes its own line. While the turn works
  the trace is open from its first row, under a line that names the running step, the step count and the time so
  far. The moment the turn ends it folds into that line (the step count and how long the turn took), which opens
  the same trace again. The reader's own fold or unfold lasts only for the phase it was made in. Beside the folded
  line a small asset stack opens the first picture the turn made (pictures a step only looked at and playtest
  frames do not count).
  A thought is the model's reasoning, kept as a `thought` item (`chat/reducer.js`, `chat/history.js`,
  `chat/thoughts.js`): `reasoning.delta` text while it streams; `reasoning.available` when a response's reasoning
  comes in one piece (Hermes sends it after the response's words, cut to 500 characters, so the thought goes
  before those words); and from a stored assistant row, read as Hermes shows it. The page asks `session.resume`
  for Hermes's display rows (`display_projection`; `display_messages`, matched by `row_id`), where a provider's
  public commentary is taken out of its reasoning: a row's `display_reasoning` is used when there is one (even an
  empty one), else its `reasoning`, `reasoning_content` or the readable text of its `reasoning_details` (the
  reasoning a provider's native record nests too, never its answer text or signature), and a row the display
  rows leave out shows nothing (a gateway that gave no display rows: the stored row itself). `thinking.delta` is a wait notice, never shown. Whether reasoning shows is the
  session's own flag (`/reasoning show|hide`, else the launch's Reasoning Blocks setting,
  `display.show_reasoning`): off, Hermes sends none while a turn runs. A stored session's thoughts come back
  held (kept, not drawn) and the page reads that flag with the resume (`config.get {key: 'show_reasoning',
  session_id}`, `chat/history-answers.js`): they are then drawn or dropped, and stay held while it cannot be read,
  asked for again each time the conversation comes on screen (`settleThoughts`). The resume's history is committed at
  once, so nothing comes between its reply and the session's first events. An idle conversation with nothing on
  screen yet is only not drawn (`unsettled`) for up to 400 ms, until that answer and the snapshots that confirm
  its ROM builds are in, so it is drawn once, as it will stay; each answer is applied as it comes, a late one
  too. A turn that starts meanwhile is drawn at once. A turn without thoughts has a
  trace of steps alone.
  Steps read in plain words from `STEP_WORDS` ("Creating the project", "Built the game");
  Hermes's `tool_call` wrapper is unwrapped live and in history (Hermes splits a batch into one
  `tool_call` per call, so the inner call keeps the outer id, and its result row names only the outer
  id, or no tool at all as the gateway resumes it); a result with `ok: false`, `isError`, an `error`, or the engine's `structuredContent.success: false` (a build that ran and stopped; its first error diagnostic is the reason) marks its step failed, live and in history. Plumbing
  (`tool_describe`, `todo`, `chromatic_build_report`…) is hidden. The words before the first step or thought
  lead the reply above the trace; words with a step, an answer or a thought after them are notes inside it, drawn
  as replies are (Markdown, and their pictures count as the turn's); the words after the last one close the reply
  under it (`turnParts`; a turn that ended on thoughts still closes with the words before them). The trace's
  clock counts from the user's message, the same while the turn runs, once it is done and after reopening. Steps
  keep only small args (`stepArgs`). A report keeps its whole (`normalizeReport`).
  A compact ROM result without an outcome starts as unknown. It is shown as built only if a saved snapshot
  confirms the exact stored result occurrence.
- **Build results.** Each turn that finishes a ROM or web compile gets a build number in conversation order.
  Its result has no box (`transcript/build-card.js`): the game's picture with Play at its corner (the newest
  build only), and beside it the report's title, "Build #n · time", then one line each for what was play-tested,
  failed, not tested and noted, and Details. A narrow chat puts them under the picture. Every other build
  is one line (`line`): its title, "Build #n · time", the same counts and Details, with what its turn edited
  above the line and no Keep or Undo. At the chat's full width a long title is cut short so the rest fits on the
  line; a narrower chat lets the line wrap. A build that didn't
  finish is "Build #n didn't finish" on a red rule, with its diagnostic and "Ask HermRetro to fix it" on the
  latest turn, and no picture; its turn's steps line carries the failed mark.
  Each picture the turn edited (up to three) shows beside what it replaced (Before → After at the turn's start
  and end); when the earlier version is available, the latest turn offers Keep and Undo. Undo restores the
  earlier version and offers to rebuild. A build's new pictures are not on its face: they are in Details, and a
  reply keeps the ones it sent. A turn that only drew (no build) shows what it drew, with its name. Details is a
  plain list on a rule: the report's summary, what was Made (or Changed, when not everything is new) with a
  thumbnail each, then by name the pictures the turn made that the report leaves out (six at most; a picture the
  backend will not give, such as another game's, gets no row), the playtest's frames to replay, then Play-tested, Failed, Not tested, You might notice and Difficulty.
  A build the turn reported or presented with `unfinished` (before it passed its checks) is marked Unfinished
  beside its number; Details gives the reason, why a presented copy is not the current sources and what was not
  verified (`normalizeUnfinished`, `mergeUnfinished` in `chat/report.js`), and Builds ▾ marks it unfinished.
  The newest reply's suggestions (`report.suggestions`) sit under it on the user's side, as dashed bubbles: one
  puts its words in the message box and sends nothing.
  The report's own rows open the original images at the report capture time from its tool result, or the
  recorded tool time for older reports; the rows added after them show each picture as the turn left it (the
  turn may have gone on after its report). Turns without reports list the pictures they made, as they are now. Recorded playtest
  frames can be opened individually or scrubbed and replayed in capture order. Reply media uses the Hermes
  renderer for sound and video. Play opens the real player beneath the reply. Suggestions fill the message box.
- **Header.** The title (game switcher), one status pill (Working · 0:42 / Build #n · up to date /
  Edited since build #n / Build #n didn't finish / No builds yet) and Builds ▾: every build newest
  first, with Show to jump to the build's turn and highlight it. Restore matches a completed build to its
  saved snapshot by reference. Compact result rows use the call ID and exact result timestamp
  confirmed for that reference. The current build offers Restore after the project changes.
  Legacy snapshots without an exact match and before-restore backups appear by date and time,
  including for games without a conversation. Backup rows also show the ID. Confirming a selection
  calls `build_restore` to save the current project and put the earlier files back. A complete restore
  submits a rebuild and opens a conversation when needed. An incomplete restore shows the file
  problem and the ID of the backup users can select in Builds. A failed rebuild submission reports
  that the files were restored. Open in full chat stays in the switcher's right-click menu and the
  stuck status.
- **@ assets.** Typing `@` (at the start or after a space) in the message box, or its @ Asset button,
  lists the game's pictures from the `assets` RPC; what follows filters by name or file, ↑/↓ and
  Enter/Tab pick, Esc closes. The pick leaves the text and is attached as an `@name` chip (sent as
  "About <path>:" like any attachment); the user's bubble shows it as `@name`.
- **New Game** keeps its two choices over a game the page draws behind them: the Nous Girl plays a
  Game Boy Color style level by herself, behind the frosted message box and choices, which take no
  part in it (the `platformer` background, `page/backgrounds/`, described in its README).
  Under the form, the games being worked on (those with a Build conversation, and New Game chats
  still being set up) stand as cartridges on the level's floor: waiting for an answer first, then the
  newest; each opens its chat, and a last "+N · All games" tile opens the games menu
  (`page/pages/build/cart-shelf.js`). The shelf hides in a short window; the level only keeps the
  ground under it flat.
- **Assets as they land.** Images a step made or looked at (`image_path`, result images,
  `assetPath`/`outputPath`, each `imported` asset of a several-asset `asset_import`, `vision_analyze`'s
  `image_url`; project-relative paths joined to the
  game's root) show as thumbnails on the step's row. Sprite sheets show one frame. An image line in a reply
  (`MEDIA:<image>`) is drawn by the page too, at the version the reply delivered. Images come from the
  `asset` RPC, four at a time. Completed results are cached per game, path and version, up to 200 entries and
  32 MiB of estimated payload storage. A sprite's decoded sheet is kept with its cached result (a `WeakMap` in
  `assets/images.js`), so it is drawn at once when it comes back and goes when the result does. Mounted views can keep an evicted result, and queued loads with no
  remaining views are dropped. The Build page provides its game's project folder
  (`AssetGame` in `page/pages/build/assets/cache.js`: the game's, else the one the conversation's first step made),
  and every `asset`, `asset_info` and `asset_restore` call sends it as `root`. A file put back (a build card's Undo)
  goes through `forgetAsset(path, answer.path)`: every picture of that file on screen loads it
  again, whichever spelling of its path it asked for.
- **The art popup** (approved mockup `chromatic-studio-mockups/art-final`). A click on any picture, or on a
  piece of the Plan mode Art card, opens one centred box over the page body below the header (the chat and the
  plan panel). On the left, the game's pieces (the `assets` RPC) under Sprites, Backgrounds and Interface, after
  This turn when the turn's pictures include others (covers, playtest frames); the open sprite unfolds its states
  (an animation per direction becomes one state, with Right/Left/Up/Down beside the views), each with its first
  frame. A row or background choice holds its picture only while near view; a popup narrower than 640 px hides the list and the key hints and
  offers the states beside the views. The kind picks the views: a sprite Alone (animated at the game's `animSpeed` in its in-game palette, with
  play/pause, frame steps, a scrubber and ½×/1×/2×) · On a background (the first 160×144 of a project background,
  picked in a strip, offered only when the game has one) · In game, a background Image · In game, a cover Image ·
  In game (scenes picked by position). Each view starts at Fit (the biggest whole zoom); then steps, wheel zoom,
  drag to pan, arrows to the previous and next piece.
  The bar under it saves a note on the piece while a Plan review shows the Art card, from any opener (`Save note`,
  into the session's notes; empty removes it), or asks for a change elsewhere (`Send`, into the conversation naming
  the image; disabled while the agent works). Either works only on the current version (the `asset_info` entry
  matching the shown `versionId` with `current`, `viewer/current-version.js`). A live image whose numeric `versionId`
  is higher than the current entry's counts too: a rewrite with identical bytes keeps the last kept copy marked
  current under its older id, while the live file answers with its new modification time. An earlier version, a
  file that is gone or metadata still loading leave the box and N disabled. Every turn that ends asks for the
  metadata again (an answer from before it no longer counts) and draws In game's scene pictures afresh. The popup
  stays open, shows the agent working on that picture, and when the turn ends the new version is fetched and shown
  in the stage, the list and behind a sprite. A piece opened at an earlier version keeps it until a change to it
  ends while the popup is open. Keys: ↑/↓ pieces, ←/→ frames (or pieces), Space, +/−, B, N, Esc (the hints show
  those that apply).
- **The Art card** (approved mockups N1 + N2, `chromatic-studio-mockups/art-many`, `page/pages/build/plan/art-card.js`).
  Plan mode's art review: a rail of All, Sprites, Backgrounds, Interface, New (changed since the user's last
  message, by the `assets` list's `modifiedAt`) and Noted (a Plan note on it), each with its count, and beside it the
  pieces, scrolling inside a card of fixed height so dozens of pieces never stretch the transcript. A sprite is one
  row of its animations (the popup's states, each playing its first direction), its `asset_info` read only once the
  row comes near view; a sprite without any is one tile. Backgrounds and Interface are tiles, each holding its picture
  only while near view. A card scrolled away in the chat drops its pictures and stops its animations, keeping its
  place in the list; a new category starts at the top, and one left empty (the last note removed) goes back to All. All, New and Noted show each kind under its name. A tile opens the art popup on its piece,
  an animation on that state (`OpenAsset`'s request takes `state`, a state's name). Below 520 px the rail is a row
  above the pieces.
- **The game, in the conversation** (user: "for now it should only ever show up when the agent has
  finished and the user can play test the game"). Beside the newest build's result the game rests as its
  picture, its own screen (never one of the turn's playtest frames, which may show another copy than the one
  Play opens), with Play at the corner (`player/play-card.js`; dimmed, with "The playable copy is not ready
  yet", when it is not). Play opens the real player under the result (no third column; a game built outside the
  conversation gets the same picture). It opens by itself when the agent presented the game that turn
  (`chromatic_present_game` from a Build conversation opens no tab beside the chat; its note shows under the
  build's number, beside the picture of a turn that only presented, and on the player). While the agent works
  there is no picture, the build's line says "Playable again when HermRetro finishes", and the game comes back
  when it is done.
  It takes the live player from the Emulator page (a tab beside the chat keeps it
  and offers "Bring it here"); keys reach the game only after a click in it. The player
  (`page/pages/build/player/`, user-approved mockup `chromatic-studio-mockups/inline-player/inline-player-final.html`):
  - **Free play** opens by default. The toolbar shows the game and build, Chromatic, Annotate, sound,
    pause, screenshot, full screen and close. More holds the whole-number scales (Fit, 2×, 3×, 4×),
    Ask HermRetro, restart and record. The PC controls beside the game wrap below on small screens.
    They pair the game card's action labels with the keys from `shared/player/keys.js`.
  - **Playtest** opens one question at a time. Failed, untested and review items and earlier reports
    come first. All checks includes the agent's passed checks. The player can skip, pick or write a
    reply, attach a frame and pinpoint a pixel on it. Report issue also works without a build report.
    Review allows edits and removals. Send feedback submits one message in the game's chat, keeping
    the composer draft. Only accepted answers update the last 12 builds of local check history.
    Unsent drafts stay in memory for up to six player sessions. Settings can open Playtest by default.
  - **Annotate**: the engine's own annotation (frozen frame, `hitTest` snapping to sprites, sprite groups
    and tiles, names and hardware metadata, live palette preview through its controls) with our UI:
    numbered boxes in the frame, the panel lists each mark with a close-up, its colours (recolour preview)
    and a note; Add to message attaches the frame and one chip per mark (close-up and hardware details
    for the agent), not sent. Esc or Cancel leaves it.
  - Ask HermRetro attaches the current frame to the message box, not sent.
- **Helpers** (approved mockups A1-A4, `chromatic-studio-mockups/subagents`). A turn's `delegate_task`
  spawns are one group row (faces: each its provider's logo, "N helpers", "2 working · 1 finished", time) opening to a row per helper (title,
  one live line, Working / Finished / Failed / Stopped, time, a hover card); "Waiting on N helpers" with Stop
  (`subagent.interrupt`, one per helper) while the agent waits; settled groups fade. A helper opens its own chat in
  a column beside the Build chat (no Steer), its width dragged from its left edge and remembered. Live from the parent session's `subagent.*` events, the `subagent.list`
  roster when a stored spawn may still run, else from the spawn's result and the gateway's completion message
  (`display_kind: async_delegation_complete`, also `message.start`'s `display_kind`; a row without one only by
  Hermes's own completion text), which is a "Helper finished" row and never a queued user message. While the turn
  waits on its helpers, their events count as its progress. Nothing known beyond the call's arguments (an older Hermes): today's step
  row. Its parts: [Helpers](../../../../page/pages/build/README.md#helpers).
- **Honest status** above the message box while a turn runs: "HermRetro is <step>" (or thinking,
  writing, tidying up the conversation) with "last update Ns ago"; after 45 s of quiet it says
  nothing new has come in (normal for builds); after 3 min (10 for builds and installs) "has been
  quiet for N minutes, may be stuck" with Open full chat and Stop; "waiting for your answer";
  "Reconnecting…" after three failed polls. The game switcher shows a spinner, "Needs
  your answer" or a new-reply dot per game.
- **Questions** are asked in the message box: while one is open the box is the question (the oldest
  first), its choices a numbered list (number keys pick), "(Recommended)" shown as a grey Suggested, an
  own-answer field, Send answer once every question has one, and Stop while the agent works. Answered,
  they become a step with the answers as chips. Approvals take the box the same way, with their choices.
- **Sending while it works** follows Hermes's `display.busy_input_mode`: a redirected message joins
  the turn; a `queued` one waits under the conversation ("Queued · HermRetro reads this when it
  finishes") until its `message.start`. Only a message sent behind a running (or lost) turn moves
  there: the gateway also answers `queued` for a first message that starts at once. Messages Hermes
  still holds when a conversation opens (`pending` rows with status `queued`) show the same way.
  Stop interrupts; a stopped reply says so and offers Carry on.
  A failed build offers "Ask HermRetro to fix it"; a failed send offers Try again.
- **A lost turn** (the gateway restarted mid-turn; `pending` row with status `unknown`, from
  `session.resume` or a `session.info` event) pauses the conversation: Hermes runs nothing after it.
  The page drops the working state and shows "HermRetro stopped partway through" with Continue, which
  calls `prompt.resolve_unknown {session_id, admission_id}` per lost turn (the app's client adds the
  generation it learned from the snapshot; the lost turn is not re-run). Waiting messages then run;
  with none, Continue sends "Continue where you left off" (shown as "Continue"). A message sent while
  paused waits ("Waiting · sent when you continue").
- **Provider marks** (the owner: "it needs to be their official icons"): the button, the rail and each model row
  show the provider's official logo from `art/providers/` (taken only from the company's own site, brand kit or
  GitHub organisation; the source of each is beside its brand in `page/shared/art/providers/index.js`), in the
  brand's version for the theme on screen (the SDK's `useTheme`). The logos are not in the bundle: `useProviderLogo`
  (`page/app/art.js`) reads them from the `page_art` answer, asked once per session. A provider without one (custom
  endpoints, Mixture of Agents, ones Hermes adds later), and every provider until that answer arrives or when it
  fails, shows its first letter, two when another provider starts the same. A new Hermes provider gets its brand
  added to that index and its files to `art/providers/`. `tests/page/page-build-logos.test.mjs` checks
  representative aliases, theme variants and the letter fallback.
- **Model and effort** (user picked mockup C, "one button, one panel"; its panel redrawn after the user's
  reference, round 2 direction F1): one button under the message box, "<mark> Claude Opus 5.5 · High". Its
  560 px panel (narrower, with shorter words, where the window or the box that scrolls the composer is narrower)
  has a rail on the left (Starred, one mark per `authenticated` provider with models from `model.options`, name on
  hover; + opens Settings > Providers), the models in the
  middle (search covers every provider and groups matches under each provider's name; ids shown as names:
  `claude-opus-5-5[1m]` → "Claude Opus 5.5" + 1M tag; a star on each row, kept in the page's storage as
  `buildModelStars` because Hermes's own starred list is not open to plugins), Effort as a list on the right (Off
  only when the model can disable reasoning; Minimal, Low, Medium, High, X-high, Max; what the level is for under
  it), and a bar along the bottom. The bar has Standard / Fast only on the tab of the model in use, when that is a
  ChatGPT or Codex Subscription (`openai-codex`) or OpenAI API (`openai-api`) model whose `capabilities` list `fast`
  (not on other providers' tabs, Starred or a search); Fast shows as a bolt on the button and is sent as
  `config.set {key: 'fast', value: 'fast'|'normal'}` (read back from `session.info.fast`); picking a model without
  fast mode sets it back to normal, because Hermes's priority tier would also turn on another provider's own fast
  mode. Changes are per conversation, never the profile default:
  `config.set {session_id, key: 'model', value: '<model> --provider <slug> --session'}` and
  `{key: 'reasoning', value}`; the app's client turns both into `session.mutate` on the canonical
  gateway (a raw `config.set` model is refused there with `use_session_mutation_model`). The current
  values come from `info` of `session.create`/`session.resume` and `session.info` events. A pick made
  while HermRetro works is held ("next message", and the bar says so) and applied when the turn ends. A model that asks
  first (`confirm_required`) shows its message in the panel with Use it (`confirm_expensive_model`).
  A provider that is no longer connected shows on the button. New Game and a game with no conversation
  use the same model/provider pair for the draft chip and `session.create`: a saved pick (`buildModel`) wins,
  else use the studio default returned by `model.options` if both values are known. Clicking the displayed default
  saves it as a pick. Creation passes the chosen `reasoning_effort` and the draft's `fast` choice for a ChatGPT or
  Codex Subscription or OpenAI API model. The first message is not bound or sent if the returned session already
  has history or does not confirm the model and provider sent with the request.
  Every Build read of `model.options` uses `catalogRead` (`#app/models/catalog.js`), the Build page's kept per gateway
  and conversation, and a read for a gateway the app has left is cancelled, not sent to the one it is on
  (`#app/models/options.js`). Hermes answers from a model list
  older than an hour without the models only a fresh read of the account may list (GPT-6.2, Astra) and reads the
  account again behind that answer. So each answer is asked again once, five seconds later, and until that second
  answer a provider keeps the models its last answer listed; a first read under a key keeps those of the last
  answer its gateway settled on (each page names the gateway its request goes to by its connection id, so they
  share it; a read another one replaced settles nothing). That answer is saved in the page's storage
  (`modelCatalogs`: each provider's models and their capabilities, for the last four gateways, bound by the Build
  page's `register`; a provider that lists only some of its models adds to what was saved), so the first read after
  the app starts keeps them too. A read asked sooner is not the second answer; a second
  answer that leaves out models the first listed is asked once more; an answer from another gateway keeps
  nothing; a row that keeps models though its answer listed only some of them (`total_models` over the list's
  length) is marked `partial`; a failed read is not asked again.
  During setup the studio may first appear after the installing profile. The picker reads the confirmed studio
  route directly, checks its setup session and asks again after five seconds. This keeps earlier account lists
  out of a new import. A restricted New Game requires an authenticated model from its selected providers.
  A reply names its model when it differs from the message before.
- **Tool steps** in `transcript/step-words.js` use `#app/tool-words.js` for backend tool labels and hidden steps.
  Change `Tool.step_words` on the declaration and rebuild. The transcript owns the engine and Hermes labels.
- **Smoothness:** text events are applied once per frame; turns are memoised (only the live one
  re-renders); 40 turns at a time with "Show earlier messages" keeping the reading position; the view
  follows the end unless the user scrolled up (then a "Latest" button). A turn far from the view asks for none
  of its pictures until it comes near (`transcript/near-view.js`, `AssetHold` in `assets/cache.js`), so the ones
  on screen are not queued behind them; and when something above what is being read grows (a picture loads,
  in an earlier turn or higher in the same one), the conversation scrolls by as much, so it stays where it is
  (`noteReading` in `transcript/transcript.js`: the first part of the turn that starts in the view, else the
  part that crosses its top; never one under the view). Measured with a 200-turn
  conversation: streaming holds 60 fps with no long tasks. `prefers-reduced-motion` stops every
  animation.
- Events carry `replay_epoch`: a new epoch (gateway restart) resets the `seq` watermark. A
  `session.replay_gap`, or a submit that finds no session, re-attaches and reloads the transcript.
- `open_requests` is polled for the whole turn (a plugin approval gate asks before `tool.start`) and
  stops when the snapshot says `running: false`. Cards are keyed by request id, so the event and the
  poll make one card; `*.settled` marks it answered. An `error` frame ends the turn.
- A conversation is "removed" only on a definite not-found (4007) or `exists: false`; other open
  failures offer Try again. A game whose conversation is in another profile says so and is not
  replaced from here. A New Game that never made a project can be discarded (`cancel`); a failed
  start cancels itself. A remembered selection that no longer exists falls back to New game.
