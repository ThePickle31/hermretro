# backend/benchmark

The Benchmark page's state, behind the `benchmark` flag (`backend/system/flags.py`; off for everyone, on with
`HERMRETRO_FLAGS=benchmark`): the prompts and lineups saved by name and the setup the page was left with.

## What it adds

- RPCs (`rpcs.py`): `benchmark`, `benchmark_prompt_save`, `benchmark_prompt_delete`, `benchmark_setup_save`,
  `benchmark_lineup_save`, `benchmark_lineup_delete`. Each answers only in the studio profile (`NOT_STUDIO`
  elsewhere) and `FLAG_OFF` while the flag is off, before it opens anything.
- Tools, hooks, events: none.

## Where it keeps things

`<hermretro home>/benchmark/` (`store.py`), mode 0700, which plugin updates, Hermes updates and gateway restarts
leave alone; the factory reset does not name it:

- `prompts.json`: `{ "version": 1, "prompts": [{ "id", "name", "text", "updated" }] }`, in the order saved.
- `lineups.json`: `{ "version": 1, "lineups": [{ "id", "name", "models": [{ "provider", "model" }], "updated" }] }`:
  sets of models saved by name.
- `last-setup.json`: `{ "version": 2, "prompt": <a prompt id or null>, "text", "models": [{ "provider", "model" }],
  "effort" }`: the prompt chosen, the text in the box, the models in the order picked and the effort a batch asks
  for. Version 1 (before the models) reads as no models and effort `high`.

A model is the pair Hermes's catalog (`model.options`) names: the provider's slug and the model's id, kept as given
and never checked against Hermes (a pair may name a provider that is signed out: the page marks it, and the runner
decides when a batch starts). The catalog's unnamed endpoint (the slug `custom`) is refused: its name does not say
which endpoint a later run would reach.

The rules `store.py` keeps:

- The folder is opened once and every read, temporary and replace goes through that descriptor, following no link.
  A file is replaced whole (a temporary, synced, then `os.replace`).
- A change holds the folder's exclusive `flock` from its read to its write; the combined read a shared one. A read
  of a folder that is not there creates nothing.
- A change names the `store` it was read from (this machine, this user, this folder) and is refused
  (`STORE_CHANGED`) for another, so a draft read from one Hermes is never saved into another's folder.
- A setup save names the groups it changes (`prompt` with `text`; `models`; `effort`) and the others stay as the
  file holds them, so two pages editing different groups, or a page from before a group existed, never undo each
  other.
- A file this version cannot use (not JSON, another shape, a newer `version`) answers `STATE_UNAVAILABLE` and is
  never rewritten; unusable lineups alone leave the read answering the prompts and the setup, with `lineups` null.
  Each file's version is raised whenever its shape gains or changes a key.
- A name is 1 to 80 characters and unique without regard to case, a text 1 to 8,000 characters; 100 prompts and 50
  lineups at most; 24 models in the setup or a lineup, each once, and a lineup has at least one; a provider is 1 to
  100 printable characters and a model 1 to 200. Past a limit a request is refused (`INVALID`), nothing is cut short.

## Tests

`tests/backend/benchmark/`: `test_store.py` (the files, the limits, the lock, links, unusable files, models, lineups and versions),
`test_rpcs.py` (the flag and the answers).
