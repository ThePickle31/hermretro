# backend/player

The loopback HTTP routes live in `server.py`. `frame.py` assembles the game or demo frame and adapts the engine player; a game installed from a link, and a game written in C (`library.plays_in_shell`), plays its ROM in the demo's bundled player (`shell_build`: its `gbstudio.json` and `rom/game.gb[c]` served for that game), never a web export of its own. `captures.py` owns media files, sidecars and stable capture IDs. `skins.py` reads bundled finishes and the user's skins folder.

**Battery saves**: a library game's frame starts its player on the game's battery save and its revision (the shim's
`data-save`, `data-save-revision`), and the shim posts each write of the player's cartridge RAM to
`codex-save?revision=<the one it replaces>`, one at a time, kept by the library (`<library>/saves/<id>.sav`, 128 KiB at
most, `library.keep_battery_save`), which answers the new revision, or 409 when the game, its save or the library
changed since (the shim then sends nothing more). Before the page closes, replaces or reloads a player it asks the frame
to flush (`afterSaves`): the game is held and the frame kept until the server kept the save; the shim also flushes on
`pagehide` and holds the player's Restart the same way: a game keeps its save when its player is closed, reloaded or
restarted, as a Chromatic does. Only the factory reset's Games part refuses a save read before it
(`captures_paused(saves=True)`). The demo and a guest keep none.

A supported stock GB Studio build can play its canonical ROM directly. The broker keeps the engine's verified
receipt in `lastBuild`, and the player serves the bundled runtime with the receipt's title, author, background,
color correction and controls. The `direct-<buildId>/` URL binds the request to the ROM and configuration.
The frame, config and ROM verify source freshness, and serving the ROM hashes the bytes sent. Capture generations
are bound to that same URL. Requests for a superseded direct build get 409.

The capture POST checks the frame's game folder, route, ROM checksum and source revision before it reads the form and
again before publication. `capture_upload.py` reads media into a private stage in the runtime folder in bounded chunks,
with 2 MiB for metadata and 128 MiB for media. The same publication path saves the annotation image RPC. The
cross-process capture lock coordinates stage creation and publication with reset, delete and update. The writer
reserves room for the encoded sidecar and for a second copy when the destination is on another filesystem. It makes
that copy in a private directory outside the lock, then repeats the publication checks. A receipt in the runtime
folder identifies the private local copy so a game update can cancel it before moving the game's published captures.
Stage locks distinguish active uploads from abandoned stages during cleanup. The sidecar is installed before the
media becomes visible. Older captures without sidecars are still listed and served.

**Guests** (`guests.py`): a ROM that is in no library folder (a benchmark run's game) plays from the server's
memory. `guest_url(rom, colour, title)` keeps the bytes under a fresh 256-bit token of their own and answers
`/<guest token>/rom-<sha256>/index.html`; four at most, the oldest dropped. A guest's token is looked up before any
library route and opens only that guest: its frame (the bundled player, the title as text), a `gbstudio.json` that
names its ROM, those bytes, the bundled player's files and the annotation mount with the bundled runtime. GET and
HEAD only (a POST is 404 with its body unread); a pin that is not the guest's hash is 409. The server's own token is
in none of it, so a guest's frame can name no library route. Its page context has no `captures` (the player's
screenshots and recordings are then browser downloads) and its shim registers no annotation host, so nothing in it
asks Hermes. No folder is known for a guest and nothing is written for one.

## What it adds

- RPCs (`rpcs.py`): `player`, `skins_folder`, `captures`, `capture_image`.
- Tools, hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.player`: `CAPTURES_DIR`, `get_server`, `guest_url` (a ROM played from memory: Guests, above), `game_build`, `demo_build`, `DEMO`, `DEMO_ID`, `is_demo`, `demo_captures_root`, `capture_root`, `captures_paused` (no capture is written while it is held: the factory reset; `saves=True` for its Games part), `list_captures`, `save_capture`, `PlayerError`, `page_skins`, `default_skin`, `user_skins_dir` (the user's skins folder, made when missing). Standard library only (never imports `rpcs.py` from `__init__.py`).

## Tests

`tests/backend/player/`.

## Adding here

- an RPC: add the `@rpc("<name>")` handler in `rpcs.py` (a factory returning the handler `(params, **kwargs)` that answers `{ok, ...}` and never raises), its test, its `.agents/skills/hermretro-dev-architecture/references/contract.md` section and this README's line, then run `node tools/bundle/bundle.mjs` (it regenerates `page/app/rpc-names.js`). RPC names are global and flat (`plugin.hermretro.<name>`): pick one no other feature uses.
- a tool: add the schema, handler and `Tool(...)` entry (with its `step_words`) in `tools.py`, its test, the `plugin.yaml` line, the Build page's step words, a `.agents/skills/hermretro-dev-architecture/references/contract.md` line and this README's line (`tests/repo/test_lockstep.py`'s opening comment lists what must agree). A tool about the selected game takes a `project` argument and resolves it with `tool_project` from `backend/hermes/tool_args.py` (test it with a temp project and a missing one).
- a hook: `@hook("post_tool_call")` on a callback in `hooks.py` (`needs_ctx=True` for a factory given the ctx). A hook name other features already use is chained after theirs in `backend/features.py` order; a new name goes under `provides_hooks` in `plugin.yaml`.
- an event: declare `"player.<name>"` in this front door's `EVENTS` and call `emit("player.<name>", ...)` (`backend/system/events.py`) where it happens, its test, the `.agents/skills/hermretro-dev-architecture/references/contract.md` row and this README's line.
- a listener (reacting to another feature's event): add the `@on("<feature>.<event>")` function in this feature's `listeners.py` (made when missing; `backend/system/events.py` imports it), its test, this README's "Listens to", the `.agents/skills/hermretro-dev-architecture/references/contract.md` row's "Heard by" cell and the feature's row in `.agents/skills/hermretro-dev-architecture/references/architecture.md`. A listener logs with `host.logger` (`from ..hermes import host`), in every feature: `listeners.py` is Hermes-side and the broker never imports it (`tests/repo/test_broker_imports.py`); what stays standard library only is a front door the broker imports (`backend.library`, `backend.toolchain`, `backend.benchmark`: their `__init__.py` and what it imports), which never imports `listeners.py` or `backend.hermes`. Listeners run synchronously in the emitting process and thread on the Hermes side (the gateway, a plugin host or a turn process), so module state a listener keeps is that process's own; state other processes must read goes in a file under `backend.system.paths.hermretro_home()`, written atomically (a temp file, then `os.replace`), not in module state.
