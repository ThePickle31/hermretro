# Playtests and recordings

[Shared contract and reference index](contract.md)

## The test plan, replayed (`chromatic_playtest`)

A check of `docs/game/TEST-PLAN.md` can be bound to a recorded attempt; `chromatic_playtest` replays every bound check
whose recording is in the game on the game's ROM as it is now (`backend/catalog/playtest.py`, `backend/library/workflow/playtest_run.py`, `backend/library/workflow/playtest_tools.py`). It calls the
engine as the chat (`host.engine_call`, so the chat's state follows the replays), never touches a device, and is the
main conversation's: a subagent's call is refused (`PARENT_ONLY`) before anything is read from the engine or written.
Every answer, a refusal included, keeps the note after a compaction first as `hermretroContext` and the broker's
notices (joined) as `notice`.

```
bind   args   { action: "bind", recording (1–4096: a recordingPath or 32-hex session id), project?,
                and either ITEM's fields or bindings: [ITEM] (1–100) /* all bound or none */ }
       ITEM   { check (1–9), branchId? ("branch-NNNN"), toActionIndex? (≥ 0), expect?: { frames?: match|ignore,
                scene? (1–256), variables?: { name: integer -32768–65535 } (1–8) } }
       result { ok: true, binding: BINDING /* recording absolute */ | bindings: [BINDING] /* given bindings */,
                bound[], stale[], unbound[], retired[], nextStep }
            | { ok: false, code: "INVALID_BINDING", problems[] /* with bindings, an item's led by the check it names; the recording's alone */, error,
                nextStep }
            | { ok: false, code: "INVALID_ARGUMENTS", error, nextStep } /* bindings beside an ITEM field */
unbind args   { action: "unbind", check, project? }
       result { ok: true, removed /* bool */, bound[], stale[], unbound[], retired[],
                cleared?: { check, result: failed|error } /* the result on this ROM it took away */, nextStep? }
run    args   { action?: "run", checks?: [id] (≤100), project? }
       result { ok: true, project, rom: { path, sha256 }, ranAt /* ms */,
                counts: { passed, sampled, failed, error, stale, unbound }, checks: [CHECK], stale[], unbound[],
                unrecorded[], retired[], finishRun /* F1's recorded replay when it passed or failed, else null */,
                endedSession?: { romSha256, frame, recording?: { recordingPath, sessionId, branchId, status } },
                nextStep }
            | { ok: false, code: "NOT_RUN", error, nextStep }
CHECK  { id, result: passed|sampled|failed|error, recordingPath /* the bound recording */, sessionId, branchId,
         toActionIndex, expect, revision /* the binding's */,
         replay: { status: matched|diverged, replayedActions, toActionIndex, actionCount, comparedFrames,
                   coverage, deterministic, frame } /* or null when the replay was refused */,
         divergence: { frame, actionIndex, lastMatchedFrame, differingFrames? } /* or null */,
         observed: { scene?, variables? } /* or null */, problems[], notes[],
         evidence: { expected?, actual?, end? /* saved image paths */, recordingPath? /* F1's recorded replay */ } }
BINDING { id, check /* digest of the check's words */, recording, sessionId, branchId, toActionIndex /* or null */,
          expect: { frames, scene?, variables? }, romSha256 /* the ROM the recording played */, boundAt /* ms */,
          revision /* digest of the fields above but romSha256 */ }
```

`bound`, `stale`, `unbound` and `retired` are check IDs: open checks with a binding, with one made before the check's
words changed (bind it again; a run skips it, and `checks` naming it is `NOT_RUN`), and with none, and bindings of
checks no longer open (superseded or removed), which a run skips. A check's words are its row's cells but the
Status/Result cell, or its line's text before any `Status:` (`plan_checks.Plan.definitions`), spaces collapsed; a
retired ID used again for other words is stale. A binding needs a plan that lists the check open, a recording inside
the project (`finish_run.find_recording`: its manifest and journal agree), the branch among the recording's, and
`toActionIndex` while the recording still has `status: "recording"`; such a recording's branches and session come from
the engine (`emulator_recording {action: "status"}`), since its `recording.json` lists only the branches it started
with. F1 (`plan_checks.FINISH_CHECK`) binds only a whole run (no `toActionIndex`) that ended, restored no checkpoint
and was stopped with outcome `passed`. `expect.frames` defaults to `match` without `scene` or `variables`, else
`ignore`; `ignore` alone is refused, and so is a `scene` or `variables` in a game written in C
(`project.written_in_c`), which no replay can read (`playtest.C_EXPECT` says to bind frames and read a variable by
`symbol`). Binding again or unbinding drops the check's result; an unbind that drops a
`failed` or `error` result on the current ROM names it (`cleared`) with a `nextStep` to report its true result.

A check whose recording folder is no longer in the game (a kept game is copied without `artifacts/`) is not replayed
and keeps its result: the run names it in `unrecorded`. A run replays the other bound open checks in plan order, F1
last, each with one `emulator_replay` `{ romPath, recordingPath, sessionId, branchId, toActionIndex?, onDivergence,
expect, recording: false }` (`onDivergence: "stop"` for frames alone, `continue` when a scene or variables decide). The engine refuses a replay whose folder holds another attempt
than `sessionId` (an older build's recording of that attempt is fine), and judges `expect` in the same queued emulator
operation (`verdict { outcome: passed|failed|needs-review, problems[], observed?, unreadable? }`: failed when `frames:
match` and a frame differs, fewer actions than asked were played, or the scene, by name or symbol, or a variable,
signed or unsigned, is another; needs-review when they could not be read, as in ROM debug mode, where `unreadable` says to rebuild, or for a C game
says it has none). A check is `passed`,
or `sampled` when `frames: match` and the replay's `coverage` is not `every-frame` (only the frames the recording kept
were compared); `failed`; or `error` for needs-review, a replay the engine refused, or the engine replaying another
session. F1's replay is recorded in `artifacts/playtest-runs/<id>-<time>/` with `maxBytes` twice what its source used
(16 to 512 MiB) and `finishRecording: true`, so the same operation stops it with the verdict as its outcome. It is
F1's evidence (and the run's `finishRun`) only when `finish_run.read_run` takes it (this ROM, ended, no restore,
journal agrees) with outcome `passed` (all of the run's actions replayed) or `failed`; else F1 is `error`. Before it,
the oldest finished recordings this module named there (`RUN_NAME`) are removed until one more fits by count
(`KEEP_RUNS`, 4) and by reserved bytes (1 GiB, the engine's bound per folder); only ones the prune would remove
(below). `endedSession` is the session the run's first replay ended; a recording with `status: "recording"` there was
an attempt still being made, which the replay stopped (and kept).

Nothing is kept when the broker refused a call before it ran (`denied`, or not dispatched): the run answers `NOT_RUN`
and earlier results stay. Nothing is kept either when a replay's `romSha256` is not the ROM the run hashed, or the ROM
changed by the end of the run. Otherwise each result is kept only when its check's binding still has the revision it
ran for (a check bound again or unbound meanwhile gets the note "Not kept").

State (`.hermretro/playtest.json`, under the game folder's lock, read once per call as `playtest.read`):

```
{ version: 1, bindings: { <CHECK KEY>: BINDING /* recording relative to the project */ },
  results: { <CHECK KEY>: { id, result, ranAt, romSha256, revision, check, problems[] (≤4), notes[] (≤4),
                            coverage?, recordingPath? /* F1's recorded replay */ } } }
```

Check keys are `plan_checks.check_key` (upper case). A result stands (`playtest.current(plan, state, rom)`) only while
its `romSha256` is the game's ROM, its `revision` its check's binding's and its `check` the binding's and the plan's
digest of the check's words. A run of some checks leaves the others' results. `chromatic_build_report` holds each
reported check to the result that stands: `passed` is refused for `failed`, and for `error` unless the check gives
`evidence` (a recording in the project of this ROM, a path or session id; the check's `playtest` then has
`verifiedBy`, its folder relative to the game); `not run` is refused for `passed`, `sampled` or `failed`; `passed` for `sampled` adds a warning, as
does `passed` for a bound check with no result on this ROM. Each reported check with a result gets
`playtest: { result, ranAt, verifiedBy? }`.

## A game's recordings, pruned (`backend/catalog/recordings.py`)

A recording is made only as a new folder directly inside `artifacts/playtests/` or `artifacts/playtest-runs/` (the
engine refuses any other `outputPath`, and a clip under `artifacts/.recording-access/`). The broker keeps each game's
last call from any chat (`idle_games`, memory only); every call from this release's client carries
`recordingsLock: true`, and a game a call without it touched is never pruned by that broker. Housekeeping prunes a game
idle for `lane_idle` (5 min) that no lane holds (a call in flight or a live worker on it); at the broker's stop, only
games already idle that long. A call on a game being pruned waits for it before its engine call.

The prune (`catalog.recordings.prune`) takes the game's id lock (no wait) and library path lock, checks the game's
identity against its library entry, holds the engine's lease (`leases.exclusive`) and `.hermretro/recordings.lock`
(no wait), then removes each attempt in the two folders that is not kept. Kept: what `bindings.*.recording`,
`results.*.recordingPath`, `verified.*.evidence`, `reported.finishRun.recordingPath` (the last accepted report's; gone when it named none) and
each archive mapping's `originalPath` name (a report keeps each relative to the game; a path, normalized, that ends in
`artifacts/<folder>/<attempt>` or its `recording.json` is read from there in the game, as after Keep both, and one
outside the game that does not skips the prune; compared by folder identity), an attempt still `recording`, and
anything that is not an attempt the engine made holding only its own entries. A removed attempt is renamed into
`.recording-access/removing/` under a generated name, then deleted there; the next prune deletes what a stop left
there under such a name. A game with no `artifacts/` is done. Not a library game, a game without its source (its chat
cannot archive), a Benchmark game, or unreadable state, mappings or a reference that cannot be resolved: nothing is
removed. `chromatic_playtest` (bind, run) and `chromatic_build_report` hold the recordings lock for their whole call.
