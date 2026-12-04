# backend/benchmark

The Benchmark page's state, behind the `benchmark` flag (`backend/system/flags.py`; off for everyone, on with
`HERMRETRO_FLAGS=benchmark`): the prompts saved by name and the setup the page was left with.

## What it adds

- RPCs (`rpcs.py`): `benchmark`, `benchmark_prompt_save`, `benchmark_prompt_delete`, `benchmark_setup_save`. Each
  answers only in the studio profile (`NOT_STUDIO` elsewhere) and `FLAG_OFF` while the flag is off, before it opens
  anything.
- Tools, hooks, events: none.

## Where it keeps things

`<hermretro home>/benchmark/` (`store.py`), mode 0700, which plugin updates, Hermes updates and gateway restarts
leave alone; the factory reset does not name it:

- `prompts.json`: `{ "version": 1, "prompts": [{ "id", "name", "text", "updated" }] }`, in the order saved.
- `last-setup.json`: `{ "version": 1, "prompt": <a prompt id or null>, "text" }`: the prompt chosen and the text in
  the box.

The rules `store.py` keeps:

- The folder is opened once and every read, temporary and replace goes through that descriptor, following no link.
  A file is replaced whole (a temporary, synced, then `os.replace`).
- A change holds the folder's exclusive `flock` from its read to its write; the combined read a shared one. A read
  of a folder that is not there creates nothing.
- A change names the `store` it was read from (this machine, this user, this folder) and is refused
  (`STORE_CHANGED`) for another, so a draft read from one Hermes is never saved into another's folder.
- A file this version cannot use (not JSON, another shape, a newer `version`) answers `STATE_UNAVAILABLE` and is
  never rewritten. `version` is raised whenever a file's shape gains or changes a key.
- A name is 1 to 80 characters and unique without regard to case, a text 1 to 8,000 characters, 100 prompts at most;
  past a limit a request is refused (`INVALID`), nothing is cut short.

## Tests

`tests/backend/benchmark/`: `test_store.py` (the files, the limits, the lock, links and unusable files),
`test_rpcs.py` (the flag and the answers).
