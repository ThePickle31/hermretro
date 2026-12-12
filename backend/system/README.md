# backend/system

The machine, shared by every feature and the broker: locations (`paths.py`), cross-process file locking (`locks.py`), safe filesystem helpers (`safe_io.py`: `same_folder`, `file_sha256`, `atomic_write_bytes`, `atomic_write_text`, `read_nofollow`, `remove_tree`, `folder_bytes`), finding Node and other commands
(`node_discovery.py`), an engine folder against its manifest (`engine_tree.py`), the bundled engine and its prepared
copy checked against the engine's manifest (`engine_check.py`), the code fingerprint that retires a broker of other
code (`fingerprint.py`), every Linux/macOS difference and
the supported-system check (`host.py`), file identities that are saved and compared after a restart (`file_identity.py`: compared without the device number), events between features (`events.py`), the Hermes home handed over
by the Hermes layer (`hermes_home.py`), which feature flags are on (`flags.py`; `page/app/flags.js` lists
them), the studio profile's name and rule (`profiles.py`: `STUDIO_PROFILE`, `is_studio`, `profile_name`), and the system
trash (`trash.py`: the freedesktop trash on Linux, `NSFileManager` on macOS; Delete's only way to remove a game). Standard library only; it imports nothing of ours outside itself (not even `backend.hermes`).

## What it adds

No RPCs, tools, hooks or events of its own. `events.py` is how features connect: `emit(name, **payload)` in the
owner, `@on(name)` in another feature's `backend/<feature>/listeners.py`; listener errors are logged and never reach the emitter (`emit` returns how many failed).

## Front door

A shared layer: features import its modules directly (`from ..system import paths`).

## Tests

`tests/backend/system/`.

## Adding here

Only what every feature and the broker need, standard library only. A value only Hermes knows is handed in by
the Hermes layer (as `hermes_home.provide` is), never imported.
