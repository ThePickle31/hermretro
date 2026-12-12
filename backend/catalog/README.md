# backend/catalog

The broker, gateway and player share game records and checks through the catalog. The
[library](../library/README.md) connects them to page requests, tools and hooks. The
[game data reference](../../.agents/skills/hermretro-dev-architecture/references/game-data.md)
describes the game card, the object the page receives and the publishing contract.

- `games.py` owns the library registry domain operations, backed by `store.py` (`RegistryStore`, locked atomic JSON storage) and `observe.py` (broker call observation). `bindings.py` handles Build conversation
  ownership, session aliases, pending New Game records and the game's linked chat.
- `plan_stages.py` keeps a Plan first game's planning session: the questions asked, the seven review stages and
  the ones approved, the plan panel's lines, the build's tasks, and which tools wait for the user.
  `backend/library/workflow/plan_cards.py` checks each stage's card (the brief, the option pictures, the tuning) and reads the session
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
  took on their own evidence (`verified`, tied to the ROM and the check's words); `backend/library/workflow/playtest_run.py` replays them
  on the game's ROM, one `emulator_replay` per check that judges and finishes itself in the engine. `pipeline.py` is
  the gate `chromatic_present_game` and `chromatic_build_report` hold a game to (its ROM the last build of its
  sources, its bound checks and F1 passed on it) and what a build left to replay (`after_build`). `recordings.py`
  says which recordings are kept and prunes the rest once the broker finds the game idle (`recordings.prune`,
  [retention rules](../../.agents/skills/hermretro-dev-architecture/references/playtesting.md)); the tools that read recordings hold its lock.
- `backend/library/install/installs.py` installs and updates a game [from a link](../library/README.md#installing-a-game-from-a-link): `install/install_source.py` (links), `install/install_git.py` (git,
  and a GitHub game's card at a commit), `install/install_check.py` (what a fetched game must be), `cartridge.py` (a ROM a
  Chromatic cartridge can hold), `backend/library/install/install_steps.py` (the fetch, payload and record steps an install and an update
  share), `install/install_stage.py` (short-lived payloads from inspected links), `backend/library/install/install_update.py` (an update and a go back,
  in order), `install/install_locks.py` (the id and games locks, and
  the factory reset's pause of them), `backend/library/install/install_swap.py` (the reservation and the change of a game's folder),
  `backend/library/install/install_carry.py` (carrying the user's files), `install/install_previous.py` (the previous version kept for Go back),
  `install/install_updates.py` (the update check and its cache), `backend/library/game_workers.py` (the broker's hold on the game),
  `backend/library/jobs.py` (the long changes, run beside their RPC) and `backend/library/install/install_rpcs.py` (the Games page's RPCs for them);
  `backend/library/studio_rpcs.py` is what those studio-only RPCs share.
- [Delete](../library/README.md#delete): `backend/library/deletion.py` (what each choice moves to the system trash, and its order), `backend/library/delete_records.py` (the
  records each choice removes), `backend/library/delete_chats.py` (the chats it deletes, as Hermes deletes them) and `backend/library/delete_rpcs.py`
  (`game_delete`).
- [Install on Chromatic](../library/README.md#install-on-chromatic): `flash_rules.py` (which ROM the page may flash), `device_records.py` (the page flash
  records and flash receipts the broker writes, which Delete empties of a deleted game) and `backend/library/device_rpcs.py` (`device_install`).
- `backend/library/publish/publish_game.py` [shares Source or Game only](../library/README.md#export-and-github-sharing): `backend/library/publish/publish_copy.py` (the private copy it is made
  from and the release's writes), `backend/library/publish/publish_git.py` (the commit and the atomic push), `publish/publish_github.py` (`gh`: the
  signed-in account, a repository's state), `backend/library/publish/publish_settle.py` (a push whose outcome was not recorded) and
  `backend/library/publish/publish_tools.py` (`chromatic_game_publish`).
- `backend/library/rpcs.py`, `backend/library/hooks.py` and `backend/library/tools.py` connect the library to the page and Hermes.

## Front door

`backend/catalog/__init__.py` lists the names and modules exported by `backend.catalog`.
Import these from the feature root. The broker and player load the catalog without Hermes.

- `Registry`, `game_id` and `valid_id` identify games. `bindings.chats_allowed` decides whether one can
  have a conversation. `bindings.NEW_PROJECT` and `bindings.new_game_kind` determine which creator
  a pending New Game conversation can use. `started_kind` reads the flags at the start of a game or
  Benchmark batch and selects `gbdk` with Custom games on. `bindings.kind` applies that decision to a new game.
- `game_project_file` and `descriptors` follow the engine's project rule. A `.gbsproj` in any letter case
  wins, then a top-level `gbdk.json`. Files and links count. Directories do not. The broker checks
  that the real file stays inside the game before selection. `project.descriptor_name` reads the title
  from bytes supplied by the caller, subject to `project.MAX_C_PROJECT_BYTES` for C projects.
- `project` holds `ROM_STEM`, `canonical_rom`, `built_rom_sha256`, `written_in_c` and the web export
  helpers (`has_web_export`, `web_dir`, `web_export_metadata`). `BUILD_SOURCES` is the engine's `_meta`
  key for the source digest of a C build. `freshness` checks source digests and whether the web export
  plays the game's ROM. `play` verifies installed games and chooses playback. `install_build` records
  the user's build consent and the test build result.
- `pipeline_state` and `pipeline.after_build` give presentation, Build and Benchmark the same verdict
  and outstanding checks. `release.publish_preview` supplies the approval prompt. `layout` reads game
  identities and versions. `flash_rules` and `device_records` handle the broker's page flash.
- `game_card.folder_lock` protects the game folder. `game_cover` owns cover paths, size limits
  and conversion of the caller's image bytes to a data URL. `cartridge.MAX_ROM_BYTES` bounds a ROM.
  `keep.keep_project` and `keep.kept_from` handle [a game made elsewhere](../library/README.md#keeping-a-game-made-elsewhere).
- Factory reset calls `install_locks.changes_paused` before clearing games. `install_locks.STATE` names
  the install records. `install_stage.cache_bytes` and `install_stage.clear_cache` track reviewed downloads.
  `reset_places` names the library's thumbnails, saves and update cache. Studio startup calls `start_cleanup`
  to remove expired reviews.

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

Every build of a project writes one ROM, `project.canonical_rom(root)`: `build/game.gbc`,
or for a GB Studio project `build/game.gb` when `project/settings.gbsres` says `colorMode: "mono"`. The broker sets `chromatic_rom_build`'s
`outputPath` to it and refuses any other (`game_rom_arguments` in `backend/broker/dispatch.py`, code `ROM_PATH`); a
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
  (`project.GAME_FILES`). Game only requires a valid current ROM. It checks any project's build inputs, but only
  Source requires a publishable project layout. Without a project or build inputs, the ROM must match both
  the last successful build and the card. Source includes the ROM when available and omits
  its path, checksum and build provenance otherwise. The ROM path is `project.canonical_rom(root)`, or for a game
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

`backend/library/publish/package.py` selects the outgoing files after checking the ROM against the build inputs,
cartridge and card checksum. A public release needs a complete card, license and original README. A playable
release also passes installation checks. An unfinished Source project still passes layout, size and file checks.
Both modes scan the selected manifest
(`backend/library/publish/publish_scan.py`: secrets and home-folder paths, in text and in the printable strings of binary files, hard links,
files an install would refuse, and the code under `plugins/`).
`release.py` is what a publish holds and records (nothing reaches the network): `prepare_release(root, version, notes,
fields=, date=)` (the release's writes: `gameVersion` and `fields` in the card, the version's changelog entry, added first
once and never in place of another section (`with_entry`), `organization.tidy` and `layout.ensure`), `files(root, source=...)` (exactly what to
commit: no hidden files, links or linked folders), and after the push `record_publish` (`.hermretro/publish.json`:
`{repo, repoId, branch, tag, commit, version, source, everSource, history, files, baseline, payload, t}`, `payload` the `payload_digest` of the copy that went
out, `baseline` the local comparison digest and `everSource` retained across the 30-entry history limit); `published`, `unpublished_changes` and `next_version` read it. `record_pending`, `pending` and `clear_pending`
keep a push under way (`.hermretro/publish-pending.json`: `{repo, repoId, branch, old, commit, tag, version, release,
source, original, baseline, files, payload, t}`, no credential). `record_install`/`installed` keep where an installed game came from, and `local_edits`
compares the game's files with its `fingerprint` (`installed_digest`).

`licence.py` holds the licences a card may name (`LICENSES`) and the `LICENSE` text of each; `layout.ensure` writes
it (never over a `LICENSE` of the user's own; the digests of those it wrote are `.hermretro/licence.json`, which an
update never carries; in a game made here the engine template's `LICENSE`, GB Studio's own that every new game starts with, is replaced;
an installed game's `LICENSE` is always its author's). After each successful build of a game's ROM, `build_record.record_build` records that file's
`romSha256` and `builtWith` (hermretro's version with the engine's identity, and GB Studio's version and commit when the CLI the build ran is the one the
toolchain's setup installed) in `game.json`; `layout.ensure` gives an older game its `format`. Two library folders that hold
one game (one id) carry `duplicateId` in the games RPC.


## Tests

Registry and game tests live in `tests/backend/library/`.
