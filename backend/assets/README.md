# backend/assets

Game images for the Build page: the asset viewer's RPCs (`rpcs.py`), how a project shows a sprite or background (`sprites.py`), where a project keeps its images (`project_files.py`), and the kept versions of each image (`versions.py`), so a reply keeps showing the image it showed even after the file is rewritten.

## What it adds

- RPCs (`rpcs.py`): `asset`, `asset_info`, `asset_restore`, `assets`.
- Tools: none.
- Hooks (`hooks.py`): `post_llm_call` — keeps images a reply delivered; `post_tool_call` — keeps images a tool looked at (runs before build history's snapshot).
- Events emitted: none. Listens to (`listeners.py`): `library.build_reported` — keeps the images a build card shows; `library.game_moved` — an installed game's edited copy that became a game of its own takes its images' kept versions to its new folder, and registers an undo callback for each folder moved (`moved.py`; never those a fence of its old folder holds); `library.game_deleted` — a fence for the deleted game's folder (`fence.py`): the next game there starts with none of its images' versions.

## Project files

A game's images live in `<root>/assets/<kind>/` (`sprites/`, `backgrounds/`, `ui/`, `fonts/`, subfolders included): mostly `*.png`, each beside its `<image>.gbsres` sidecar (JSON: `id`, `name`, and for a sprite its frame size and animations; [Project files](../library/README.md#project-files)). To count or list them, use `project_images(root, kinds=None)` from `project_files.py`: it yields `(path, resolved path, kind)` for each image (`kind` is `sprite`, `background` or `ui`; `kinds={"sprite"}` keeps only sprites), never one outside `root`, e.g. `sum(1 for _ in project_images(root, kinds={"sprite"}))`. The `assets` RPC lists the game's pictures with it.
The walk sorts each directory and enters subdirectories as needed. The RPC loads one index of library folders per
request and matches each image to its deepest owner by filesystem identity, which also handles alternate case
spellings on case-insensitive disks. It stops after finding the first eligible image beyond the cap.

## Kept versions

`versions.py` keeps each version of a game image a reply showed or a step looked at, under the plugin data folder's
`asset-versions/`, filed under the game that owns the image (a folder that later becomes a game of its own starts
with none of the outer game's), up to `ASSET_KEEP_VERSIONS` per image, images up to `ASSET_MAX_BYTES` only.
Older path-only history is adopted when exactly one root owns the image. Version operations take a per-image
file lock across Hermes processes. Restore also uses the engine's project writer lock through Node.js. It keeps
the current bytes and checks the live file's identity, metadata and bytes again immediately before replacement.
A conflict leaves the other writer's work and the existing history in place. Editors that bypass the engine
lock can still write between that final check and rename because POSIX has no conditional rename against a file
revision. Restore protects both the selected version and the backup when applying the cap. Preview applies
the byte limit to the selected file, so a small kept version can still be shown after a larger live replacement.

## Front door

`backend.assets` exports nothing; other features reach it through events.

Asset version and fence changes share the profile's `history.lock` with snapshot writers. History reset needs it
exclusively before removing either store and their per-item locks.

## Tests

`tests/backend/assets/test_asset_rpc.py` covers Build page previews, saved frames and nested-game ownership.
`tests/backend/assets/test_asset_restore.py` covers failed backups, the file lock and historical reads after a restore.
`tests/backend/assets/test_asset_list_limit.py` covers ownership, order and the listing cap.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

Keep image versions in profile data under the same history lock as the snapshot writer.
Use the [event table](../../.agents/skills/hermretro-dev-architecture/references/contract.md#events-between-backend-features)
when changing which library events retain, transfer or fence these versions.
