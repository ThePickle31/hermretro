# backend/toolchain

Standard-library-only toolchain provisioning, worker runtime management, install progress/recovery, and
first-run state storage. Shared by `backend/broker` (which runs without Hermes) and `backend/setup` (which owns
the Hermes-side Setup page RPCs, tools, hooks, profile management, and factory reset).

## Modules

- `provision.py` — Install the ModRetro CLI with its receipt, independently of the worker runtime.
- `cli_cache.py` — Verify a standalone CLI or adopt a previously accepted one while preserving rollback copies.
- `prepared_copies.py` — Stage verified worker runtimes by manifest identity and prune obsolete, unused versions.
- `copy_lease.py` — Per-copy lease file descriptors held by running workers so a copy is never pruned or replaced while in use.
- `progress.py` — Computing toolchain install progress and `download_bytes(root)` from the engine's `downloads/` and `cache/`. The bundled compiler contributes zero download bytes.
- `recovery.py` — Install journal, failure classification and hints, free-space checks, and cancel settling.
- `seed.py` — Reuse native tool downloads and the emulator cache on first install. Skip source archives and Yarn.
- `first_run_store.py` — Locked read/write storage and admission records for the local first-run verification state.

## What it adds

- RPCs: none (exposed through `backend/setup`).
- Tools: none (exposed through `backend/setup`).
- Hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.toolchain`: `install_progress`, `download_bytes`, `seed_toolchain_cache`, `select_engine`, `hold_copy`,
`COPY_LEASE_VARIABLE`, `prune_prepared_copies`, `first_run_admission`, `first_run_needs_repair`, `save_first_run`,
`FirstRunError`, `write_journal`, `read_journal`, `recovered_install`, `classify`, `explain`, `foreign_lock_hint`,
`free_space`, `settled`, `lock_path`, `lock_started`, `worker_left`, `activity_mark`, and the submodules
`copy_lease`, `first_run_store`, `prepared_copies`, `progress`, `provision`, `recovery`, `seed`. Standard library
only (`backend.system` only; never imports `backend.hermes`, `backend.setup`, or any Hermes-side module).

## Tests

`tests/backend/setup/` (provision, prepared copies, copy leases, onboarding progress, recovery, first-run storage).
