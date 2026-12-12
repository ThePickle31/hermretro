# backend/library

- `games.py` owns the library registry domain operations, backed by `store.py` (`RegistryStore`, locked atomic JSON storage) and `observe.py` (broker call observation). `bindings.py` handles Build conversation
  ownership, session aliases, pending New Game records and the game's linked chat.
- `plan_stages.py` keeps a Plan first game's planning session: the questions asked, the seven review stages and
  the ones approved, the plan panel's lines, the build's tasks, and which tools wait for the user.
  `plan_cards.py` checks each stage's card (the brief, the option pictures, the tuning) and reads the session
  for the page.
- `thumbnails.py` reads title-screen thumbnails and decodes PNG uploads.
- `project.py` handles game IDs, reads project titles, settings, the game's ROM and build files. `descriptors.py` is
  the one rule that names a game's project file. `freshness.py` says whether the playable copy is the current game
  (`export_freshness`; the sources, `source_files`, `source_digest`, `sources_newer_than`); `c_sources.py` lists what
  a C game's build reads, as the engine stages it.
- `shelf.py` assembles shelf entries and the smaller game object used by the emulator.
- `game_card.py` reads and writes `game.json`. `game_cover.py` validates `cover.png` (a byte-identical copy of a PNG
  under `assets/` is refused).
- `layout.py` keeps every game folder in the game layout (below), `organization.py` checks how its `art/` is
  organized, `categories.py` holds its categories; `release.py` says what a publish holds and records.
- `playtest.py` keeps the test plan's checks bound to recorded attempts and the last run's results
  (`.hermretro/playtest.json`), each result tied to its ROM, binding and check words, and the checks a build report
  took on their own evidence (`verified`, tied to the ROM and the check's words); `playtest_run.py` replays them
  on the game's ROM, one `emulator_replay` per check that judges and finishes itself in the engine. `pipeline.py` is
  the gate `chromatic_present_game` and `chromatic_build_report` hold a game to (its ROM the last build of its
  sources, its bound checks and F1 passed on it) and what a build left to replay (`after_build`). `recordings.py`
  says which recordings are kept and prunes the rest once the broker finds the game idle (`prune_recordings`;
  "A game's recordings, pruned" in the contract reference); the tools that read recordings hold its lock.
- `install/installs.py` installs and updates a game from a link (below): `install/install_source.py` (links), `install/install_git.py` (git,
  and a GitHub game's card at a commit), `install/install_check.py` (what a fetched game must be), `cartridge.py` (a ROM a
  Chromatic cartridge can hold), `install/install_steps.py` (the fetch, payload and record steps an install and an update
  share), `install/install_stage.py` (short-lived payloads from inspected links), `install/install_update.py` (an update and a go back,
  in order), `install/install_locks.py` (the id and games locks, and
  the factory reset's pause of them), `install/install_swap.py` (the reservation and the change of a game's folder),
  `install/install_carry.py` (carrying the user's files), `install/install_previous.py` (the previous version kept for Go back),
  `install/install_updates.py` (the update check and its cache), `game_workers.py` (the broker's hold on the game),
  `jobs.py` (the long changes, run beside their RPC) and `install/install_rpcs.py` (the Games page's RPCs for them);
  `studio_rpcs.py` is what those studio-only RPCs share.
- Delete (below): `deletion.py` (what each choice moves to the system trash, and its order), `delete_records.py` (the
  records each choice removes), `delete_chats.py` (the chats it deletes, as Hermes deletes them) and `delete_rpcs.py`
  (`game_delete`).
- Install on Chromatic (below): `flash_rules.py` (which ROM the page may flash), `device_records.py` (the page flash
  records and flash receipts the broker writes, which Delete empties of a deleted game) and `device_rpcs.py` (`device_install`).
- `publish/publish_game.py` publishes a game with its source to GitHub (below): `publish/publish_copy.py` (the private copy it is made
  from and the release's writes), `publish/publish_git.py` (the commit and the atomic push), `publish/publish_github.py` (`gh`: the
  signed-in account, a repository's state), `publish/publish_settle.py` (a push whose outcome was not recorded) and
  `publish/publish_tools.py` (`chromatic_game_publish`).
- `rpcs.py`, `hooks.py` and `tools.py` connect the library to the page and Hermes.

## What it adds

- RPCs (`rpcs.py`): `games`, `game_build_status`, `game_image`, `game_thumb`, `presentations`, `build` (the player/captures/skins RPCs live in `backend/player/rpcs.py`); and, the studio profile only, `game_inspect`, `game_install`, `game_update`, `game_go_back`, `game_updates`, `game_jobs` (`install/install_rpcs.py`), `game_delete` (`delete_rpcs.py`) and `device_install` (`device_rpcs.py`).
- Tools (`tools.py`): `chromatic_present_game`, `chromatic_game_info`, `chromatic_playtest` (in `playtest_tools.py`:
  binds test-plan checks to recordings and replays them through the engine), `chromatic_build_report` (in
  `report_tools.py`, held to the game's test plan and the last playtest run by `report_plan.py` and `plan_checks.py`,
  its finishable run's recording read by `finish_run.py`), `chromatic_plan_ask`, `chromatic_plan_review` and
  `chromatic_plan_progress` (in `stage_tools.py`: a Plan first game's planning session, its questions, its
  current review stage and the build's tasks), `chromatic_game_publish` (in `publish/publish_tools.py`: check and
  push a publish to GitHub, below).
- Hooks (`hooks.py`): `pre_llm_call` — tells a game's Build conversation which game it works on and the rules of its
  kind (`workflow.KIND_RULES`, by `project.written_in_c`), a New Game conversation how to start the kind its pending
  record names (`bindings.NEW_PROJECT`), any other studio chat the kind of game it makes (`make_chat_context`, below:
  C only, since the system prompt's rules are GB Studio's), and a Plan first game's where its planning session is (it
  also notes the user's answer there); `post_compaction` — a conversation that moved into a new session keeps its
  game or New Game record and its kept kind there (`note_alias`), before that session's first turn; `pre_tool_call` — holds a Plan
  first game's tools while its session waits for the user, project creation until the brief is approved and
  the build report until every stage is (`plan_stages.py`), and
  blocks Hermes's `write_file` and `patch` (`file_guard.py`) from writing into a game's `.hermretro/` (wherever a link
  takes it), into a library game's folder from any chat but that game's own conversation, and into a game without its
  source (`ownership.editable`: an install without its source). The game is the deepest library folder holding the
  path, matched by file-system identity (`ownership.py`); `..` is read both by spelling and through links; a patch is
  read with Hermes's V4A grammar, a delete or move by its directory entry. Relative and `~` paths are refused (Hermes
  reads them against the chat's own working folder, which is not plugin API), and so is every write while
  `games.json` cannot be read. A terminal command is not parsed, so a shell command is not checked.
- Events emitted: `library.build_reported` (`game`: the game's id, `None` when the chat has no project; `assets`: the images the card shows, which assets keeps), `library.game_moved` (an installed game's edited copy moved to its own folder, Keep both; `old`, `new`: its library ids), `library.game_deleted` (Delete removed a game or its source; `id`, `root`, `part`). Listens to: none.

## Front door

`backend.library`: `Registry`, `after_build`, `pipeline_state` (where a game stands, as present and the build report judge it; the benchmark's verdict on a run), `publish_preview` (what a push would publish, for its approval prompt), `built_rom_sha256`, `source_digest`, `ROM_STEM`, `canonical_rom`, `plays_game_rom`, `install_record`, `is_installed`, `plays_in_shell`, `rom_only_record`, `verified`, `no_shell_rom`, `build_allowed`, `record_test_build`, `chat_allowed` (whether a game may have a chat), `game_identity`, `game_version`, `GAME_ROMS`, `flash_rules` and `device_records` (the broker's page flash), `folder_lock`, `game_id`, `valid_id`, `cover_path`, `COVER_FILE`, `MAX_COVER_BYTES` and `cover_image` (bytes a caller read itself as a shelf cover's data URL), `MAX_ROM_BYTES`, `project_file`, the one rule for a game's project file of either kind (`game_project_file`, `project_files`, `is_project_file`, `is_project_name`, `descriptors.py`, the engine's own: a `.gbsproj` in any letter case, else a top-level `gbdk.json`, a file or a link, never a folder; the broker selects one only where its real file is in the game's folder), `written_in_c`, `NEW_PROJECT` and `new_game_kind` (a New Game conversation's creators by kind, and the kind its pending record names: the broker's check of a creator), `started_kind` (`bindings.kind_of`: what a game started with the switches read makes, `gbdk` with Custom games on; a New Game's start reads them once through `bindings.kind`, a benchmark batch's with the Benchmark's own), `BUILD_SOURCES` (the `_meta` key of the engine's digest of a C build's sources), `has_web_export`, `web_dir`, `web_export_metadata` (bounded legacy player records), `file_sha256`, `descriptor_name` and `MAX_C_PROJECT_BYTES` (the name a project file's bytes, read by the caller, give the game, within the engine's limit on a `gbdk.json`), `SELECTORS`, `PNG_MAGIC`, and for the factory reset `changes_paused`, `SwapError`, `install_review_bytes`, `clear_install_reviews` and `UPDATE_FILES` (the update cache's files). Studio startup calls `start_install_review_cleanup`. Standard library only (the broker and the player import it). `keep_project`, `kept_from` and `KeepError` (below, Keeping a game made elsewhere).

## Tests

`tests/backend/library/`.

Read-only paths use `host.try_connect` to reach an already running broker. The tests use
`FakeBrokerClient` from `tests/support.py` and guard against starting the broker or invoking the engine.

## games.json

`<hermretro home>/library/games.json` (`paths.library_dir()`, `HERMRETRO_LIBRARY_DIR` overrides; `Registry`), written under `games.lock` and replaced atomically. Unknown top-level keys are kept. Times are Unix seconds (floats). An absent file starts an empty registry. A read or parse failure prevents replacement.

- `version`: `1`.
- `games`: game id (`game_id(root)`: the first 12 hex digits of SHA-1 over the real project path; `valid_id` accepts exactly that) → entry:
  - `id`, `projectRoot` (the real path), `title` (the project file's `name`: the `.gbsproj`'s, or `gbdk.json`'s for a game written in C; else the web export's, else the folder name), `kind` (`gbstudio` with a `.gbsproj`, else `gbdk`: a game written in C, or a folder with neither).
  - `addedAt`: when the library first recorded the game. Never changes.
  - `updatedAt`: the last time the library recorded something about the game: the broker saw it created or selected (`project_create`, `project_create_blank`, `project_select`), built (`rom_build`) or exported (`web_preview` open), or `chromatic_present_game` showed it (`Registry.upsert` and `Registry.present`; each `games` RPC also adds projects the running broker has selected that the library lacks, setting it only for those). Binding a conversation, editing the game card or a thumbnail does not change it. The Games page lists games newest `updatedAt` first: this is what "recent" means. Nothing records when the user opened a game.
  - `chat`: `{conversationId, sessionId, profile}` of the chat that last selected, created (with `select`), built, exported or presented it (the seeded entries carry only `sessionId`).
  - `lastBuild`: the last `rom_build` the broker saw: `{t, ok, rom (path or null), sha256 (or null), error (`games.ERROR_CHARS`, 240, characters at most, or null), sources?}` (`sources`: after a successful build, `freshness.source_digest` of the sources the broker took before it started, kept only when they are the same when it ends; for a game written in C, the digest the engine reports of the files it compiled, `BUILD_SOURCES`, which the broker takes off the result; `pipeline.rom_state` compares it with the current one and never passes a build without it).
    With the live-player preference on, a successful build using the supported stock GB Studio compiler also
    records a private `directPlayer` receipt when its effective settings are supported. It binds the selected
    descriptor, source revision, canonical output and ROM digest to its player config. A fresh direct build takes
    precedence over an older export. Unsupported settings use `web_preview`, which remains available explicitly.
  - `lastWebExport`: `{t, sources}` of the last successful `web_preview` open into the game's own `build/web` (the engine may reuse an export without rewriting it); `sources` is `freshness.source_digest` of the game's sources (`freshness.source_files`) at that moment, which `export_freshness` compares with the current one. When the exporter keeps the compiler's own batteryless-safe ROM, the record also binds that ROM's digest to the source snapshot.
  - `presented`: `{t, note, unfinished?}` of the last `chromatic_present_game` (`note` may be null; `unfinished`: `{request, notVerified[], notCurrent?}` when it was shown before it passed its checks).
  - `initialPlan`: the mode recorded when New Game first bound the project. True for Plan first, false for Build it.
    Kept across conversation changes. An older entry can still carry the mode in its session. For an older
    conversation without a saved mode, Studio looks for planning files written after it was bound and checks
    for activity that predates it.
  - `stages`: a Plan first game's planning session, `{profile, approved, shown, review, held, closed, finishedAt,
    questions, sheet, cards, picked, tasks}` (`plan_stages.py`; the contract's "Planning session"), carried over from
    the pending record. Absent for a game started without one.
  - `session`: the game's Build conversation, `{storedId, profile, createdAt, aliases, plan?, edit?}` (`aliases`:
    up to 16 later session ids of it, since compression rotates them (noted on each compaction and engine tool
    call), `plan`: true when it began with Plan first,
    `edit`: true when Edit opened a game with no recorded New Game mode). Absent when the game has none.
  - `formerSessions`: the bindings it let go of (Stop editing, a replaced conversation), the newest 32, each
    `{storedId, profile, aliases, until}`; Delete deletes those chats too (`bindings.py`).
  - `identity`: the game's id (`.hermretro/identity.json`) when it was last recorded. A folder that holds another game
    now (one whose Delete stopped before its records) gets a new entry: it takes none of the old game's chats or builds
    (`Registry._entry_at`).
  A game without its source (`ownership.chat_allowed`) gets no `session` and no `chat`: `bind` refuses it
  (`NO_SOURCE`), the claims and the chat link take nothing for it; a binding an earlier hermretro made stays, hidden.
- `presentations`: the last 100 presentations, oldest first: `{gameId, t, note, title, sessionId, conversationId, profile, unfinished?}`.
- `pending`: pending builds, the Build page's New Game conversations whose project does not exist yet, stored id → `{storedId, profile, createdAt, name, plan, kind, stages?}` (`kind`: `gbdk` when Custom games was on at the start, else `gbstudio`, as for a record without it; `bindings.kind` decides it by `bindings.kind_of`, as a benchmark batch's is decided, `bindings.new_game_kind` reads it; `stages`: a Plan first conversation's planning session, which moves to the game its first project becomes; the newest `games.MAX_PENDING` are kept). Written by the `build` RPC's `start` (`Registry.build_start`) and removed by its `cancel` (`Registry.build_cancel`) or when the conversation's first project claims it (`claim_pending`).
- `chatKinds`: the kind of game a studio chat with no game and no pending record makes, stored id → `{storedId, profile, createdAt, kind, aliases}`: read from Custom games on its first turn (`Registry.chat_kind`, from `pre_llm_call`; never for a benchmark run's chat or a subagent's) and kept, so the switch turned over later changes nothing for that chat; `aliases` as a `session`'s (`note_alias` adds the conversation id and later session ids). The broker reads it (`Registry.kept_kind`) to refuse a creator of the other kind. The newest `games.MAX_CHAT_KINDS` are kept; the factory reset drops those of deleted chats and keeps the others when it deletes Games (`Registry.forget_games`). Absent from registries written before it.

`Registry.load()["games"]` holds raw entries, including games whose folders are gone. The registry key determines
the game id used by the shelf, chat bindings, and thumbnails. The `games` RPC reads one snapshot for seeding,
the games, pending conversations, and chat ownership. It skips registered broker lane roots and rereads the
snapshot after attempting to register a missing root under lock. `Registry.library_listing()` returns the games
described through `shelf.describe` in descending `updatedAt` order and the IDs of unreadable entries.
Desktop's Games page asks for `games {summary: true, catalog: true}`. It checks the first few builds per section
and can defer checks for later native builds until Play or Install. Desktop requests versioned artwork through
`game_image` when a cartridge enters the viewport. The emulator checks only its game through
`game_build_status {id, summary: true}`.
These reads use the current file metadata to recheck the card, ROM and artwork when they change. The full calls
still supply exact install edit information, and install changes verify the files when they run.
The build status reads the build files and chat link, while shelf descriptions also inspect source timestamps and
card files. Fresh direct playback sets `webExport` and supplies `web.buildId` alongside `web.sha256`. The
`player` RPC returns the same build ID, which can change when a rebuild updates settings while keeping the ROM
hash. A recorded native ROM path that cannot be read does not invalidate a healthy web ROM. The shelf keeps a
game whose web ROM cannot be read, with `web: null`, and `game_build_status` reports `UNAVAILABLE` if the export
exists but its ROM cannot be read. Card display validation and image encoding share a cache based on the cover file's identity. Presentation
validates the current cover and checks for copies from `assets/` on every call.

Automatic capture fills a missing thumbnail once. Thumbnails are `<library>/thumbs/<id>.png`; a game's battery save
from the player is `<library>/saves/<id>.sav` (`saves.py`: `battery_save`, `keep_battery_save`; at most
`MAX_SAVE_BYTES`, 128 KiB), outside the game's folder so it is never published or installed with it. It follows the
game's library entry: `Registry.move` (Keep both, and its undo) takes it to the new id, `Registry.remove` deletes it.
Each name is reached from the library folder's descriptor without following a link, only a plain file with one name
is read, the folder is `0700` and each save `0600`. A save's revision names the game's folder (its device and inode)
and the bytes: a write names the revision it replaces and is published under `capture_changes` only while the save
epoch (`save_epoch`, which only the Games reset advances) is the one it started in, so it never lands on another game
that took the id, over a newer save, or after Delete or the Games reset; a write of the bytes already kept changes nothing. The card is the project's own `game.json` and
`cover.png` (`game_card.py`).

Which title the user sees: the card's `title` (the project's `game.json`, set by `chromatic_game_info`; `game_card.scaffold` writes a starter card with the project's name), which the `games` RPC answers as `displayTitle` and the pages show (`game.displayTitle || game.title`). The registry's and the RPC's `title` is the project's own name (`project.project_title`: the project file's name, else the web export's, else the stored title or folder name; a C game's `gbdk.json` is read only as a regular file of the game, never through a link, of at most 20 MB, the engine's limit).

## The game's ROM

Every build of a project writes one ROM, `project.canonical_rom(root)` (front door `canonical_rom`): `build/game.gbc`,
or for a GB Studio project `build/game.gb` when `project/settings.gbsres` says `colorMode: "mono"`. The broker sets `chromatic_rom_build`'s
`outputPath` to it and refuses any other (`game_rom_arguments` in `backend/broker/broker.py`, code `ROM_PATH`); a
standalone C build (`sourcePath`) is not a project build. The engine writes that ROM's bytes into the web export of the
same sources, so `export_freshness` counts a copy that plays other bytes as stale, except in a
project with batteryless saves on, whose web copy GB Studio compiles without them. The shelf's
`rom` is that file; a game last built before it existed falls back to `lastBuild.rom`, then to the web export's ROM.
Other ROMs left in `build/` are never the game.

The Games listing can reuse verified direct playback from a bounded in-process cache. Each refresh checks the
descriptor selection, all source paths and metadata, read access, and the ROM's current identity. A changed or
missing file takes the usual verification and web fallback path. The cache keeps only verification metadata.
Emulator status, Play, presentation and serving the ROM use their own verification.

## The game folder

Every game has one layout from the moment it is made (`layout.py`), so it can be published later, alone or with its
source, and updated without being reshaped:

- **game** (every publish): `game.json`, `cover.png`, `README.md`, `CHANGELOG.md`, `LICENSE`, `.gitignore`
  (`project.GAME_FILES`) and the ROM, `layout.game_rom(root)`: `project.canonical_rom(root)`, or for a game
  installed without its source the `build/game.gb[c]` its `game.json` names.
- **source** (a publish with the source): the `.gbsproj`, `project/`, `assets/`, `plugins/`, `art/`; for a game
  written in C, its `gbdk.json`, `src/`, `assets/`, `art/` (`layout.source_folders`).
- **local** (never published): `build/` but the ROM (a C build's symbols beside it, `build/game.gb[c].debug/`, too), `docs/` (the agent's plans), `scratch/` (its helper scripts and
  working files), `captures/`, `save-states/`,
  `artifacts/`, `node_modules/`, `.hermretro/`, and anything else (`check` warns about an unknown top-level entry).

`layout.ensure(root)` runs when a project is created (`Registry.observe`), when a library game needs its managed
layout (`layout.needs_migration`) and after `chromatic_game_info` changes the card. It gives the game an id (32 hex digits, the same
on every machine, unlike the library's path id) kept in `.hermretro/identity.json` and copied into `game.json`
(`id`), `gameVersion` (`0.0.1` for a new game until a release raises it; a valid one is kept) and `rom` in `game.json` (`game_card.set_fields`; the card's
own `version` is its schema), `kind` (`gbstudio` or `gbdk`, by the project file) and `format` (the card's own when it
is at least its kind's first: 1 for a GB Studio game, 2, `layout.FORMAT_VERSION`, for a game written in C), writes `CHANGELOG.md` and `.gitignore`, and restores an edited id. It rewrites only a
`.gitignore` whose first line says hermretro made it, adds `/scratch/` to one of the user's own that has no line for
it, and never moves or deletes anything; for a game installed without its source it only keeps the author's id. The
README is the agent's: hermretro never writes it, and one that still starts with the marker an older hermretro wrote,
or is a template project's, counts as none (`layout.replaceable`). A game made here starts with `license` `MIT`
(`licence.DEFAULT`, from `Registry.observe`); a card made for an older game names none. None of
these files is game source (`freshness.source_files` leaves them out). `layout.new_identity` makes a copy (a remix) a
game of its own: a new id, the first version, a fresh changelog, no publish or install record, and `remixOf: {id,
version}` in `game.json`.

`layout.check(root)` answers `{ok, problems, warnings}` (each `{code, path, message}`), which the games RPC returns
as `layout`. A problem (`NO_PROJECT`, `NO_ROM` for a game without its source, `NO_SOURCE`, `CARD_UNREADABLE`,
`ID_CHANGED`) makes `chromatic_present_game` refuse with `LAYOUT`; a warning shows the Games card's Layout tag
(each finding's message as its tooltip): `UNKNOWN_ENTRY`, and how `art/` is organized (`organization.check`, also in
`chromatic_present_game`'s `organization`). `art/` mirrors `assets/`: `art/<kind>/` for each of `assets/`'s folders and
`art/cover/`, shared files directly in `art/`; `ART_FOLDER` (another folder), `ART_FILE` (not a kind of file art keeps),
`ART_NAME` (a space, a capital, or an underscore that is not the name of the asset it mirrors), `ART_FORMAT` (a
script or note that is not UTF-8 with LF line endings and a final newline, or JSON the agent wrote that is not strict
JSON indented by 2 spaces; GB Studio's own resources are not checked). `organization.tidy` fixes those line endings in place, never JSON (GB Studio's resources there are kept byte
for byte) and nothing reached through a link.

`publish/publish_ready.py` is whether a game may be published: `readiness(root, source=..., last_build=...)` (layout, a
complete card naming a licence whose `LICENSE` it has, a README of its own, a ROM that is the last build of its sources, fits a Chromatic
cartridge and is the one `game.json`'s `romSha256` names, the project for a source publish, nothing `scan` blocks, and
an install of exactly the published files passing the installer's own checks), and `scan(root, source=...)`
(`publish/publish_scan.py`: secrets and home-folder paths, in text and in the printable strings of binary files, hard links,
files an install would refuse, and the code under `plugins/`).
`release.py` is what a publish holds and records (nothing reaches the network): `prepare_release(root, version, notes,
fields=, date=)` (the release's writes: `gameVersion` and `fields` in the card, the version's changelog entry, added first
once and never in place of another section (`with_entry`), `organization.tidy` and `layout.ensure`), `files(root, source=...)` (exactly what to
commit: no hidden files, links or linked folders), and after the push `record_publish` (`.hermretro/publish.json`:
`{repo, repoId, branch, tag, commit, version, source, payload, t}`, `payload` the `payload_digest` of the copy that went
out); `published`, `unpublished_changes` and `next_version` read it. `record_pending`, `pending` and `clear_pending`
keep a push under way (`.hermretro/publish-pending.json`: `{repo, repoId, branch, old, commit, tag, version, release,
payload, t}`, no credential). `record_install`/`installed` keep where an installed game came from, and `local_edits`
compares the game's files with its `fingerprint` (`installed_digest`, below).

`licence.py` holds the licences a card may name (`LICENSES`) and the `LICENSE` text of each; `layout.ensure` writes
it (never over a `LICENSE` of the user's own; the digests of those it wrote are `.hermretro/licence.json`, which an
update never carries; in a game made here the engine template's `LICENSE`, GB Studio's own that every new game starts with, is replaced;
an installed game's `LICENSE` is always its author's). After each successful build of a game's ROM, `build_record.record_build` records that file's
`romSha256` and `builtWith` (hermretro's version with the engine's identity, and GB Studio's version and commit when the CLI the build ran is the one the
toolchain's setup installed) in `game.json`; `layout.ensure` gives an older game its `format`. Two library folders that hold
one game (one id) carry `duplicateId` in the games RPC.

## Installing a game from a link

`install/installs.py` installs a published game from a link and updates it, the way Hermes installs a plugin from git (written
again here: Hermes's helpers are not plugin API). The Games page reaches it through `install/install_rpcs.py` (below), passing
`workers=game_workers.BrokerWorkers()`.

- **Links** (`install_source.resolve`): `owner/repo`, `owner/repo/sub/dir`, `owner/repo#sub/dir`, a GitHub page or
  clone URL (`…/tree/<rest>`), SSH (`git@host:path`, `ssh://host/path`) with `#sub/dir`, and `file://` only where the
  caller allows local sources (`allow_local`, tests). Only HTTPS to github.com and SSH otherwise; a link with
  credentials (a password or token in it, a query) is refused (`BAD_LINK`), never scrubbed. `…/tree/<rest>` is
  settled against the repository's branches and tags, the longest that `rest` starts with winning (`feature/demo`
  may be a branch or `feature` and a folder); a link without one gets the default branch, so a source always records
  its branch. A source read back from an install record is checked again the same way before git sees it.
- **Same source** is the same repository and folder in it (`Source.canonical`: no branch, user name or `.git`); the
  branch may differ, and a reinstall from another branch updates the game to the branch reviewed.
- **git** (`install_git`) never prompts and never reads the user's git configuration, hooks, credential helpers or
  `GIT_*` settings; every step has a timeout and its output is capped. A GitHub URL refused anonymously is tried once
  more with the user's token (`GITHUB_TOKEN`, `GH_TOKEN`, else `gh auth token --hostname github.com`) as a one-shot
  header in git's environment, never in its arguments or a file, with redirects off. `ls-remote` runs in a
  temporary folder, never inside a checkout.
- **A fetch** (`install_steps.fetch`) is shallow and partial (`--filter=blob:limit=20m`, `--no-checkout`). Its tree
  is listed first (`install_git.tree`) and refused before checkout for a link, a submodule, a file over 20 MB (or left
  out by the filter), more than 5000 files or 50 MB, or two paths that are one on a Mac's disk (letter case, Unicode
  spelling); then its card is read (`NOT_INSTALLABLE` for any of these: both modes stop).
- **A reviewed fetch**: a gateway can reuse the raw payload it inspected, or that an update's question fetched, for
  that exact transport URL, branch, subfolder and commit. A link's confirmation, and a choice whose payload is no
  longer cached, check the remote tip first; a choice with cached files reads no remote. It copies the archive into
  private staging, verifies the copy's SHA-256 against its in-memory inventory and runs the usual payload checks there.
  A cache miss uses the shallow fetch. The cache under `<hermretro home>/install-reviews/` keeps up to eight
  archives and 128 MiB for up to ten minutes of reuse. One gateway thread removes expired archives while idle and
  retries filesystem failures. Studio startup sweeps expired archives, interrupted writes and pending deletions. A
  copy holds a claim until staged.
  Delete marks the game's archives before moving its files, then removes the archives. The cache retries any that
  could not be removed and excludes them from claims while they remain. A Games reset clears archives in the marked
  cache directory while preserving its other files.
- **Install modes** (`install_check.take_payload(checkout, game, mode)`): only what the mode publishes is taken. The
  payload's project file (the one rule) is read with its card first, in either mode: a `gbdk.json` needs a card of
  `kind` `gbdk` (`KIND`) and `format` 2 or later (`FORMAT`), a `.gbsproj` a card that does not say `gbdk` (`KIND`); a
  payload with neither keeps its card's kind and format. The game alone (`game`): the game files and the ROM its
  `game.json` names, never a project file, so a broken project file cannot block it. With its source (`game+source`,
  one regular project file, else `NO_SOURCE`): the project file under the name it has and the source folders of its
  kind too (`layout.source_folders`: `project/`, `assets/`, `plugins/`, `art/`, or a game written in C's `src/`,
  `assets/`, `art/`), hidden files included. Without a mode (direct callers) it is the folder's own, and source
  folders without a project file are refused (`SOURCE_WITHOUT_PROJECT`), as is more than one
  (`PROJECTS`), and an entry named like a project file of the kind that wins (the `.gbsproj` names when there is one,
  else `gbdk.json`; `descriptors.of_winning_kind`) that is not a regular file (`BAD_PROJECT`: a folder, which the one
  rule does not count, or a project file that is a link). A folder named `gbdk.json` beside a `.gbsproj` plays no
  part. The review archive keeps every entry of the winning kind's names, so its copy is checked the same way.
  Everything else (`build/web`, other build output, notes, another machine's `.hermretro/`) is left behind and
  deleted: no fetched browser code is ever served, the playable copy is made again here.
- **The check** (`install_check.check(game, mode)`, `cartridge.inspect`): a `game.json` of at most 64 KB with a game
  id and a title, a `format` this hermretro reads (`layout.FORMAT_VERSION`; newer is `NEWER_FORMAT`), a ROM at
  `build/game.gb[c]` that a Chromatic cartridge can hold (32 KiB times a power of two up to 8 MiB, matching its
  header; the Nintendo logo and both checksums; a cartridge type GB Studio or GBDK writes, `cartridge.CARTRIDGE_TYPES`;
  `.gbc` only for a colour game), equal to the card's `romSha256`, which the game alone must have (`NO_ROM_SHA`), a
  usable cover (its size read from its header before it is decoded, and never decoded past what that size needs),
  and the project's folder for a game with its source (`project/`, or a game written in C's `src/`). Its limits (5000
  files, 20 MiB a file, 50 MB in all) are a C build's own, so a game written in C that installs is within them. A game with its source installs either way, but is built
  here only with the user's consent (`needsBuildConsent`; `plugins` lists its plugin files for them to see), see the
  test build below.
- **`inspect(link)`** answers what the link holds (title, id, version, format, `author`, `licence`, cover, README,
  `containsCode`, `needsBuildConsent`, `plugins`, the games that already have its id with their library `id`,
  `mode`, `ref` and `commit`) with the exact `commit` and `source` (`{canonical, url, ref, subdir}`), and `modes`:
  `{game: REPORT, "game+source": REPORT | null}` (null without an entry named like a project file), each `REPORT` `{ok, problems, size}`
  checked on a copy of that mode's payload, so a good ROM with a broken project still installs alone. `ok` false
  (with `problems`) when the link holds no game this hermretro reads. `conflict`, for the same game from another
  source: the game the user has (`holder`: `{id, title, root}`) and, for each mode that installs, what Overwrite would
  do to its files (`install_conflict.changes`: `deleted`, `replaced`, `added`, measured on that mode's payload given an
  install's layout), and what Rename suggests (`rename`: `{title, taken}`, `taken` the library's games as `{id, title}`, `install_conflict.rename_offer`).
- **`install(source, commit, mode=, workers=)`** installs that commit in that mode (`SOURCE_MOVED` when the branch
  moved; `identity`: the game id reviewed, another is `CHANGED`), gives it its layout and record and renames it into
  place (`<Title>`, `<Title> (1)`, `<Title> (2)`, …), then registers it; a folder an earlier install placed but did not register is
  found by its id and registered instead of copied. `testBuildDue` says a game with its source has not been built
  here from the commit installed; `allow_build=True` (also on an update, and on installing the same commit again) is
  the user's consent, and then it is built at once. The page never sends it.
- **One id per machine**: installing a game the library has from the same source is an update, in the mode it was
  installed in (another is `MODE_DIFFERS`); from another source it installs only as the user chose (`conflict`,
  `install/install_conflict.py`; none is `ALREADY_HAVE`), once the incoming game is fetched, checked and staged. **Rename**
  makes it a game of its own (`install_swap.make_own`, as Keep both does: a new id, `remixOf`, the install record kept
  as `imported.json`) titled as the user chose (a title another library game has, letter case aside as
  `install_conflict.fold` sets it, is `TITLE_TAKEN`) or, with none chosen, `<Title> (n)`, the lowest `n` no library game or games folder has; it gets no
  updates from the link. **Overwrite** moves the game the user has to the trash as Delete does (everything, its chats too,
  `deletion.delete` with the plan's `revision` the user confirmed, under the install's id lock), then puts the new one
  in; the answer's `replaced` names that game and the chats deleted with it, and `warning` what Delete left.
- **Locks.** Each game id has one install, update, go back or publish at a time (`install_locks.id_lock`,
  `<games>/.hermretro-installs/<id>.lock`, outside every game folder); names and folders in the games folder change
  under its `games.lock`, so no install claims a game's name while a change has it vacant. An install, update and go
  back take `changes.lock` (in the run folder) shared from their first step (settling the link) to their last
  (`install_steps.holding_off_reset`), and each id lock takes it too; the factory reset's games part takes it
  exclusively, all without waiting: a reset is refused (`GAME_BUSY`) while an install, update, go back, publish or
  update check runs, and none starts while it deletes the games.
- **The record**, `.hermretro/install.json`: `{source: {canonical, url, ref, subdir}, commit, mode, rom: {path,
  sha256, published}, kind, fingerprint, fingerprintVersion, installedAt}` (`url` carries no credentials; `rom` is the
  ROM the install checked, `published` whether the author's `game.json` named its SHA-256; `kind` the version's kind
  as installed, `gbstudio` or `gbdk`, which a record without one is taken to be `gbstudio`). `installed_digest` (the
  `fingerprint`, version 3) covers the game files but a README and `.gitignore` nobody wrote (`layout.replaceable`),
  the `LICENSE` hermretro writes and `game.json`'s fields it writes itself (`layout.MANAGED_FIELDS`: `format`,
  `romSha256`, `builtWith`), every file of the project and the source folders (hidden ones too), a project file that
  is a link by its link text (never followed), a C game's `src/` as its build lists it (`c_sources.entries`; a
  refused walk counts as changed), and for the game alone its ROM; a game with its source rebuilds its ROM, so its
  ROM and build output never count as an edit, and a game alone that gains a project counts.
- **Ids.** The game id in `game.json` (32 hex digits, `layout.game_identity`) is the same on every machine and through
  every publish and install; the library's id (`game_id`, 12 hex digits of the folder's path) is this machine's, and
  changes when a folder moves (`Registry.move`).
- **Playing it** (`play.py`): an installed game, and a game written in C (`plays_in_shell`), always plays its ROM in
  the player's shell (the bundled GB Studio
  player the demo cartridge uses, `player/web`), with its source or without, never a web export: a web export is GB
  Studio's `index.html` with the project's settings in it, and GB Studio's custom HTML header setting lets a project
  put its author's script there, so even a copy built here from imported source could run that script. Every ROM the
  shell plays is read once (`verified`: a regular file in the game's folder reached through no link, at most 8 MiB),
  and the player serves exactly those bytes under a URL pinned to their SHA-256 (`rom-<sha>/`; 409 once they
  changed). A game without its source (`rom_only_record`: installed so, or the edited copy Keep both kept, whose
  `.hermretro/kept-rom.json` keeps the checked ROM) plays only its checked ROM while it is those bytes: the shelf
  shows no other file in `build/` for it, and `romChanged` when that ROM changed. One with its source plays its own
  `build/game.gb[c]`. The games RPC describes that ROM as its `rom`/`webExport`/`web` (`shell: true`);
  `chromatic_present_game` takes a game alone's checked ROM as current (`play.playable_freshness`,
  `pipeline.rom_state`), its test plan's checks still applying. A remix of an installed game (`release.imported`, its
  `imported.json`) counts as installed (`play.is_installed`): it plays in the shell and gets no browser copy.
- **Its conversation**: a game alone has no project; its own chat's worker has its folder as its workspace and runs
  only reads, the emulator and the hardware tools on its checked ROM (`backend/broker/installed.py`). The Install on
  Chromatic prompt goes to the game's own Build conversation and claims only what was verified for its very ROM.
- **The test build** (`install/install_build.py`): building a game with its source trusts its author's source here (a GB
  Studio game's plugins, the project's own engine in `assets/engine/`, compiler settings GB Studio hands to a shell; a
  game written in C's source, handed to a compiler that is not confined to it), so it waits for the
  user's consent, `install.json`'s `buildConsent: {commit, digest, at}` for the commit installed and the digest of its
  source as installed (`sourceDigest`; an update asks again, the user's own edits since do not). A remix of it is
  built only with the consent in its `imported.json`, by the same check. The page has no consent step: a
  `game+source` install plays its checked ROM and can be edited in its chat, and `rom_build` stays refused
  (`BUILD_NOT_ALLOWED`). Once allowed, `BrokerWorkers.test_build` builds it once in the broker (`test_build`), under
  an exclusive hold and the game's folder lock, which records `testBuild: {sha256, commit, matches, t}` (`matches`:
  the ROM it was installed with, the author's `romSha256` the install checked, never what `game.json` says now) and
  an ordinary `lastBuild`, so it can be presented like a build in its chat. Builds are repeatable, so the same source
  gives the same bytes.

## Updating, going back and the update check

**`update(root, workers=, choice=, source=, commit=, expect=, repair=)`** (`install/install_update.py`) runs in this order:

1. **The baseline**, read under a shared library path lock: the root, library id, game id, canonical source, branch,
   mode, commit and the edit check with its digest. The read leaves the installed game alone. Git runs after the
   path lock is released.
2. **The fetch and the kind**: the reviewed or fresh fetch into a `.install-*` folder (a same-source install carries
   its prepared payload into the update and checks the tip again after taking the game id lock). A source that now
   holds another game is `ANOTHER_GAME`; an incoming version of the other kind is `KIND_DIFFERS`, before its source is
   required or a choice is asked.
3. **A choice**: a game edited since it was installed answers `needsChoice`, with `expect: {baseline, source,
   commit}`: for the shelf's Update the tip it fetched, for a reviewed update (the link pasted again) the source and
   commit the user read. Every question, including one an edit made during the fetch asks when comparing, keeps what
   it fetched in the review cache, and the choice's run installs exactly that commit (`BAD_COMMIT` when `expect` has
   none), reading no remote, even when the branch has moved since; both wait up to ten seconds for a cache another
   inspection is using. Once the cache no longer holds it, the run fetches that commit again (`SOURCE_MOVED` when the
   branch moved). `keep_mine` changes nothing and fetches nothing. Then the
   checks, in the recorded mode (a `game+source` install whose repository dropped its source is `NO_SOURCE`, and stays
   as it is).
4. **Reserving** (below): use the baseline's game id before reading the folder again. `GAME_BUSY` changes nothing.
5. **Comparing**: the baseline read again under the reservation, and `expect`: any difference is `CHANGED` (a staged
   update cannot land on a copy whose mode, commit or source changed meanwhile, and of two updates staged together
   the second is refused); an untouched game edited meanwhile answers `needsChoice`.
6. **The change** (below): `take_theirs`, or an untouched game, is the replace; `keep_both` makes the edited copy
   `<Title> (edited)`, the user's own game with a new id (`layout.new_identity`, its changelog kept), which keeps its
   library entry (chat, session, builds) and, through `library.game_moved`, its build history and image versions.

It keeps the user's local files (`docs/`, `captures/`, `save-states/`, `scratch/`, `build/`'s other files but the ROM,
its symbols and `web/`, `.hermretro/`'s own files), merging folders, and keeps a file whose name the new version now uses beside
it as `<name> (yours)` (`install_carry`). It drops the game's recorded build. A source that now holds another game is
refused (`ANOTHER_GAME`), and so is a version of the other kind (`KIND_DIFFERS`: the installed version's recorded
`kind`, whatever the user changed since, against the incoming version's, by its project file and its card: a game
keeps its kind), before any folder is swapped. **Reinstall** (`repair=True`) puts a deleted ROM back: when the branch is still at the
recorded commit it installs it again in the recorded mode (skipping the "unchanged" answer) and keeps no previous
version. When the branch moved, Reinstall rechecks the selected installation under the game and path locks.
If the installation still matches, it returns `MOVED` and records the tip so Update shows at once. If another
action changed the selection while Reinstall staged the files, it returns `CHANGED`.

**`go_back(root, workers=, choice=, expect=)`** restores the previous version (`install_previous.previous`: the slot
must be this game's id, source and mode, with a ROM the shell can play, else `NO_PREVIOUS`; of the game's own kind,
else `KIND_DIFFERS`): its ROM, its files and
its build record (the slot's `lastBuild`, only while its `sha256` is the restored ROM's and its `sources` the restored
`source_digest`). Save states are carried with the user's files (the Desktop player serves none yet). An edited game
asks first (`expect: {baseline, previous}`): Keep mine changes nothing, Take theirs drops the edits, Keep both makes
the edited copy a remix and restores the slot. The newer version is deleted: going back runs one way, and Update
fetches it again. The Go back RPC resolves the library path under its shared lock at admission and job startup.
A replacement holding the lock answers `GAME_BUSY`. The job can only restore the game identity it was admitted for.

### The reservation

`install_swap.reserve(root, workers)`: the game's id and library path locks without waiting (another install,
update, go back, publish or delete of it is `GAME_BUSY`), then the broker's hold (`BrokerWorkers.hold`, which starts the
broker when none runs: `GAME_BUSY` while a conversation has the game open). A refusal leaves the game and its records
intact. The path lock file stays in the runtime directory. The locks end with their process, and a hold a stopped
gateway left ends on its own (`HOLD_SECONDS`). The broker does not
stop while it holds a game (a plain shutdown is `BUSY`, retirement and the idle exit wait), and a retiring broker takes
no new hold (`RESTARTING`). The order is id lock, library path lock, hold, folder lock, games lock. The path lock
is keyed by library id and stays available while a swap moves the folder or its library entry. Update and Go back
check that the staged game's identity and install record are still present before asking for the hold.

### Changing an installed game

Each change works in one folder `W`, `<games>/.hermretro-installs/recovered/<folder>-<UTC time>/` (`install_swap.Change`),
on the games' disk: the staged payload (or, for Go back, the slot) is renamed into `W/incoming` first, and the old
version goes to `W/previous`. Nothing is deleted or overwritten until the new state is in place; a failure or a stop
leaves at most an extra copy, in `recovered/` or the slot, never a lost file. A failed step answers `RECOVERY_NEEDED`
with `kept: W` whenever `W` still holds anything of the user's; `SWAP_FAILED` ("nothing was changed") only when every
move was undone.

**Replace** (an update and Take theirs keep the old version for Go back; Reinstall keeps none; Go back's `incoming`
is the slot, moved into `W` before anything else, so the user's files carried into it are in `W`, never in a slot a
later update deletes):

| Step | What it does | A gateway that stops after it leaves |
|---|---|---|
| 0 | Update and Take theirs: write `.hermretro/slot.json` into the game, `{identity, canonical, mode, version, commit, lastBuild}` (its library build record, read under the reservation) | The old game, with a `slot.json` nothing reads in a live game |
| 1 | `carry(root, incoming)`: the user's files, everything but the folder lock's file | The old game, without the user files moved so far; they are in `W/incoming` |
| 2 | Under the games lock, back to back: rename the game to `W/previous`; move its lock file into `incoming` (so the lock follows the game); rename `incoming` to the game's place | Between the first and the third rename the game is away: the old copy in `W/previous`, the new one with the user's files in `W/incoming`. After the third: the new game |
| 3 | `carry(W/previous, root)` again: anything written into the old folder after step 1 | The new game; any such late file still in `W/previous` |
| 4 | The library: `forget_builds`, then `upsert` (Go back: with the slot's build record under the checks above) | The new game; once `forget_builds` ran, the outgoing build record is gone from the library and kept only in `slot.json`; a restored version has no build record until it is built again |
| 5 | Update and Take theirs: the previous slot to `W/old-slot`, then `W/previous` to `previous/<id>` (only when it has a ROM the shell can play) | The new game, registered; between the two renames there is no slot (no Go back) and both old copies are in `W` |
| 6 | Remove the restored folder's own `slot.json`, then `W` | The new game; `W` partly removed (only copies already superseded) |

A failure in steps 0 to 2 undoes what ran, in reverse (for Go back, the slot goes back to its place). A failure in
step 3 or 4 leaves the new game and answers `RECOVERY_NEEDED` naming `W` ("The update is in place, but …"); one in
step 5 or 6 leaves the new game registered, with the old slot, no slot or the new slot as far as the step went, and
`W` named the same way.

**Keep both** (an update, or a go back): the edited copy becomes the user's own game in place, before anything moves;
then it moves to its new name and the other version takes the old place.

| Step | What it does | A gateway that stops after it leaves |
|---|---|---|
| 0 | The records steps 0 and 1 rewrite copied into `W/records`; `kept-rom.json` (a game alone's checked ROM) and `imported.json` (the install record) written into the game | The old game: both records are ignored while `install.json` exists |
| 1 | `layout.new_identity(root, fresh_changelog=False)`: a new id, `remixOf`, no `install.json`; its card's title `<Title> (edited)`, its own title as the user left it | The user's remix at its old folder, registered there with its chat and history; the other version in `W/incoming` |
| 2 | Under the games lock: rename the remix to `<Title> (edited)` | The remix at its new folder, its library entry still naming the old place, which is empty |
| 3 | `Registry.move(root, remix)`, then `library.game_moved` | The remix registered with its chat; the old place empty; the other version in `W/incoming` |
| 4 | Still under the games lock: rename `W/incoming` to the old place | Both games in place; the new one not yet in the library (the next install of its link registers it) |
| 5 | `upsert(root)` (a go back: with the slot's build record under the checks above); an update retires the previous slot to `W` | Both games registered |
| 6 | Remove `W` | Done |

A failure in steps 0 to 2 puts the copy's records back from `W/records` (one rename each), and it is the old game
again; a record that cannot go back answers `RECOVERY_NEEDED` naming `W`, which keeps its copy. When the library
cannot follow the remix (step 3), the remix is renamed back to the place its entry names and its records are put
back, so no other game can take its entry (and with it its chat); when that rename fails too, `RECOVERY_NEEDED` names
both the remix and `W`. A failure after step 3 leaves the remix as the user's game and answers `RECOVERY_NEEDED`
naming what is not yet in place. A listener of `library.game_moved` that fails (its build history or its image versions,
each moved whole or not at all) stops the change before step 4: the remix is renamed back, its records are put back
(its identity first, so its library entry, which takes the identity on disk, is the old game's again), its library
entry follows it, and `library.game_moved` the other way takes back what the listeners moved (`SWAP_FAILED`,
nothing changed). When any of that fails, `RECOVERY_NEEDED` names where the copy, `W` and its history are, and the old
place is not taken.

### The previous version

Each downloaded game keeps at most one old version at `<games>/.hermretro-installs/previous/<id>/`: the old version's
folder itself, once the update carried the user's files out of it, with its own `install.json` and its `slot.json`.
After Take theirs it is the user's edited copy. An update retires the one before (Keep both too); Go back consumes it;
a version without a ROM the shell can play is not kept. It holds the old payload and nothing of the user's, so it is
at most one more copy of the game per game. `shelf.installed_from` shows it as `previous: {version, commit}`.

### The update check (`install/install_updates.py`)

`<library dir>/updates.json`, by game id: `{attemptAt, seen: {canonical, ref, commit, version, at} | null}`, changed
under `updates.lock`. `start(registry)` (the `game_updates` RPC, when the Games page opens and hourly) takes
`updates.batch.lock` without waiting (held: `checking: true`, nothing started) and checks, at most 4 at a time, each
downloaded game whose `attemptAt` is more than 15 minutes old, writing `attemptAt` as it starts (so a failed check
counts). A check that fails writes nothing else: an outage changes nothing. A result is kept only while its
`canonical` and `ref` are the install record's now, replacing a `seen` that is empty, for another branch, or older;
an update and a Reinstall write what their own fetch saw by the same rule, its `at` when the fetch's remote answered
(so installing 0.0.2 never hides a 0.0.3 seen since, even by a check while the update checked out, and a reviewed update on `beta` rebinds the entry at once). For HTTPS GitHub sources a commit not seen
before has its version read from `raw.githubusercontent.com` at exactly that commit (`install_git.remote_card`: no
redirects, 15 s, at most 64 KB + 1 read, the token in a header only when the anonymous read is refused), kept only
when its card is this game's. The shelf reads only the cache: `install.update: {available, version, remoteVersion}`
(`available` only when a successful check saw the record's branch at another commit), null when the cache cannot be
read. Each change is told to the page as `plugin.hermretro.updates`. The factory reset deletes the cache with the
games.

### Jobs and the RPCs (`jobs.py`, `install/install_rpcs.py`)

`game_install`, `game_update` and `game_go_back` start a job and answer at once with its record; `game_jobs` lists
the records this gateway knows, and each step and end is told as `plugin.hermretro.job` (`api.broadcast`). The page
picks each job's `requestId` and keeps it before it asks: the same id with the same params is the same job (running or
ended, with its result), with others `REQUEST_REUSED`. A new Go back request can return `NO_GAME` for a missing game,
`GAME_BUSY` during replacement, or `CHANGED` for a different game at that path. If the check fails after admission,
the job records the error. The job runs in a copy of the RPC's context, so the studio profile's history and assets follow it. A record is `{id, kind,
game, title, state, step, result?, error?, choices?, expect?}`, `state` `running`, `needsChoice`, `succeeded` or
`failed` (`error`: an `InstallError`'s or `SwapError`'s own answer, `IO_ERROR` for a disk failure, `INTERNAL`
otherwise). Jobs live in memory: after a restart `game_jobs` knows none, and the newest 100 ended jobs are kept. The
`games` RPC gives each game its `job` (its running job, else its newest) and lists a registered game whose folder is
away while its job runs under `unavailable`, not as removed. Its other reads of the new data (the cache, the slot, the
jobs) make no network call and change nothing.

Tests: in `tests/backend/library/install/`, `test_installs.py`, `test_install_modes.py`, `test_install_update.py`,
`test_install_previous.py`, `test_install_swap.py`, `test_install_keep_both.py`, `test_install_swap_stops.py` (a child
process killed after each step), `test_install_updates.py`, `test_install_git.py`, `test_install_source.py` and
`test_install_rpcs.py`; `test_jobs.py`, `test_cartridge.py`, `test_game_workers.py`, `test_play.py` (real git
repositories through `file://`), `tests/backend/broker/test_game_holds.py`, `tests/backend/broker/test_installed_chat.py`,
`tests/backend/history/test_moved_game.py`, `tests/acceptance/installed.py`.

## Keeping a game made elsewhere

`keep.py`, `keep_project(source, where, title, build=None, origin=None)`: a project folder that is not the library's (a benchmark
run's game) becomes one of the user's own games. The caller hands over the folder as an open descriptor it reached
through no link. The folder was written by a model, so the copy trusts nothing in it: every folder and file is
opened from its parent's descriptor without following a link, only plain files with one name are copied (a link, a
hard link, a pipe or a device is `NOT_PLAIN`), and the whole is held to an installed game's limits (`TOO_BIG`;
`TOO_MANY`, which counts folders as well as files, as they are listed; `TOO_DEEP` past 24 folders). The agent's playtest
recordings and other evidence (`artifacts/`, `LEFT_OUT`) are left out, neither read nor counted: nothing a kept game plays
or shows reads them, and its playtest state reads as it did in the run (`chromatic_playtest` replays no check whose
recording is gone: it keeps its result). The copy is made in a staging folder of the games folder under
`changes_open()` (never during a factory reset), must hold a project file (`NO_PROJECT`), loses any record of an
install or a publish, gets what every game of the library has (`layout.ensure`) and is moved into place whole under
a free folder name. The caller may name where the project came from (`origin`, kept with the copy as
`.hermretro/kept-from.json`, never taken from the source; `kept_from(root)` reads it): a keep asked again with the
same origin answers the copy the earlier one made, found by that record whatever game id the copy was given, and
makes no second one. A game whose id the library already holds otherwise is `ALREADY_KEPT`.
It is then registered with the build record the caller gave, its paths moved to the copy; a copy the registry could
not take is removed again (`NOT_KEPT`). A keep that fails leaves nothing in the games folder.
Tests: `test_keep.py`.

## Captures

Screenshots and videos saved from the player live in `<project>/captures/` (the demo cartridge's in `<library>/captures/demo`): `captures_dir(root, game_id)` in `backend/player/captures.py` (not in the player's front door) names the folder, and `player.list_captures(root, game_id)` (`from ..player import list_captures`) lists its media files newest first as `{id, path, kind, createdAt, file}` (`kind` from the `.json` sidecar, else `screenshot` for a PNG and `video` otherwise; `createdAt` an ISO time; there is no size field: `stat` the `path`). The `captures` RPC (`rpcs.py`) reads them through `list_captures` and answers `{path, kind, createdAt, url}` for each. The `capture_image` RPC stages an annotation PNG through `save_capture`. The player server's `codex-captures` POST streams into its own stage. Both call `publish_capture` to save the media and sidecar.

## Save states

The player's save states live in `<project>/save-states/<build digest>/<id>.gbstate.json`, written by the engine's
web preview (`engine/src/preview/web-preview-states.js`, `PreviewStateStore`); the plugin only keeps them
out of source checks and snapshots (`project.NOT_SOURCE`, `backend/history/snapshots.py`). `<build digest>` is the
SHA-256 of the JSON `{romSha256, runtimeSha256, sourceRevision, cartridgeType}` (so each build has its own folder) and
`<id>` the SHA-256 of the file's canonical text. Each file is one JSON object (`engine/src/web-annotations/save-state.js`):
`format` (`codex-gb-studio-save-state`), `version` (`1`), `identity` (that build identity), `frame`, `createdAt` (an
ISO time), `title` (160 characters at most), and `state`, `framebuffer`, `sgbFramebuffer`, each `{encoding: "base64",
byteLength, sha256, data}` (1 MiB decoded at most). Each build keeps its newest 8 (`MAX_PREVIEW_STATES`; a save
prunes older ones) and refuses a save once its folder holds 64 entries.

## Project files

What the plugin reads from a GB Studio project (the engine writes them; `backend/assets/sprites.py` `_project_index` reads them for the Build page's assets):

- `<root>/project/scenes/<folder>/scene.gbsres`: one scene, a JSON object with its `name` and `id` (and `_index`, its order); its actors are `<root>/project/scenes/<folder>/actors/*.gbsres`.
- `<root>/project/settings.gbsres`: the project's settings (JSON).
- Captures (screenshots, recordings, the page's annotated images; the plugin writes these, not the engine): media files directly in `<root>/captures/`, listed newest first by `player.list_captures(root, game_id)` and saved through the shared publisher in `backend/player/captures.py`. The demo cartridge has no project, so its captures live in `<library>/captures/demo/`. Get the right `root` for any game id with `player.capture_root(game_id, host._game_root)` (None for an unknown game), as the `captures` and `capture_image` RPCs and the player server do.
- `<root>/project/palettes/*.gbsres` (`id`, `colors`) and the sidecars `<root>/assets/sprites/*.gbsres` and `<root>/assets/backgrounds/*.gbsres` (`id`; the image is the same name without `.gbsres`).

## Adding here

Every place each piece touches is in `.agents/skills/hermretro-dev-architecture/references/architecture.md`, "Adding things".

- an RPC: an `@rpc("<name>")` handler in `rpcs.py`; one about one game takes a `game` param and answers `NO_GAME` unless `host._game_root` finds it.
- card state: `game_card.status(root, strict=True)` answers `{complete, missing, problems, cover}` and
  `game_card.next_step(missing)` the sentence telling the agent what to fill in. `game_card.scaffold(root, title)` writes a
  starter card (title only) when there is none; every other card change is saved by `game_card.update(root, fields,
  cover_source=..., build_sha=..., default_title=...)`, called only by `chromatic_game_info` (`tools.py`). Its result's `was_complete` is the strict completeness before
  the change: `result["status"]["complete"] and not result["was_complete"]` is the moment the card became complete.
- a tool: its schema, handler and `Tool(...)` entry in `tools.py`. A tool that acts on the current game takes the project from `tool_args.tool_project(tool, args, kwargs)` (the `project` argument, else this chat's; a game's Build conversation gets only its own game), answers failures with `tool_args.tool_error(message, code, next_step)` (the next step tells the agent what to do) and reads the library with `host.registry()` (`from ..hermes import host`, looked up at call time so tests can patch it). Import `tool_error` and `tool_project` from `backend/hermes/tool_args.py`, never from `tools.py`.
- a game in a test: `make_library_game(isolated_home(self), "<name>")` (`tests/support.py`) is ready to present (a
  ROM, a fresh web copy, a complete card); `web=False` gives one with no playable copy, `card=False` one with no card
  (`built=False` drops only the native ROM), and it answers `(game id, root)` either way
  (`tests/backend/library/test_library_fixture.py`). Pictures for the Assets panel: `add_images(root, count)` writes
  real PNGs into `<root>/assets/sprites/` (`folder="backgrounds"` etc.), as `tests/backend/assets/test_asset_list_limit.py` does.
- splitting `tools.py` past 400 lines: each `<name>_tools.py` holds its schemas, handlers and its own `TOOLS = (Tool(...), ...)`, and `tools.py` takes them in with `from . import game_tools`. The `TOOLS` order is the order Hermes registers them in: existing tools moved out keep their places (put `*game_tools.TOOLS` where the moved `Tool(...)` entries were: moving `chromatic_game_info` gives `TOOLS = (Tool(PRESENT_TOOL, ...), *game_tools.TOOLS, Tool(BUILD_REPORT_TOOL, ...))`), and a new tool goes last. A tool module imports `tool_error` and `tool_project` from `backend/hermes/tool_args.py`; a name a handler still uses is imported in the module that uses it. Patch dependencies in the module that defines the handler (for example, `mock.patch.object(game_tools, "emit")`).
- an event: declare `"library.<what happened>"` in `EVENTS` (`__init__.py`) and call `emit("library.<what happened>", ...)` (`from ..system.events import emit`) where it happens.
- changing an event's payload: edit the `emit("library.<name>", ...)` call, the `EVENTS` description in `__init__.py` (each key with what it holds and its type, e.g. `root=<the project folder, str>`), the `.agents/skills/hermretro-dev-architecture/references/contract.md` events row and its test (`tests/backend/library/test_build_report.py` for `library.build_reported`; `tests/backend/library/test_event_<name>.py` for one `new event` wrote), and every listener that reads the key (`backend/assets/listeners.py` hears `library.build_reported`).
- a listener: an `@on("<feature>.<event>")` function taking `**_payload` (so a new payload field never breaks it) in this folder's `listeners.py`, its test, "Listens to" above and the CONTRACT events row's "Heard by". A listener reaches the library with `host._registry()` and logs with `host.logger` (`from ..hermes import host`), as a tool does: `listeners.py` is Hermes-side and the broker never imports it (`tests/repo/test_broker_imports.py`). What stays standard library only is the front door, `__init__.py` and the modules it imports (the broker imports it): never import `listeners.py`, `tools.py` or `backend.hermes` there. Listeners run synchronously in the emitting process and thread on the Hermes side (the gateway, a plugin host or a turn process), so module state a listener keeps is that process's own; state other processes must read goes in a file under `backend.system.paths.hermretro_home()`, written atomically (a temp file, then `os.replace`, as `games.json` is), not in module state.
- a field in the games RPC answer: `Registry.describe` (`games.py`), the key set pinned by
  `tests/backend/library/test_games.py` (its failure message names these places), the `.agents/skills/hermretro-dev-architecture/references/contract.md` games row
  and the `.agents/skills/hermretro-dev-page/references/player.md` games JSON. `rpcs.py` drops `updatedAt` before answering.
- a hook: `@hook("post_tool_call")` on a callback in `hooks.py` (`needs_ctx=True` for a factory given the ctx). A hook name other features already use is chained after theirs in `backend/features.py` order; a new name goes under `provides_hooks` in `plugin.yaml`.

## Publishing a game to GitHub

`chromatic_game_publish` (`publish/publish_tools.py`) publishes the chat's own game, with its source, to a public GitHub
repository, step by step as the skill `hermretro-game-uploading` says (`skills/hermretro-game-uploading/SKILL.md`).
Main conversation only (`PARENT_ONLY`), and only from the chat positively bound to the registered game
(`host._bound_game`, checked again under the lock: `GAME_CHAT_ONLY`). Every `push` asks Hermes's approval first
(`host.make_pre_tool_call`, whatever `hardware_enabled` says), with a rule key of its own tool call.

- **GitHub** (`publish_github`): `gh`, found as Node is (`node_discovery.find_command`), on `github.com` only, never
  prompting, bounded. The token is read once (`gh auth token --hostname github.com`) and passed as `GH_TOKEN` to
  every later call (`GITHUB_TOKEN` taken out), so `gh api user` describes the account that pushes; of it only `id`,
  `login` and `name` are kept (an email-shaped name is not used). A repository is `missing` (404), `found` (its id,
  default branch, push permission, owner and its type,
whether it is public) or `unknown` (a 403, a rate limit, a timeout: `status`, `retryAfter`), never
  guessed. Errors never carry the token.
- **The private copy** (`publish_copy`): under the game id's lock (`install_swap.id_lock`, as installs, waited for
  10 seconds at most: `GAME_BUSY`) and, while copying, the folder lock, exactly the files a publish with the source
  holds (`release.files`: never GB Studio's `.bak` and `.new` leftovers or Python's cache folders) are copied with
  the scan's no-follow reads
  (a hard link is `HARD_LINK`; past an install's limits for those files it stops before the write that would cross
  one: `TOO_MANY`, `TOO_LARGE`) into `<games>/.hermretro-installs/publish-*/`. The release's writes go there
  (`release.prepare_release`), then readiness runs on the copy with the library's `lastBuild` (scan, install checks,
  the ROM the last build of the game's sources, by the source digest the copy gave: the copied files' bytes and the
  leftovers read with the same no-follow reads, 50 MB of them at most; a linked source folder or file, a hard link,
  or one too large or unreadable leaves it unknown, `SOURCE_UNREADABLE`; a game written in C's digest is of the
  project file, `src/` and `assets/` in the copy, as its build stages them, and a link or a special file anywhere in
  the game's project file, `src/`, `assets/` or `art/`, listed as its build lists them, `c_sources`, is
  `SOURCE_UNREADABLE` with what to do, where a GB Studio game's publish leaves a link in `art/` out), and a `LICENSE`
  hermretro does not write
  (the user's own, or the one a remix inherited) that does not state the licence, or whose copyright line (CC0: its
  waiver) names another holder than the one being published (`licence.holders`), is `LICENSE_CONFLICT`.
- **The version** comes from the last publish record, never the card: the first is the card's `gameVersion`
  (`0.0.1` for a new game), each later one `next_version(last, bump)`. The licence is the call's, else the card's,
  else MIT; the copyright holder the call's; else, when the game's own `LICENSE` goes out as it is
  (`licenceKept`: a remix keeps its original author's), the card's `author`; else the card's `author` once published;
  else the GitHub name, else the login (never an `author` a remix inherited when hermretro writes the `LICENSE`).
- **The commit** (`publish_git`): a fresh repository beside the copy, its index written from the exact file list
  (`hash-object --no-filters`, `update-index --index-info`: no ignore rule or attribute applies, deleted files stay
  deleted), the recorded commit fetched as its only parent, author and committer the GitHub name with
  `<id>+<login>@users.noreply.github.com`; checked before the push (one parent, exactly the copy's blobs).
- **The push**: one `--atomic` push of `refs/heads/<branch>` and `refs/tags/v<version>`, the branch leased at the
  recorded commit (absent on a first publish), the tag leased absent, the token as a one-shot header. It goes
  only to a public repository of the signed-in account itself, under the very name asked for (`OTHER_ACCOUNT`: an
  organization's or another account's, refused before the skill would create it; `REPO_PRIVATE`; `REPO_RENAMED`). A
  first publish goes only to an existing repository the account may push to with no ref at all (`REPO_MISSING`,
  `NO_ACCESS`, `REPO_NOT_EMPTY`), on its default branch; an update only to the recorded repository (`OTHER_REPO`,
  `REPO_GONE`), on the recorded branch while it is the default (`BRANCH_CHANGED`), at the recorded commit
  (`REMOTE_MOVED`), with a new tag (`TAG_EXISTS`).
- **Recording**: before the push, the pending record; once GitHub has it, the same release writes in the game, then
  `record_publish` with the copy's payload digest (an edit made during the upload stays unpublished), then the pending
  record goes. A call that finds a pending record settles it first (`publish_settle`), once GitHub confirms it is the
  repository pushed to (its id; another id is `REPO_GONE`): its tag or branch at its commit finishes it (though the
  branch moved since: the branch check then refuses a further push), both refs as they were drop it, other refs are
  `REMOTE_MOVED`. While GitHub does not show the refs (no answer, or a 404, which a repository made private or
  another account's answers too), the record stays and the call is `PUBLISH_UNCONFIRMED` (a push whose connection
  failed, too): never reported as failed. A failed push leaves the game folder as it was.
- **`check`** answers what a push would do (`github`, `blocking`, `warnings`, `files`, `card` with `coverPath`,
  `version`, `repo` with its `state`, `licence`, `copyright`, `licenceKept`, `published`, `settled`), given the
  options the push will get (`changes` is scanned too); it writes nothing in the game or on
  GitHub, except finishing the record of an earlier push GitHub accepted. `settled` is the earlier push it settled
  (`finished` or `dropped`, its repository, version and link): a check that settles one answers only that, at once
  (no staging or readiness after it could lose it, and no next release is planned), and its `nextStep` reports that
  push. `NO_CHANGES` when nothing changed since
  the last publish, `NOT_YOURS` for an installed game (remix it first).

## Delete

`game_delete` (`delete_rpcs.py`, the logic `deletion.py`): `plan` says what each choice would do, `delete` runs one as
a job. A game of the user's own, or one downloaded alone, has one choice, everything; one downloaded with its source
has Game (its ROM: `build/game.gb[c]`, its symbols `build/game.gb[c].debug` and `build/web`), Source (its project
file and source folders; only with its
author's checksum, `rom.published`, and its checked ROM in place) and everything. Every choice also moves, first, the
previous version an installed game keeps for Go back, while no other library game is a copy of it (the same game id):
a copy's Delete leaves that, the update check's entry and the Chromatic records to the other. Everything goes to the
system trash (`backend/system/trash.py`; the plan's probe makes no trash folder); there is no permanent delete, and a
game outside the games folder or reached through a link, its previous version's too (`OUTSIDE_GAMES`), one holding
another (`NESTED_GAME`) or one with no usable trash (`NO_TRASH`) is refused.

The order: reserve the game (`install_swap.reserve`: `GAME_BUSY` while another change, an open chat or a page flash
holds it), check everything again (`CHANGED` when the game is not the planned one now; Source's checked ROM read again),
mark any cached reviews for removal, move the game files to the trash, remove its marked reviews, then the records
(`delete_records.py`; everything: `Registry.remove`, the update check's
entry, the Chromatic records (`device_records.forget`), then `library.game_deleted`, whose listeners remove the build
history and fence the image versions; Game: the recorded builds and `testBuild`; Source: `install.json` becomes a game
alone, `Registry.forget_game_chats`, then `library.game_deleted`; a failed step does not stop the others and ends the
job `DELETE_UNFINISHED`, naming it), then the chats, last (`delete_chats.py`: the current and former bindings, never
another game's or a pending one's, each conversation as Hermes's own reader says its delete reaches, each row deleted
by its exact id through `hermes sessions delete`, read again just before). A full delete keeps the games folder's lock
from its first move until its records are gone. A failed move or a stop leaves what moved in the trash and the rest in
place: the game's folder moves last, so its card stays and Delete runs again. If the cached reviews cannot be
marked, Delete returns `IO_ERROR` before moving the game. If the reviews cannot be removed after the moves, Delete
names them in `DELETE_UNFINISHED` and the cache retries their removal after the game's folder is gone.

## Install on Chromatic

`device_install` (`device_rpcs.py`) is the Games page's button: no chat and no agent turn, hermretro's own confirm
dialog every time. `flash_rules.py` says which ROM it may flash, from the game's own records (`advisory` for the page,
`checked` for the broker, which reads the bytes): a game of the user's own its current build, a downloaded game its
checked ROM exactly (with its source, only with its author's checksum or a build here of those bytes), a remix of a game
alone its kept ROM. The broker does the rest (`backend/broker/page_flash.py`). `device_records.py` holds what this
computer knows of the games it put on a Chromatic (`<hermretro home>/device/`): each game's newest page flash, and the
flash receipts the dialog's `Last flashed from this computer` reads.

