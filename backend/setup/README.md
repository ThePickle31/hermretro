# backend/setup

Setup prepares the machine and the studio profile. `first_run.py` coordinates the steps and `rpcs.py`
exposes them to the page.

- `profile/` creates and updates the studio (`profile/studio_profile.py`, `profile/studio_settings.py`), stages and publishes
  it (`profile/first_run_profile.py`, `profile/profile_publication.py`) and adopts a restored profile (`profile/first_run_adopt.py`).
- `providers/` inventories, imports and synchronizes provider connections. `providers/studio_providers.py` runs
  `providers/provider_sync.py` after setup while the installing profile exists. `providers/claude_login.py` handles the
  DirectSDK login and `providers/image_setup.py` selects the image provider and model at setup or from settings.
- `reset/parts.py` plans and clears the selected data. `reset/rpcs.py` handles the page's reset requests.
  `broker_stop.py` stops the broker before removal and `downloads.py` removes downloads.
- `plugin_settings.py` owns the booleans in `plugin.yaml`'s `config_schema`. `releases.py` reads the published
  releases for the update card and `page_art.py` supplies the pictures in `art/`.

Shared provisioning, runtime copies, install progress and recovery, and first-run storage live in `backend/toolchain/`.

## What it adds

- RPCs (`rpcs.py`): `first_run`, `status`, `plugin_setting` (one of hermretro's own settings in Hermes, `plugin_settings.py`), `doctor`, `studio_profile`, `studio_claude_sign_in`, `install` (`status`, `prepare_start`, `start_admitted`, `cancel`), `remove_tools`, `releases` (hermretro's published releases and their notes, read from GitHub by `releases.py`), `page_art` (the cartridge and the provider logos as data URLs, `page_art.py`).
- RPCs (`reset/rpcs.py`): `reset_plan` and `reset` (the factory reset on hermretro's settings page, `reset/parts.py`; its benchmark part empties the Benchmark page's store (`benchmark.reset_places`, under `benchmark.batches_paused`), never while a batch runs (`parts.refusal`, asked before the broker is stopped), then tells the open Benchmark pages; its games part, which also deletes the update cache and what changes kept in `.hermretro-installs/`, is refused with `GAME_BUSY` while an install, update, go back, publish or update check runs, and none starts while it runs: `catalog.install_locks.changes_paused`).
- Tools (`tools.py`): `chromatic_studio_device_cli`.
- Hooks (`hooks.py`): `pre_tool_call` — asks before downloading ModRetro's CLI (chained after the Hermes layer's hardware approvals).
- Folder sizes: `download_bytes(root)` (`backend/toolchain/progress.py`) counts only the engine's `downloads/` and `cache/` under a
  toolchain root (the install's progress, polled by the broker); `folder_bytes(path)` (`backend/system/safe_io.py`) counts a whole
  file or folder tree, links not followed (what removing the tools freed).
- Events emitted: none. Listens to: none.

The `first_run` RPC reads the local studio and verification record, accepts explicit installation consent,
admits a replayable installer run, publishes its profile and verifies the game tools on the studio route. Its
`adopt` action (`profile/first_run_adopt.py`) rebinds a studio profile restored or copied to the same path, only when the
user chooses it on the conflict screen: the record first, then the marker, so every state between them is a conflict.
A folder replaced again before the marker was written, or one from before the record's last adoption, is offered too:
its marker names the folder that adoption began from (`adopted_from`) and, for a record that is not legacy, carries
the record's session.

## Front door

`backend.setup`: none (`__all__ = []`). Shared stdlib-only toolchain exports live in `backend.toolchain`.

## Tests

`tests/backend/setup/`. Toolchain tests reach into `backend/toolchain/provision.py` by its private names (`_node_platform`, `subprocess`, `_node`, `_platform_of`, `_pins`, `_RUST_TARGETS`, `_prepare`, `_download`, `_member`). `grep -rn "provision\._\|provision\.subprocess" tests/` lists them.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

The [setup](../../.agents/skills/hermretro-dev-architecture/references/setup.md) and [maintenance](../../.agents/skills/hermretro-dev-architecture/references/maintenance.md)
references cover the setup and reset handlers. Emit any install event when a gateway-side status read
observes completion, once per run. Workers and the broker do not emit page events.
