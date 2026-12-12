# backend/benchmark

The Benchmark page's state, behind the `benchmark` flag (`backend/system/flags.py`; off until its setting,
`flag_benchmark`, or `HERMRETRO_FLAGS=benchmark` turns it on): the prompts and lineups saved by name, the setup the page was left with, and the
batches: one prompt run on each chosen model, one after another, each as its own finite Hermes chat in the studio
profile, with everything about each run, and the game it made, in the batch's own folder. Nothing is uploaded.

## What it adds

- RPCs (`rpcs.py`): `benchmark`, `benchmark_prompt_save`, `benchmark_prompt_delete`, `benchmark_setup_save`,
  `benchmark_lineup_save`, `benchmark_lineup_delete`, and the batches' `benchmark_run_start`, `benchmark_run_stop`,
  `benchmark_runs`, `benchmark_run`, `benchmark_cover`, `benchmark_play`, and the owner's `benchmark_rate`,
  `benchmark_timeline`, `benchmark_transcript`, `benchmark_compare`, `benchmark_export`, `benchmark_keep`, `benchmark_batch_delete`. Each answers only in the studio profile (`NOT_STUDIO` elsewhere) and `FLAG_OFF`
  while the flag is off, before it opens anything.
- Hook (`hooks.py`): `post_tool_call`, one line in the run's `events.jsonl` for each tool call a run's chat ends.
- Gateway event: `plugin.hermretro.benchmark` (`{ batch, place, state }`) as each run starts and ends, `{ batches,
  deleted: true }` once a deletion is accepted, `{ batch, deleted: true }` once a deleted batch is gone and `{ batch,
  deleted: false }` when one is given back.
- Studio startup calls `rpcs.resume_deletions`, flag or not.
- The front door exposes reset_places, reset_refusal, batches_paused and StoreError for factory reset.
- The shared run store and chat policy live in [runs](../runs/README.md). See the [Benchmark RPC reference](../../.agents/skills/hermretro-dev-architecture/references/benchmark.md) for the wire format.
- Tools, events between features: none.

## Where it keeps things

`<hermretro home>/benchmark/` (`backend/runs/store.py`), mode 0700, which plugin updates, Hermes updates and gateway restarts
leave alone. The factory reset has it as a part of its own (`backend/setup/reset/parts.py`, `benchmark`), kept unless the
user chooses to delete it. It is refused while a batch is driven, and holds the run lock and the folder's lock
while it deletes (`reset.py`: `paused`, the front door's `batches_paused`). It deletes everything but `run.lock`,
`reset-sessions.json` (every chat held, or left in `active.json`, is written there first, so they stay benchmark
chats), `deletions.json` (the chats of deleted batches still go, and their ids are never given again)
and `generation.json`, which it writes anew: the `store` id then differs, and a page that read the old one reads
again (`plugin.hermretro.benchmark` `{ reset: true }`, sent by the reset's RPC):

- `prompts.json`: `{ "version": 1, "prompts": [{ "id", "name", "text", "updated" }] }`, in the order saved.
- `lineups.json`: `{ "version": 1, "lineups": [{ "id", "name", "models": [{ "provider", "model" }], "updated" }] }`:
  sets of models saved by name.
- `last-setup.json`: `{ "version": 2, "prompt": <a prompt id or null>, "text", "models": [{ "provider", "model" }],
  "effort" }`: the prompt chosen, the text in the box, the models in the order picked and the effort a batch asks
  for.

A model is the pair Hermes's catalog (`model.options`) names: the provider's slug and the model's id, kept as given
and never checked against Hermes (a pair may name a provider that is signed out: the page marks it, and the runner
decides when a batch starts). The catalog's unnamed endpoint (the slug `custom`) is refused: its name does not say
which endpoint a later run would reach.

The rules `backend/runs/store.py` keeps:

- The folder is opened once and every read, temporary and replace goes through that descriptor, following no link.
  A file is replaced whole (a temporary, synced, then `os.replace`).
- A change holds the folder's exclusive `flock` from its read to its write; the combined read a shared one. A read
  of a folder that is not there creates nothing.
- A change names the `store` it was read from (this machine, this user, this folder, and since which factory
  reset: `generation.json`) and is refused
  (`STORE_CHANGED`) for another, asked again under the change's own lock (a start: under the run lock), so a draft read from one Hermes is never saved into another's folder.
- A setup save names the groups it changes (`prompt` with `text`; `models`; `effort`) and the others stay as the
  file holds them, so two pages editing different groups, or a page from before a group existed, never undo each
  other.
- A file this version cannot use (not JSON, another shape, a newer `version`) answers `STATE_UNAVAILABLE` and is
  never rewritten; unusable lineups alone leave the read answering the prompts and the setup, with `lineups` null.
  Each file's version is raised whenever its shape gains or changes a key.
- A name is 1 to 80 characters and unique without regard to case, a text 1 to 8,000 characters; 100 prompts and 50
  lineups at most; 24 models in the setup or a lineup, each once, and a lineup has at least one; a provider is 1 to
  100 printable characters and a model 1 to 200. Past a limit a request is refused (`INVALID`), nothing is cut short.

## Batches

`backend/runs/batches.py` keeps the files, `driver.py` runs a batch, `told.py` is what a run's chat is sent, `backend/runs/sessions.py` says
what a run's chat may reach, `backend/runs/kinds.py` what a batch and a result say a game is made in, `results.py` is what the
page reads of one, `transcript.py` an ended run's stored turn, `removal.py` and `backend/runs/deletions.py` delete batches, and `reset.py` is the factory reset's
part.

- `run.lock`: whoever drives a batch holds an exclusive `flock` on it from before the batch's folder is made until
  the batch has ended. A start that cannot take it at once answers `BATCH_RUNNING`; recovery runs only under it.
- `active.json`: `{ version, batch, sessions: { <session id>: <run folder> } }` while a batch runs. The tool
  handlers and the broker read it to know a run's chat.
- `held-sessions.json`: `{ version, sessions: { <session id>: [batch, run folder] } }`, the newest 200: chats whose
  prompt was looked for at Hermes and not found when their run ended, but never proven gone. Should Hermes still
  run one, it stays under its run's rules.
- `reset-sessions.json`: the same shape, with no limit: the chats a factory reset found held or active, read
  along with the held ones and never shortened.
- `generation.json`: `{ id }`, written by each factory reset (not there in a store never reset): part of the
  `store` id.
- `deletions.json` (`backend/runs/deletions.py`): `{ version, pending: { <batch id>: { chats, rows } }, returned: { <batch id>:
  [session id] }, gone: [batch id] }`: the
  batches whose deletion was accepted and is not finished, with the exact Hermes chats and every row their delete
  reaches, the rows of a batch given back, and the ids of the deleted ones (the newest 10,000). A batch pending in it
  is there for no read, and no id in it is given to a new batch. A write that would pass what the store reads
  (8 MiB) is refused (`STORE_FULL`).
- `batch/<YYYY-MM-DD_HH-MM-SS>/` (local time the batch started; `_2`, `_3` when taken): the name is the batch's id,
  the only form an RPC accepts.
  - `batch.json`: `{ version, id, request, started, ended, state, stop, prompt: { name, text }, effort, turns, kind,
    runs: [{ place, folder, provider, model, state }] }`. `kind` is what every run of the batch makes its game in:
    `gbdk` (C) when Custom games was on as `benchmark_run_start` was asked (`flag_custom_games`, or
    `HERMRETRO_FLAGS=custom_games`; `catalog.started_kind`, as a New Game's start reads it, from the same read of the
    switches as the Benchmark's own), else `gbstudio`. It is read once, then only from here (`kinds.made_in`): a batch recorded before batches named it is `gbstudio`. A batch is `running`, `finished`, `stopped` or
    `interrupted`; a run `waiting`, `running`, `finished`, `incomplete`, `failed`, `stopped`, `not_run` or `interrupted`.
  - `export.json`: the batch written out for the owner (below), replaced by each export.
  - One folder per model, `NN-<slug>` (the place and at most 60 ASCII characters of the provider and model; the pair
    itself is in the records):
    - `prompt.txt`: the text submitted: the batch's prompt, a blank line, then `ON_ITS_OWN`
      (`backend/hermes/workflow.py`), which tells the model to make the whole game without asking (nobody answers).
      A `gbdk` batch's runs are then told to make it in C as a New Game chat is while Custom games is on
      (`told.kind_context`: its creator, `catalog.bindings.NEW_PROJECT`, and its rules, `KIND_RULES`); a `gbstudio` batch's
      text ends at `ON_ITS_OWN`, as before kinds.
    - `run.json`: the pair, the effort and turn limit, `session`, `admission`, `started`; written before the prompt
      is submitted.
    - `result.json`: `state`, `ended`, `seconds`, and from Hermes's receipt `outcome`, `ending`, `error`, the model
      and provider as served, `tokens`, `calls`, `cost { usd, status }`; `tools { name: count }` and `tool_errors`
      counted from `events.jsonl`; `game { folder, title, rom }`, the game found by the library's rule for a project
      file of either kind (`catalog.game_project_file`: its `.gbsproj`, else its `gbdk.json`), and `kind` beside the
      cost: the batch's kind when the run made a game, null when it made none. A value Hermes did not report is
      `null`, never zero; `recorded: false` marks a run that ended without a receipt's result.
    - `events.jsonl`: `{ at, id, tool, status, seconds }` per tool call (no arguments, no results).
    - `transcript.json`: `{ version, partial, messages }`, the turn's messages as Hermes's receipt has them,
      `partial: true` when Hermes compacted the chat; read by `benchmark_transcript`.
    - `rating.json`: `{ version, stars, at }`, the owner's rating (1 to 5), absent when there is none.
    - `kept.json`: `{ version, game, at }`, the library id of the copy the owner kept of the run's game.
    - `game/`: the project the model made, with its builds; `records/`: the build record a library game would have
      in the library (`Registry` in `backend/catalog/games.py` keeps it here, so the library never holds the game).

Folders are 0700 and files 0600, each opened relative to its parent's descriptor with no link followed. A run's
`result.json` wins over its line in `batch.json`. An unknown `version` is refused and never rewritten.

**Driving** (`driver.py`): a thread started by `benchmark_run_start`, in a copy of the RPC's context. For each model,
unless `stop` is set: `prompt.txt`; Hermes makes the session (`backend/hermes/finite_chat.py`: `start_finite_chat`, the
gateway's own interface); the session and the prompt's name (`submission`) go into `run.json`, the session into
`active.json`; only then is the prompt submitted; the receipt is asked every two seconds until the turn has ended.
A failed run does not end the batch. The turn limit is 300 unless the request says otherwise (1 to 2000).

- **Approvals.** The turn is finite and not unattended (an unattended turn approves everything): nobody is there to
  answer, so an action that needs approval is decided by the user's `approvals.single_query_mode` in Hermes, which
  denies unless they set it otherwise.
- **A lost answer.** A submit that got no answer is reconciled (`reconcile_finite_chat`): Hermes is asked whether
  the prompt waits or runs under its `submission`, and only when it does not is the prompt submitted again under
  the same name, which answers the admission Hermes already made, so a prompt never runs twice. Once Stop is asked
  (checked again after the session is opened, right before sending), and always in recovery, nothing is submitted:
  the prompt counts as not there only after it was shown neither waiting nor running five times in a row. Its chat is
  then kept in `held-sessions.json`, so a prompt that arrives late still works on its run's game only. Only a
  refusal of the first submit that Hermes makes before it writes anything means nothing ran; any other error, and
  any refusal of a retry, proves nothing. While a turn's end is not confirmed (Hermes stopped answering) the batch
  stays `running` with its chat in `active.json`, and no other batch starts.
- **Incomplete.** A turn that ended well is `finished` only when its game passes the pipeline gate that
  `chromatic_present_game` and `chromatic_build_report` apply, with F1 in its test plan (`_complete`, the library's
  `pipeline_state`): its ROM the last successful build of its sources as they stand, and every bound check passed on
  it, F1 (power-on to the ending) among them. The game card, which present also asks for, is not judged. Otherwise
  it is `incomplete`, with that said. The run's time ends before the game is judged.
- **A fallback.** A turn that Hermes served with one of the profile's fallback routes (the chain of its effective config,
  with providers under their canonical ids), and not the pair asked for, is `failed` with that said: it is not a run of the model picked. Its tokens and cost are kept.

- **Stop** sets `stop` in `batch.json` and cancels the running admission from its own connection; the driver cancels
  again each time it asks while `stop` is set, so a cancel that did not arrive, or a Stop that came while the prompt
  was being submitted, is still carried out. A run is `stopped` only once Hermes's receipt says the turn ended (or
  withdrew it from the queue); the rest are `not_run`.
- **A gateway that stops** frees the lock. The next `benchmark_runs` takes it and ends the batch from the receipts:
  the running run is cancelled if it still runs and written from what the receipt has (`interrupted`, `recorded:
  false` when it has nothing), the rest `not_run`, the batch `interrupted`. When Hermes cannot be reached the batch
  is left for the next read.
- **Run asked twice**: a start carries a request id; one whose id is any stored batch's answers that batch.

**What a run's chat may reach** (`backend/runs/sessions.py`; asked by `backend/hermes/host.py`, `backend/hermes/tool_args.py`,
`backend/broker/selection.py` and the library's tools):

- A new project goes to the run's `game/` whatever was asked, and a taken folder is not retried under another name.
- Selecting a project, or a plugin tool's `project`, is refused unless it is that `game/` (`BENCHMARK_GAME_ONLY`).
- Creating a project of the other kind than its batch's is refused with a New Game chat's codes and sentences
  (`CUSTOM_GAMES_OFF` for C in a `gbstudio` batch, `MADE_IN_C` for GB Studio in a `gbdk` one): the broker asks
  `runs.made_in`, which reads the batch's record, never the switch. The command-line benchmark's chats
  (`python tools/dev bench run`) are no batch's: the broker holds each to the kind kept for it, as any studio chat's.
- The broker's hardware tools, `chromatic_game_publish` and the install of ModRetro's CLI
  (`chromatic_studio_device_cli`) are refused (`BENCHMARK_EMULATOR_ONLY`) before any approval.
- Hermes's `image_generate` is blocked in a run's chat (`backend/hermes/image_generation.py`): a generated picture
  costs money no run's totals count, so runs would stop comparing. The command-line benchmark
  (`python tools/dev bench run`) has the same block for as long as it runs.
- `chromatic_present_game` passes its checks and answers that the game is kept with the run: no library entry, no
  shelf, no player link.
- Every other chat is refused a project inside `benchmark/` (`BENCHMARK_GAME`). Inside is decided by the folders'
  identity (`paths.in_benchmark`), not their spelling.

Hermes's terminal and file tools are not hermretro's: as for every game, a shell command can write anywhere.

**What the page reads** (`results.py`, which writes nothing):

- `benchmark_runs` is each batch's `batch.json` alone; `benchmark_run` reads each run's `result.json` once, and the
  run's state and numbers come from that one read. A run that runs has its numbers so far instead (`live`): tokens,
  model calls and cost as Hermes keeps them for its chat (`hermes_api.chat_usage`, Hermes's own read-only reader;
  they grow as each model call ends), and its tool calls from `events.jsonl`, counted as the driver counts them.
  `watch` is the run's chat whenever it has one: the page reads its messages (`session.transcript`, which never
  attaches) and never opens it while it runs (`chat`, below). Recovery is the history's alone (the page asks it every two
  seconds while a batch runs), so one batch's results never wait on another batch's turn at Hermes.
- A result's `kind` is answered as stored; a result recorded before results named it is a GB Studio game's
  (`gbstudio`) when it names a game folder, and null when it names none (`kinds.game_kind`). Nothing stored is
  rewritten.
- `made` says the runner recorded a ROM as the run ended: a chat can finish without making a game, and the page
  counts only runs with one for its verdicts.
- A run's game is offered (`playable`) only when it is **settled**: its result says it ended, no chat of it is in
  `active.json` or `held-sessions.json`, and the ROM its result names (`game.gbc` or `game.gb` under `game/build/`,
  nothing else) is a file of 32 KiB to 8 MiB. A run whose chat is held stays unoffered.
- A game's files (`open_game_file`: the ROM, `cover.png`) are opened from the store's own descriptor down, each
  folder without following a link and the file under no other name (no hard link), so nothing a model left in its
  folder points a read elsewhere. The cover is answered only when the library's own check passes on those bytes.
- `benchmark_play` reads a settled run's ROM once, by the same rule and from the same function, and hands the bytes
  to the player server (`player.guest_url`), which plays them from its own memory under a URL of their own. The game
  never enters the library: no registry entry, no game id, so no library route (captures, history, thumbnails,
  Install on Chromatic) can name it, and nothing of the batch is read again once the URL is answered. It plays in the
  bundled player with its default settings, not the project's own colours or controls.

**What the owner does with an ended batch** (`results.py`, `report.py`):

- A rating (`benchmark_rate`) is one to five stars in the run's `rating.json`; null takes the file away. A file that
  holds anything else reads as no rating.
- `benchmark_timeline` turns `events.jsonl` into steps: calls of one tool that follow each other are one step with
  how many there were and how many did not end well (counted as the driver counts `tool_errors`). The first 500
  steps are answered and the rest counted. What a model meant by a step is not in it: only the tool calls are kept.
- `benchmark_transcript` (`transcript.py`) answers an ended run's `transcript.json` for the page's Technical reading.
  The run is found, and its state read, in the batch's own records (`batches.read`: `batch.json` with each run's
  `result.json`); nothing outside the batch's folder is read. The file is read through the store's descriptors like
  every run file (8 MiB at most); a run that runs, or a file that is not there, cannot be used or holds no message,
  answers null.
  - A call is named by its use of its id, `<n>:<id>` (the id's nth call in the turn, a result the latest call of its
    id before it), so an id the model used twice names two calls; the page's `historyItems` names them the same way.
  - Each call's `seconds` come from `events.jsonl` in order, for an id with as many events as calls; another id's
    calls have none.
  - A message keeps only what the page draws. A call's arguments, and its result, are cut to 8,000 characters at
    most, each string in them to 2,000 (a string holding JSON keeps its shape: its strings are cut, and a list or
    an object keeps the entries that fit). A wrapped `tool_call` keeps every member with its name and place: its
    members' arguments start from one 8,000 between them and each is given 1,000 at least, so a wrapper of many
    members goes over the 8,000. Words and thoughts are cut to 20,000. A cut string ends with `…`. `cut` says
    which calls' parts were cut and their whole length, and for a wrapped call which members' arguments were
    (`members`, their places): the page offers Show all on those however little of one it draws. The same RPC
    with `call` answers that call whole.
  - One answer holds the messages from `from` (0 first) that fit in 256,000 characters, at least one, and `next`
    says where the next answer starts (null at the end): the page reads them in turn.
- `benchmark_compare` answers two to eight batches as `benchmark_run` would, each with `kind`, the kind it made its
  games in (`kinds.made_in`); the page works out each model's numbers across the batches of one kind.
- `benchmark_export` writes `export.json` into the batch's folder: the prompt, the settings and for each run its
  numbers and its game's kind, its tools, the rating and its steps (the batch read once). No transcript and no session id is in it, a
  result is exported field by field without the folders it names, and no text (a prompt, an error of Hermes) names
  a folder of this computer: the user's home folder and hermretro's are written as `~`, and of a path with folders
  (bare, in quotes with its spaces, or a `file:` URL) only the file's name stays (`…/hero.png`). A bare path with
  spaces and no quotes cannot be told from the words after it and is cut at the first space. So the file can be handed on. The batch's own records keep
  the prompt as typed.
- `benchmark_keep` copies a settled run's game of either kind into the user's games (`catalog.keep.keep_project`: a copy
  of plain files only, without the agent's playtest recordings (`artifacts/`), held to an installed game's limits,
  with the card's `kind` and `format` its project file says; the build record goes along with its paths moved, so the
  copy plays at once). The run keeps its own files and remembers the copy's library id in `kept.json`. The copy is
  named by its run in the library (`origin`: this store's place, never which reset it is since (`store.place_id`),
  the batch, the run;
  `catalog.keep.kept_from`): `kept` is true while the
  library's game of the noted id says it was kept from this run (the library's id is the folder's, which another
  game, another run's copy too, can take once the copy is deleted), and a kept game is not kept twice
  (`ALREADY_KEPT`). When the copy was made but its note could not be written, asking again finds that copy by its
  origin and notes it; a game with the same game id from anywhere else (two runs that started from one published
  project) is `ALREADY_KEPT` and never taken for this run's.
- A run's `chat` (its Hermes session) is answered only once the run is settled: until then the chat is the run's
  alone.

**Deleting batches** (`removal.py`, `benchmark_batch_delete`): for good, one batch or many, every one asked or none.

- Refused, with nothing changed, for a batch that runs (`BATCH_RUNNING`: its state, or `active.json`), one whose
  game a Keep is copying (`BATCH_BUSY`: `removal.keeping`, held by `benchmark_keep` through its library copy and
  its note), and while Hermes's idle rule refuses deleting one of its chats or Hermes cannot say (`CHATS_BUSY`).
- Its chats are those its runs' `run.json` name and its chats in `held-sessions.json` (this store's since its last
  reset), with every row Hermes's delete of them reaches (`chat_footprints`), read before the lock: the rows
  accepted.
- Accepting is one write of `deletions.json` under the store's lock, after the store asked of and the refusals are
  checked again: every batch asked, or none. From then on no read shows it; its folder keeps its name, so no new
  batch takes its id, and once it is gone the id stays in `gone`.
- A thread (one at a time) deletes each row still in Hermes's store by its exact id, read just before (Hermes never
  matches an id by prefix), while what deleting the rows left reaches is within the rows accepted, and only when
  Hermes says every row is gone, under the store's lock, lets go of its held chats (a factory reset's too), deletes
  the folder with no link followed and moves the id to `gone`. A Hermes store that cannot be looked at proves
  nothing; one that is not there has no chats. What is left is tried again every 30 seconds, and after a restart at
  the studio gateway's start and on the next `benchmark` or `benchmark_runs` read. Until then its held chats stay
  under their run's rules.
- A chat continued after the deletion was accepted (a row its delete now reaches that was not accepted) gives the
  batch back: it leaves `pending`, shows again with what it still has, and is deleted only when asked anew, which
  takes the rows accepted before too (`returned`). One a factory reset took meanwhile is not there to show: its id
  goes to `gone`, and its chats left are the user's.
- A batch with no chats goes without asking Hermes.
- A record whose ids are not batch ids answers `STATE_UNAVAILABLE`, and each id is checked again before its folder
  is deleted.
- Images a run's tools saved stay where every chat's do (the profile's `frames/`, by content, shared), and so do
  the image versions kept for its game (`asset-versions/`, found by its folder, which no new batch takes).
- A factory reset keeps `deletions.json`: the folder goes with the reset and the chats still go after it.
- An open player keeps playing a game it loaded (from memory, until the player lets it go).
- A game kept from a run stays in the user's games; Hermes's usage history loses the chats' spend with them.

## Tests

`tests/backend/benchmark/`: `test_store.py` (the files, the limits, the lock, links, unusable files, models, lineups and versions),
`test_rpcs.py` (the flag and the answers, Run's validation), `test_run_kind.py` (Custom games read once as a batch
starts, through the run RPC and the real driver: on, off, its environment form, flipped while the batch runs; what a
run's chat is sent for each kind; a batch from before kinds), `test_kinds.py` (a C batch's game and a GB Studio batch's
through its result, the page's reads, play, rating, steps, compare, export, keep and deletion, and an old batch's
results with no kind), `test_kind_reach.py` (what a run's chat reaches, and the broker's selection of its game again
after a restart, for either kind and a batch from before kinds), `test_batches.py` (a batch's files), `test_driver.py`
(driving and Stop with a stand-in for Hermes's gateway), `test_driver_recovery.py` (lost answers and
recovery), `test_sessions.py` (what a run's chat reaches, in
the registry, the broker, the engine call and the plugin's tools), `test_results.py` (what the page reads: one read
per result, settled games, no link followed, covers, a game played from memory), `test_report.py` (a rating, a
run's steps, batches side by side, the export, a game kept), `test_transcript.py` (an ended run's stored turn: its
parts cut and one call whole, an id used twice, answers of a bounded size, a partial turn, none for a run that runs
or a file missing, broken or empty, names outside the batch, no library read), `test_removal.py` (batches deleted: all or none,
refusals, every row of the chats first, holds, ids, a reset, links).
