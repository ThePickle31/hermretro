# backend/setup

Preparing the machine and the studio profile: emptying the download folder (`downloads.py`), the `hermretro` profile (`studio_profile.py`), the settings the plugin gives it and whether each is still the plugin's to set (`studio_settings.py`), hermretro's own settings in Hermes, every bool in `plugin.yaml`'s `config_schema` (`plugin_settings.py`), keeping it on the installing profile's model providers while that profile exists (`provider_sync.py`, run after setup by `studio_providers.py`) and its Claude login for the DirectSDK provider (`claude_login.py`), the first-run step that gives it one image provider and model from those Hermes offers, also opened from plugin settings (`image_setup.py`), hermretro's published releases for the page's update card (`releases.py`), the pictures the page asks for instead of carrying them, from `art/` (`page_art.py`), the factory reset's parts (`reset.py`, its RPCs in `reset_rpcs.py`), stopping the broker before deleting any of them (`broker_stop.py`), and the Setup page's RPCs (`rpcs.py`). Stdlib-only toolchain provisioning, prepared-engine copies, install progress/recovery, and first-run storage live in `backend/toolchain/`.

## What it adds

- RPCs (`rpcs.py`): `first_run`, `status`, `plugin_setting` (one of hermretro's own settings in Hermes, `plugin_settings.py`), `doctor`, `studio_profile`, `studio_claude_sign_in`, `install` (`status`, `prepare_start`, `start_admitted`, `cancel`), `remove_tools`, `releases` (hermretro's published releases and their notes, read from GitHub by `releases.py`), `page_art` (the cartridge and the provider logos as data URLs, `page_art.py`), `reset_plan` and `reset` (the factory reset on hermretro's settings page, `reset.py`; its benchmark part empties the Benchmark page's store (`benchmark.reset_places`, under `benchmark.batches_paused`), never while a batch runs (`reset.refusal`, asked before the broker is stopped), then tells the open Benchmark pages; its games part, which also deletes the update cache and what changes kept in `.hermretro-installs/`, is refused with `GAME_BUSY` while an install, update, go back, publish or update check runs, and none starts while it runs: `library.changes_paused`).
- Tools (`tools.py`): `chromatic_studio_device_cli`.
- Hooks (`hooks.py`): `pre_tool_call` — asks before downloading ModRetro's CLI (chained after the Hermes layer's hardware approvals).
- Folder sizes: `download_bytes(root)` (`backend/toolchain/progress.py`) counts only the engine's `downloads/` and `cache/` under a
  toolchain root (the install's progress, polled by the broker); `folder_bytes(path)` (`backend/system/safe_io.py`) counts a whole
  file or folder tree, links not followed (what removing the tools freed).
- Events emitted: none. Listens to: none.

The `first_run` RPC reads the local studio and verification record, accepts explicit installation consent,
admits a replayable installer run, publishes its profile and verifies the game tools on the studio route. Its
`adopt` action (`first_run_adopt.py`) rebinds a studio profile restored or copied to the same path, only when the
user chooses it on the conflict screen: the record first, then the marker, so every state between them is a conflict.
A folder replaced again before the marker was written, or one from before the record's last adoption, is offered too:
its marker names the folder that adoption began from (`adopted_from`) and, for a record that is not legacy, carries
the record's session.

## Front door

`backend.setup`: none (`__all__ = []`). Shared stdlib-only toolchain exports live in `backend.toolchain`.

## Tests

`tests/backend/setup/`. Toolchain tests reach into `backend/toolchain/provision.py` by its private names (`_node_platform`, `subprocess`, `_node`, `_platform_of`, `_pins`, `_RUST_TARGETS`, `_prepare`, `_download`, `_member`). `grep -rn "provision\._\|provision\.subprocess" tests/` lists them.

## Adding here

- an RPC: add the `@rpc("<name>")` handler in `rpcs.py` (a factory returning the handler `(params, **kwargs)` that answers `{ok, ...}` and never raises), its test, its `.agents/skills/hermretro-dev-architecture/references/contract.md` section and this README's line, then run `node tools/bundle/bundle.mjs` (it regenerates `page/app/rpc-names.js`). RPC names are global and flat (`plugin.hermretro.<name>`): pick one no other feature uses.
- a tool: add the schema, handler and `Tool(...)` entry (with its `step_words`) in `tools.py`, its test, the `plugin.yaml` line, the Build page's step words, a `.agents/skills/hermretro-dev-architecture/references/contract.md` line and this README's line (`tests/repo/test_lockstep.py`'s opening comment lists what must agree). A tool about the selected game takes a `project` argument and resolves it with `tool_project` from `backend/hermes/tool_args.py` (test it with a temp project and a missing one).
- a hook: `@hook("post_tool_call")` on a callback in `hooks.py` (`needs_ctx=True` for a factory given the ctx). A hook name other features already use is chained after theirs in `backend/features.py` order; a new name goes under `provides_hooks` in `plugin.yaml`.
- an event: declare `"setup.<name>"` in this front door's `EVENTS` and call `emit("setup.<name>", ...)` (`backend/system/events.py`) where it happens, its test, the `.agents/skills/hermretro-dev-architecture/references/contract.md` row and this README's line. Work that finishes in the broker (the toolchain install, `_run_install` in `backend/broker/install.py`) cannot emit, as the broker never emits: emit from the Hermes-side RPC that sees it finish (the `install` RPC's `status` answers `install.state` `done` with `started_at` and `finished_at`), once per install (keyed by its `started_at`), not on every poll.
- changing an event's payload: edit its `emit("setup.<name>", ...)` call, the `EVENTS` description in `__init__.py` (each key with what it holds and its type), the `.agents/skills/hermretro-dev-architecture/references/contract.md` events row and `tests/backend/setup/test_event_<name>.py` when the event has one.
- a listener (reacting to another feature's event): add the `@on("<feature>.<event>")` function in this feature's `listeners.py` (made when missing; `backend/system/events.py` imports it), its test, this README's "Listens to", the `.agents/skills/hermretro-dev-architecture/references/contract.md` row's "Heard by" cell and the feature's row in `.agents/skills/hermretro-dev-architecture/references/architecture.md`. A listener logs with `host.logger` (`from ..hermes import host`), in every feature: `listeners.py` is Hermes-side and the broker never imports it (`tests/repo/test_broker_imports.py`); what stays standard library only is a front door the broker imports (`backend.library`, `backend.setup`: their `__init__.py` and what it imports), which never imports `listeners.py` or `backend.hermes`. Listeners run synchronously in the emitting process and thread on the Hermes side (the gateway, a plugin host or a turn process), so module state a listener keeps is that process's own; state other processes must read goes in a file under `backend.system.paths.hermretro_home()`, written atomically (a temp file, then `os.replace`), not in module state.
