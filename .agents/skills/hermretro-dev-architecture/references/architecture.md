# How hermretro is built

hermretro is one Hermes plugin with two halves. The **agent half** (Python, `__init__.py` + `backend/`) gives
the agent the game-making tools; the **page half** (`desktop/plugin.js`, built from `page/`) is the
hermretro page in Hermes Desktop. Underneath both is the **engine**, hermretro's own MCP server, `hermretro-engine`, under
`engine/`, started from ModRetro's 1.0.34 (how to read its changes: `engine/CHANGES.md`; what was left out:
`THIRD_PARTY_NOTICES.md`; the files: `engine/contract/manifest.json`).

```
Hermes gateway (one process, every profile)                 per user, ~/.hermes/hermretro/
 ├─ __init__.register()  tools / skills / hooks / prompt     ├─ games/      the user's projects
 │   (only in the "hermretro" profile)  + page RPCs          ├─ library/    the Games shelf
 └─ backend/hermes/host  ── Unix socket ──►  broker ─────────┼─ .cache/    toolchain + prepared engine
                                              (one per user) └─ run/       socket, token, lock, logs
                                               ├─ engine worker (Node) per conversation lane
                                               └─ player server (loopback) for the page's emulator
```

## Map

Every folder in the repository.

| Folder | What it holds |
|---|---|
| `backend/` | Python backend, one folder per feature |
| `backend/system/` | Locations, file locking (`locks.py`), safe filesystem I/O (`safe_io.py`), and every Linux/macOS difference (stdlib only) |
| `backend/hermes/` | Everything that touches Hermes: tools, hooks, prompt, contracts, results, SQLite chat reads (`api_chats.py`) |
| `backend/toolchain/` | Stdlib-only toolchain provisioning, prepared-engine copies, install recovery, and first-run storage (shared by `broker/` and `setup/`) |
| `backend/broker/` | The per-user broker process and its engine workers, composed from collaborator classes (stdlib only) |
| `backend/setup/` | Setup page RPCs: first-run flow, removal, the studio profile, factory reset |
| `backend/library/` | Games and Build RPCs, the library (`Registry` + `RegistryStore`), game cards, the game tools |
| `backend/library/install/` | Installing and updating a game from a link |
| `backend/library/publish/` | Publishing a game to GitHub |
| `backend/assets/` | Game images for the Build page and their kept versions |
| `backend/history/` | Build history: a snapshot of a game after each build, and restoring one |
| `backend/benchmark/` | The Benchmark page (behind the `benchmark` flag): saved prompts, saved lineups, the remembered setup, and the batches it runs |
| `backend/player/` | The loopback server and RPCs (`player`, `skins_folder`, `captures`, `capture_image`) for the page's emulator |
| `page/` | Source of the Hermes Desktop page and the player frame script |
| `page/app/` | The page shell and page-wide plumbing (registry, page events and slots, RPC names, routing) |
| `page/pages/` | One folder per page, its tabs and areas inside |
| `page/shared/` | UI parts, styles, art and player helpers every page uses (imports no app/ or pages/) |
| `page/frame/` | The script injected into the emulator frame |
| `page/backgrounds/` | What pages draw behind them, one folder each (`hermretro-dev-backgrounds`) |
| `desktop/` | Generated page bundle (plugin.js) that Hermes Desktop loads |
| `art/` | Pictures the backend sends the page (`page_art`) rather than the bundle carrying them: the cartridge and the provider logos (`art/providers/`) |
| `player/` | The browser player served to the page, its device art and the generated frame script |
| `player/web/` | ModRetro's web player (vendored) |
| `player/skins/` | The emulator's device skins, one folder each (`skin.webp`, `skin.json`) (`hermretro-dev-skins`) |
| `engine/` | hermretro's engine, started from ModRetro's; changed in its `src/` modules (`src/entry.js` is the server's own); `dist/server.js` is built from them (`node tools/engine/bundle.mjs`) |
| `engine/CHANGES.md` | Where the engine came from and how to read hermretro's changes to it (`git log -- engine`); the engine has no version of its own |
| `engine/contract/` | The engine's tool contracts and file manifest; with `engine/CHANGES.md`, the record of the engine, outside its manifest and copies |
| `skills/` | Skills the plugin gives the agent |
| `skills/game-development/` | Making a game project |
| `skills/deployment/` | Getting a game onto a Chromatic |
| `skills/game-planning/` | Planning a game |
| `skills/hermretro-game-uploading/` | Publishing a game to GitHub, step by step |
| `skills/pixel-art/` | Drawing sprites and backgrounds |
| `skills/rom-debugging/` | Finding faults in a built ROM |
| `skills/setup/` | Setting up the toolchain and device |
| `profile/` | Files for the hermretro studio profile |
| `tests/` | Tests, mirroring the code layout; support.py holds the shared temp-folder helpers |
| `tests/backend/` | Python unit tests, one folder per backend feature |
| `tests/page/` | Page tests in jsdom, their harness and the browser preview |
| `tests/engine/` | The engine's tests, run with `node --test`, and Python tests of what it ships |
| `tests/tools/` | Tests of `tools/`, one folder per tool folder |
| `tests/repo/` | Repository-wide checks: names in lock step, version, file sizes, portability, documents |
| `tests/acceptance/` | The real-engine run through the broker |
| `tools/` | Developer tools; check.py runs every check |
| `tools/check/` | check.py's modules: its command line, one module per check, and their helpers |
| `tools/bundle/` | Builds page/ into the generated files and lints it (ESLint config and the boundary rules) |
| `tools/ci/` | Clean install, toolchain preparation and Hermes API checks used by CI |
| `tools/engine/` | Engine helpers: manifest, schema reconciliation (`--write`), the event catalog, the bundle built from the engine's modules (`bundle.mjs`) |
| `tools/debug/` | Debugging helpers for a running gateway |
| `tools/dev/` | The development loop against the local Hermes: live checkout, plugin reload, page watch and live preview, and the sandbox (a private Hermes with a scripted model and a headless browser) (python tools/dev) |
| `tools/npm/` | Unified pinned npm tools for page bundling, engine bundling, ESLint, acorn, and jsdom |
| `tools/py/` | Pinned Python tools for development only (ruff) and their settings |
| `.agents/skills/` | The development skills: how to work on hermretro (`.claude/skills` links here) |
| `.github/` | CI workflows, templates and community files |
| `.github/workflows/` | CI, integration and nightly workflows |
| `.github/actions/` | Shared workflow steps |
| `.github/ISSUE_TEMPLATE/` | Issue forms |

## The agent half

The backend is one folder per feature (`backend/features.py` lists them in registration order). Each feature
**declares** what it adds to Hermes in its own folder, **exposes** what other features may use in its front door
(`__init__.py`: `__all__`, and the events it emits in `EVENTS`), and **reacts** to other features in
`listeners.py`. `backend/system/` (the machine) and `backend/hermes/` (everything that touches Hermes) are shared
layers. Each feature's `README.md` lists its RPCs, tools, hooks and events.

| Feature | Declares | Front door / events |
|---|---|---|
| `backend/hermes/` | the engine tools (`tools.py`), `pre_tool_call` (hardware approvals, and every publish's push), `subagent_start`, `subagent_stop`, `post_tool_call`, `post_compaction` (where a chat stands after a compaction, `chat_state.py`, carried by the next engine result) (`hooks.py`), the skills and the `hermretro.guide` section (`prompt.py`) | `host.py` (shared helpers: data folder, profile, library, the chat's project, broker client, and for a hook `tool_result_payload` and `library_game_for`), `declare.py`; `api.py` is the one door to Hermes (with `api_chats.py`, a profile's chats, whose names it answers) |
| `backend/toolchain/` | nothing (stdlib-only shared layer) | `install_progress`, `download_bytes`, `seed_toolchain_cache`, `select_engine`, `hold_copy`, `prune_prepared_copies`, `first_run_store`, `provision`, `prepared_copies`, `recovery`, `progress`, `copy_lease`, `seed`; no events |
| `backend/setup/` | RPCs `first_run`, `status`, `plugin_setting`, `doctor`, `studio_profile`, `studio_claude_sign_in`, `install`, `remove_tools`, `releases`, `page_art` (`rpcs.py`), `reset_plan`, `reset` (`reset_rpcs.py`); tool `chromatic_studio_device_cli`; `pre_tool_call` (the CLI download's approval); `@on_studio_start` (`hooks.py`) | nothing (`__all__ = []`); no events |
| `backend/library/` | RPCs `games`, `game_build_status`, `game_image`, `game_thumb`, `presentations`, `build` (`rpcs.py`), and the downloaded games' `game_inspect`, `game_install`, `game_update`, `game_go_back`, `game_updates`, `game_jobs` (`install/install_rpcs.py`), the Games page's `game_delete` (`delete_rpcs.py`) and `device_install` (Install on Chromatic, `device_rpcs.py`); tools `chromatic_present_game`, `chromatic_game_info`, `chromatic_playtest`, `chromatic_build_report`, `chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress` (`stage_tools.py`; the session's state in `plan_stages.py`, its cards in `plan_cards.py`), `chromatic_game_publish`; `pre_llm_call` (the Build conversation's context, and the kind of game any other studio chat makes, kept for it), `post_compaction` (those follow a conversation into its next session), `pre_tool_call` (publish push approvals, Hermes's file tools kept out of a game's `.hermretro/`, and out of a library game's folder except from its own conversation; a Plan first game's tools held while its planning session waits for the user); `@on_studio_start` (`hooks.py`) | the library (`Registry`, `game_id`, `canonical_rom`, `publish_preview`, `plays_game_rom`, `folder_lock`, `cover_path`, `cover_image`, `engine_path`, `web_export_metadata`, `after_build`, `decode_png`, `project_title`, and for the factory reset `changes_paused`, `SwapError`, `install_review_bytes`, `clear_install_reviews`, `UPDATE_FILES`, …; `chat_allowed`, `flash_rules`, `device_records` for the broker's page flash; `new_game_kind`, `NEW_PROJECT` for the kind a New Game conversation creates, `Registry.kept_kind` for any other chat's, `started_kind` for the kind a game started with the switches read makes, `descriptor_name` for the name a project file's bytes give a game); `library.build_reported`, `library.game_moved`, `library.game_deleted` |
| `backend/assets/` | RPCs `asset`, `asset_info`, `asset_restore`, `assets`; `post_llm_call`, `post_tool_call` (kept image versions) | `reset_places`; listens to `library.build_reported`, `library.game_moved`, `library.game_deleted` (the fence, `fence.py`) |
| `backend/history/` | RPCs `builds`, `build_restore`; `post_tool_call` (a snapshot after each build); listens to `library.game_moved`, `library.game_deleted` | `reset_places` |
| `backend/benchmark/` | RPCs `benchmark`, `benchmark_prompt_save`, `benchmark_prompt_delete`, `benchmark_setup_save`, `benchmark_lineup_save`, `benchmark_lineup_delete`, `benchmark_run_start`, `benchmark_run_stop`, `benchmark_runs`, `benchmark_run`, `benchmark_cover`, `benchmark_play`, `benchmark_rate`, `benchmark_timeline`, `benchmark_transcript`, `benchmark_compare`, `benchmark_export`, `benchmark_keep`, `benchmark_batch_delete` (each `NOT_STUDIO` outside the studio profile and `FLAG_OFF` while the `benchmark` flag is off); `post_tool_call` (a run's tool calls); `@on_studio_start` (`rpcs.py`) | the factory reset's part (`reset_places`, `reset_refusal`, `batches_paused`, `StoreError`); what a batch's chat may reach (`session_of`, `destination`, `selection_refusal`, `project_refusal`, `hardware_refusal`, `EMULATOR_ONLY`, and `made_in`, the kind a batch's chat makes its game in; standard library only, the broker imports it); no events |
| `backend/player/` | RPCs `player`, `skins_folder`, `captures`, `capture_image` (`rpcs.py`) | the loopback player server (`CAPTURES_DIR`, `get_server`, `guest_url`, `game_build`, …) |
| `backend/broker/` | nothing (a separate process) | the client (`LOG_FILES`, `ensure_broker`, `try_connect`, `game_hold`, `test_build`, `page_flash_request`, `BrokerUnavailable`, `BrokerNotRunning`, `BrokerRestarting`, `OtherCopyBusy`) |
| `backend/system/` | nothing | a shared layer: `paths.py`, `node_discovery.py`, `engine_tree.py`, `engine_check.py`, `fingerprint.py`, `host.py`, `events.py`, `hermes_home.py`, `trash.py` (the system trash) |

`__init__.register()` collects every feature's declarations (`backend/hermes/declare.py`) in `features.py` order:
the page's RPCs in every profile; tools, skills, hooks and the prompt section only in the `hermretro` profile. A
hook several features declare is registered once and calls each in feature order (`declare.chain`).
`tests/backend/hermes/test_registration.py` checks what each profile gets and that what Hermes runs is usable
(callable handlers, each hook once, skills under their folder names, the guide within its limit);
`tests/repo/test_lockstep.py` checks the manifest names the tools and hooks that register.

How features may connect is checked by `tests/repo/test_boundaries.py`: a module imports the standard library,
its own feature, the shared layers, and another feature only through its front door's `__all__`;
`backend/system/` imports nothing above it (Hermes's answer for its home is handed down through
`system/hermes_home.py` when `backend.hermes` is imported); events are declared once by their owner, emitted only
by it, and listened to from `listeners.py`.

So a value (a constant, a function, a class) that another feature reads is imported into the owner's front door
`backend/<owner>/__init__.py` and listed in its `__all__`, and the reader writes `from ..<owner> import NAME` (inside
the owner, `from .module import NAME`). Importing it from the module that defines it
(`from ..<owner>.module import NAME`) fails the boundary test, even when the module is public-looking.

### Adding things

| To add | Touch |
|---|---|
| an RPC | `backend/<feature>/rpcs.py`: `@rpc("name") def rpc_name(ctx)`, and a section in `.agents/skills/hermretro-dev-architecture/references/contract.md`. Then `node tools/bundle/bundle.mjs` (regenerates the page's names, `RPC_<NAME>` in `page/app/rpc-names.js`). |
| a plugin tool | `backend/<feature>/tools.py`: schema, handler, `Tool(SCHEMA, handler, step_words=(…))` in `TOOLS`; `plugin.yaml` `provides_tools`. Then the page's `step-words.js` (checked against `step_words`), `.agents/skills/hermretro-dev-architecture/references/contract.md`. A tool about the selected game resolves the project with `tool_project(tool, args, kwargs)`, then its library game with `host.library_game_for([root])`, and answers failures with `tool_error(message, code, next_step)` (`from ..hermes.tool_args import tool_error, tool_project`); `tool_project` keeps a game's Build conversation to its own game. A tool that calls engine tools does so as the chat with `host.engine_call(tool, args, kwargs)` (the broker's response and the chat's note after a compaction; `backend/library/playtest_tools.py`) |
| a split of a big `rpcs.py` | move each handler factory into `backend/<feature>/<topic>_rpcs.py` as `def rpc_<name>(ctx)`; `rpcs.py` keeps every `@rpc("<name>")` declaration, now `def rpc_<name>(ctx): return _<topic>_rpcs_mod.rpc_<name>(ctx)` after `from . import <topic>_rpcs as _<topic>_rpcs_mod` (the page's names and the lock-step test read only `rpcs.py`) |
| a hook | `backend/<feature>/hooks.py`: `@hook("name")`; a name no feature hooked before also goes in `plugin.yaml` `provides_hooks`. A `post_tool_call` hook reads an engine tool's result with `host.tool_result_payload(result)` (the JSON text or the multimodal envelope's summary, as a dict) and finds its library game with `host.library_game_for(paths)` (`(game id, root)` of the game containing the first matching path; `backend/history/hooks.py` passes the result's `projectRoot`, the `projectPath` argument and the chat's project). A test of a chained hook asserts only the relative order it needs, so a feature's new callback does not break it |
| an event | the owner's front door `EVENTS` + `emit(...)` where it happens: something the broker does is announced from the gateway side (the broker stays standard library only and emits nothing), in the RPC or hook that first learns of it, once per occurrence; listeners in `backend/<other>/listeners.py` with `@on(...)`. A listener goes in each feature that reacts (not `broker` or `system`, which stay standard library only) |
| state a listener keeps | a module-level value in the feature's own module (where the listener lives, or the module it calls), with a reader function beside it (listeners run in the emitting process, so this value is per process: the gateway, a plugin host and a turn process each hold their own); export the reader in the front door's `__all__` only when another feature reads it (then as the row below). Not on `host` or another feature's module. State another process must read (the broker, the player, another Hermes process) is a file under `backend.system.paths.hermretro_home()`, written atomically with `paths.write_json_atomic(path, data)` (a temp file beside it, then `os.replace`), not module state |
| a name exported from a feature's front door (a value other features read) | import it in the owner's `backend/<owner>/__init__.py` and add it to `__all__` (`tests/repo/test_boundaries.py` checks only these two); by hand also: that docstring's "Front door:" line when it says nothing is exported, the owner README's `## Front door` line, and the owner's "Front door / events" cell in the table above. Readers import `from ..<owner> import NAME` |
| a module split or renamed inside a feature | as "Splitting a module" below: the feature README's module list (its opening paragraph) and any mention in `.agents/skills/hermretro-dev-architecture/references/architecture.md`; `tests/repo/test_doc_pointers.py` fails on a backtick-quoted `backend/` or `page/` path that no longer exists |
| a feature | `backend/<name>/` with `__init__.py` (docstring, `__all__`, `EVENTS`), `README.md` and its declaration files; one line in `backend/features.py`; its line in the Map above; tests in `tests/backend/<name>/`. |

Each feature's row in the table above lists what it registers: a new RPC or tool goes in its Declares cell and a new
event in its Front door / events cell, along with the feature's README.

**Splitting a module.** The new module goes next to the old one in the same feature folder
(`backend/<feature>/<new>.py`). Update every caller to import from it, or, when tests or other features still use the
moved names through the old module, import them back there with `# noqa: F401 - re-exported`. Move the moved code's
tests to `tests/backend/<feature>/test_<new>.py`. Then change the feature README's module list and any doc that
names the old module for the moved code (`tests/repo/test_doc_pointers.py` checks the paths they name); `git grep`
the old module's path too, for comments and docs that name it without backticks. Splitting or renaming, the new
module's name can shadow a local or parameter of the same name in its users (`from . import progress` in a function
with a `progress` variable): `git grep -w <new>` across `backend/`, `tools/` and `tests/`
and rename those locals first. A split can rename log lines: the
modules that log with `logging.getLogger(__name__)` (`backend/player/server.py`, `backend/system/events.py`,
`backend/hermes/host.py`) name their logger after the module, so moved code logs under the new name; say so in the
pull request body. The rest log through `host.logger` and keep its name.

Other modules worth knowing: `backend/library/studio_rpcs.py` (what the Games page's studio-only RPCs share: the
profile check, the params, a job under a request id), `backend/library/deletion.py`, `delete_records.py` and `delete_chats.py`
(Delete: the trash, then the records, then the chats, as Hermes deletes them), `backend/library/flash_rules.py` (which ROM Install on
Chromatic may flash), `backend/library/device_records.py` (the page flash records and flash receipts),
`backend/broker/page_flash.py`, `flash_follow.py` and `flash_receipts.py` (the broker's Install on Chromatic: its
session, single-use confirmation, followed write and Check), `backend/library/jobs.py` (the long changes to one game, run beside the RPC that starts
them, in memory: one admission per request id, the RPC's context carried to the job's thread),
`backend/library/install/install_swap.py` (`reserve(root, workers)`: the game id and library path locks without waiting, then the broker's hold;
and the change of a game's folder in its own `recovered/` folder), `backend/library/install/install_previous.py` (the previous
version kept for Go back), `backend/system/profiles.py` (the studio profile's name and rule; `host.serves_studio(ctx)`
for a studio-only RPC), `backend/hermes/contracts.py` (pinned tool contracts → Hermes schemas),
`backend/hermes/results.py` (a broker answer → a tool result, images saved), `backend/toolchain/provision.py`
(ModRetro's CLI, pinned SHA-256; making a prepared engine copy), `backend/toolchain/prepared_copies.py` (choosing the copy a worker starts from, remaking this engine's, removing the copies no worker runs in), `backend/setup/downloads.py` (removing downloads), `backend/broker/broker.py` (the single authority: identity,
admission, the hardware gate), `lane.py` (a conversation's engine worker and writer leases), `selection.py` (which projects it may open, ownership), `installed.py` (installed games' conversations, `test_build`), `holds.py` (a game held while its files change; the broker does not stop meanwhile), `control.py`
(control ops, the page's install, a game's recordings pruned once it is idle), `page_flash.py` (control op `page_flash`, the Games page's Install on Chromatic), `lifecycle.py` (admission, shutdown, retirement, notices), `server.py` (the user-only Unix socket), `client.py` (finds or starts the
broker; refuses a stale one), `backend/system/paths.py` (every location, the version), `backend/system/fingerprint.py` (the code fingerprint).

Modules the broker imports stay standard-library only: the broker runs as `python -m backend.broker` with a
minimal environment and no Hermes on its path, so nothing it reaches may import `backend/hermes/`, a feature's
`rpcs.py`, `tools.py`, `hooks.py` or `listeners.py`, or emit events (`tests/repo/test_broker_imports.py` walks its
imports; there are no exceptions).

**Why a broker.** Engine workers are expensive (about 300 MB each), a project may only have one writer, and
Hermes runs many chats (and profiles) in one gateway process. One broker per user owns all of that; the
gateway talks to it over a private Unix socket with a token. A client replaces it when the backend's code on disk
changes (the fingerprint covers every Python file under `backend/`, `__init__.py`, `plugin.yaml`, the engine's
`package.json` and manifest, and the pinned `tools.json`: what the plugin reads as it loads (and the engine's
`package.json`, which released gateways hash), so an engine change
retires it too; a prepared engine copy holds exactly the engine its process loaded, checked before it is published),
and likewise when
its handshake shows its new workers cannot start (its `node` was removed, or `temp_ok` is false while the
client's TMPDIR would work): it asks `{"op": "shutdown", "replace": true}`. The broker's life is one state under its
table lock (`backend/broker/lifecycle.py`): serving, retiring, stopping. Work (a call, the page's install start,
doctor) is admitted under that lock and counted until its answer has been written. Retiring, it admits nothing
(`RESTARTING`) and answers `RETIRING` (the client raises `BrokerRestarting`; an engine tool call waits for the new
broker up to two minutes in all, `backend/hermes/host.py`) until nothing it must finish runs: admitted work, the
page's install, and for up to 15 minutes engine work whose outcome is unknown (a call that timed out), a recording a
call started and a browser preview someone records or saves in (it asks the engine to close each preview itself
first). Idle workers do not keep it (a worker it started would run the new engine against the contracts it loaded,
`ENGINE_PIN_MISMATCH`): they close with it, and each of their conversations is told on its first call to a later
broker (`notices.json` in the run folder, kept until a call's answer has carried it). A plain shutdown (Setup's
removal, another copy) is decided under the same lock and refused while anything runs or a worker lives. A broker
from before `replace` answers it busy and is never dispatched to (`BrokerRestarting` that does not wait). The broker
reads its fingerprint once, at start, and its handshake names it as `loaded_code_fingerprint`; the client compares
that with the files on disk now, so a broker an update rewrote underneath is told apart from a new one. The
handshake's `loaded_fingerprint` is the same code by the releases' rule (`fingerprint.release_fingerprint`: `backend/` and
`plugin.yaml` only), the field their clients compare: a gateway of a release, not yet restarted after an update, keeps
the broker the new files start instead of shutting each one down.

## The page half

`page/` is the source: `app/` (shell and the page-wide plumbing), one folder per page under `pages/` with its
tabs and areas inside, `shared/` and `frame/`, joined by import aliases (rules in `.agents/skills/hermretro-dev-page/references/source.md`, "The page's source");
`tools/bundle/bundle.mjs` builds it into two committed files: `desktop/plugin.js` (the page, one ESM file, because
Hermes's loader evaluates exactly one file that may import only the SDK and React) and `player/frame-shim.js`
(injected into the emulator frame). Installs run no build step, so the built files are committed and CI proves
they match the source.

Pages declare themselves: `page/pages/index.js` lists them (one line each), each page's `index.js` is its
descriptor and front door, and the shell (`page/app/`) builds the nav, routing, tab bars and stylesheet from
that list. Pages connect only through what another page exposes: its front door's exports, page events
(`app/events.js`) and UI slots (`app/slots.js`); ESLint (`python tools/check.py lint`) enforces the import
boundaries. How to add a page, tab, event or slot: `.agents/skills/hermretro-dev-page/references/adding.md`, "Adding to the page".

The page talks to the backend only through `plugin.hermretro.*` RPCs (names in `page/app/rpc.js`, generated
from the backend's `@rpc` declarations; shapes in `.agents/skills/hermretro-dev-architecture/references/contract.md`). Build chats are ordinary Hermes sessions in the `hermretro` profile, driven through
the gateway (`page/pages/build/chat/`), never in another profile (`app/routing.js` `studioTarget()`).

## Where state lives

All of hermretro's own per-user state is in `~/.hermes/hermretro/` (see the README), shared by every profile and
left alone by plugin updates and removal. The engine adds one folder of its own once a Chromatic is used:
`~/.codex-gb-studio/chromatic/` (device-operation journal). The device CLI is unpacked in the prepared engine copy
(`.cache/engine-<digest>/`), whose `package.json` names no packed format, so the engine never unpacks
it into `~/.modretro-chromatic-runtime/` as ModRetro's packed plugin does. A copy for a new engine is made from an
earlier one's CLI. Every worker running in a copy holds its lease (`engine-<name>.lease` beside it, `copy_lease.py`)
for as long as it runs, the engine process and its server inheriting it, so nothing removes or replaces a copy a worker
uses: `prune_prepared_copies` (after a refresh, and as a broker starts) removes the other engines' copies of the same CLI
build whose leases are free once this engine's copy verifies, a repair of a copy in use is refused (`IN_USE`), and emptying the download
folder is refused while a game still runs from it. A copy from before leases (no lease file) is left to Setup's removal.
Downloaded games keep, beside the games, `<games>/.hermretro-installs/`: the id and games locks, `previous/<id>/` (the
version Go back restores) and `recovered/<folder>-<UTC time>/` (each change's own folder, removed once it holds
nothing of the user's: what a failure or a stop left, named by `RECOVERY_NEEDED`); the update check's cache is
`<library>/updates.json` (with `updates.lock` and `updates.batch.lock`), and `run/changes.lock` keeps the factory
reset and every change of the games apart. The gateway keeps a private, bounded archive of recently inspected
payloads, and of those an update asked about, under `<hermretro home>/install-reviews/`, with its inventory in
memory. Jobs are in the gateway's memory only. `<hermretro home>/device/` holds
what this computer put on a Chromatic (`page-flash.json`, `flashes.json`, written by the broker and, to forget a
deleted game, by Delete in the gateway, under the records' lock: `backend/library/device_records.py`). Delete moves to
the system trash (`backend/system/trash.py`), and fences a deleted game's image versions in the profile's
`asset-versions/deleted.json`. Per-profile state (saved frames, asset versions) is in that profile's
`plugin-data/hermretro/`. The benchmark's prompts, lineups and batches (each run's records and the game it made) are in
`<hermretro home>/benchmark/` (`backend/benchmark/README.md`), apart from the library. Nothing is written into the plugin folder.

A file identity that is saved and compared after a restart (a record, a marker) is made with
`backend/system/file_identity.py` (`inode`, `stamp`) and compared with `file_identity.same`, never `==`: btrfs
renumbers a subvolume's `st_dev` when it is mounted, so the saved device number is kept (released code reads that
shape) but never compared. Capture copies carry it in their names and receipts the same way: `capture_staging` finds
them by the captures folder's inode and the stage's, and keeps a receipt whose stage is not in the folder it cleans.
A comparison inside one process keeps the whole stat (`os.path.samestat`).

## What runs where

| Process | Started by | Lives |
|---|---|---|
| Gateway | Hermes | The plugin's Python is imported here |
| Broker | first tool call or page install | Until idle 10 min, with conversation state kept for at least 30 min after worker use; own systemd scope on Linux when the gateway is a service |
| Engine workers | the broker, per conversation lane | Ordinary workers close after five idle minutes, or after one idle minute when more than four workers live. Active work is protected. Engine previews get two idle hours and must confirm closure is safe. |
| Player server | the broker's lane / the page | With its lane |
