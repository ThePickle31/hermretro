# backend/history

Build history: after each successful build of a library game, a snapshot of its files (`snapshots.py`, pure functions over paths), listed and restored from the Build page.

Only successful builds are kept here; whether each build passed is recorded by the library (`games.json` `lastBuild.ok`, `backend/library/README.md`).

## What it adds

- RPCs (`rpcs.py`): `builds`, `build_restore`, and `compactions` (what each compaction of a Build chat put in the earlier messages' place, read from the profile's Hermes store through `backend/hermes/api.py` `chat_compactions`, never written to; the Build page's "Context compacted" rows open to it).
- Tools: none.
- Hooks (`hooks.py`): `post_tool_call` — after a successful `chromatic_rom_build` of a library game, keeps a snapshot (chained after assets' `post_tool_call`).
- Events emitted: `history.build_kept`. Listens to: `library.game_moved` (`listeners.py`, `moved.py`: an installed game's edited copy that became a game of its own takes its snapshots to its new library id, each labelled with the remix's library id and game id, whole or not at all, and back the same way when Keep both is undone; another game's snapshots at the old id keep theirs), `library.game_deleted` (a deleted game, or its deleted source, leaves no snapshots). A snapshot names its game's identity: another game that takes the folder later never lists or restores it, and a game without its source restores nothing (`NO_SOURCE`).
- A restore holds the game folder's lock (`library.folder_lock`), so it never runs while an installed game's update replaces the game's files.

- Snapshots live in `<plugin data dir>/snapshots/<game>/<ms>/`, under the profile's Hermes plugin data folder
  (`host._data_dir()`). Numeric snapshot folders use Unix milliseconds and are pruned to the newest 30, with
  the selected snapshot and backup protected during restore. In tests, `isolated_home(self)` from
  `tests/support.py` moves this folder.
- A new snapshot can clone unchanged files of at least 4 KiB from the newest verified snapshot. Filesystems with
  copy-on-write cloning share data blocks between separate files. Smaller files and files that cannot be cloned
  are copied from the live project. Both paths verify the staged contents and recheck the live file stamps before
  publishing. Each snapshot remains usable on its own after pruning.

A successful ROM build's tool result carries a unique `buildRef`. The history hook adds it to the kept
snapshot's `buildRefs`, including when unchanged files reuse an existing snapshot. It also records the
Hermes tool call ID for the game's bound conversation. When a compact resume omits the body, the
Build page matches the call ID and exact result timestamp against a stored result that carries the
same reference. Without a confirmed match the outcome is unknown and Restore is disabled for that
numbered build. The menu lists unmatched legacy snapshots and before-restore backups by date and time.
Selecting one restores that snapshot by ID through the same validation and backup steps.

## What `build_restore` answers

- `NO_GAME`, `MISSING`, `INVALID_SNAPSHOT`, `TOO_LARGE` and `BACKUP_FAILED` are preflight failures. The project
  is untouched. A restore rejects a redirected library path, checks the selected build reference or
  historical occurrence, and validates the saved file count, bytes and fingerprint. It verifies the
  names and contents on disk before publishing the current project's backup and holds the per-game lock
  through restore and pruning. Before replacement or deletion it checks the live bytes against the backup,
  scans opened ancestor folders again for nested-game markers, and rechecks the live file identity. It records stamp changes
  caused by removing hard links and verifies the remaining links against the updated stamp and the
  original bytes. Before reporting success it compares the project's paths and contents with the saved
  files, then rechecks each measured file's identity, size and timestamps to catch edits during that
  scan. A new file that appeared during restore is left in place and reported as a conflict.
- A complete restore returns `{ok: true, restored, backup, changed, removed}`. `PARTIAL` returns
  `ok: false` with those snapshot IDs and counts plus the first 20 file problems. The backed-up files
  remain available, and a conflict leaves the live file in place. A reused snapshot records the backup's
  date and restore target alongside its build references. Unexpected errors return `ERROR` and are logged.
- The Build page shows the backup ID and first file problem for an incomplete restore. It asks the agent to rebuild
  after a complete restore and reports a rebuild submission failure separately. Reopening Builds shows
  the backup for a manual restore.

## Front door

`backend.history` exports nothing.

## Tests

`tests/backend/history/` covers snapshots and builds, restore preflight and partial failures, snapshot
limits, and the `history.build_kept` event (`test_snapshots.py`, from the hook that emits it).

## Adding here

- an RPC: add the `@rpc("<name>")` handler in `rpcs.py` (a factory returning the handler `(params, **kwargs)` that answers `{ok, ...}` and never raises), its test, its `.agents/skills/hermretro-dev-architecture/references/contract.md` section and this README's line, then run `node tools/bundle/bundle.mjs` (it regenerates `page/app/rpc-names.js`). RPC names are global and flat (`plugin.hermretro.<name>`): pick one no other feature uses. An RPC about one game takes `game` (its library id) and answers `{ok: false, code: "NO_GAME"}` when `host._game_root(game)` is `None`, as `builds` does; its test gets a game from `make_library_game(isolated_home(self))` (`tests/support.py`).
- a tool: add the schema, handler and `Tool(...)` entry (with its `step_words`) in `tools.py`, its test, the `plugin.yaml` line, the Build page's step words, a `.agents/skills/hermretro-dev-architecture/references/contract.md` line and this README's line (`tests/repo/test_lockstep.py`'s opening comment lists what must agree). A tool about the selected game takes a `project` argument and resolves it with `tool_project` from `backend/hermes/tool_args.py` (test it with a temp project and a missing one).
- a hook: `@hook("post_tool_call")` on a callback in `hooks.py` (`needs_ctx=True` for a factory given the ctx). A hook name other features already use is chained after theirs in `backend/features.py` order; a new name goes under `provides_hooks` in `plugin.yaml`. On `post_tool_call`, assets' `keep_inspected_images` must run before history's `snapshot_after_build` (the images a build looked at are kept before the snapshot): that relative order is the rule, pinned by `tests/backend/history/test_snapshots.py`, and a callback added before, between or after them keeps it. A hook reads an engine tool's result with `host.tool_result_payload(result)` and finds the library game it touched with `host.library_game_for(paths)` (`backend/hermes/host.py`).
- an event: declare `"history.<name>"` in this front door's `EVENTS` and a function in `emits.py` that emits it (call it where it happens), its test, the `.agents/skills/hermretro-dev-architecture/references/contract.md` row and this README's line.
- changing an event's payload: edit `emits.py`'s function (and its call in `hooks.py`), the `EVENTS` description in `__init__.py` (each key with what it holds and its type, e.g. `root=<the real project folder, pathlib.Path>`), the `.agents/skills/hermretro-dev-architecture/references/contract.md` events row and the test that hears it from the hook (`tests/backend/history/test_snapshots.py` for `history.build_kept`).
- a listener (reacting to another feature's event): add the `@on("<feature>.<event>")` function in this feature's `listeners.py` (made when missing; `backend/system/events.py` imports it), its test, this README's "Listens to", the `.agents/skills/hermretro-dev-architecture/references/contract.md` row's "Heard by" cell and the feature's row in `.agents/skills/hermretro-dev-architecture/references/architecture.md`. A listener logs with `host.logger` (`from ..hermes import host`), in every feature: `listeners.py` is Hermes-side and the broker never imports it (`tests/repo/test_broker_imports.py`); what stays standard library only is a front door the broker imports (`backend.library`, `backend.setup`: their `__init__.py` and what it imports), which never imports `listeners.py` or `backend.hermes`. Listeners run synchronously in the emitting process and thread on the Hermes side (the gateway, a plugin host or a turn process), so module state a listener keeps is that process's own; state other processes must read goes in a file under `backend.system.paths.hermretro_home()`, written atomically (a temp file, then `os.replace`), not in module state.
