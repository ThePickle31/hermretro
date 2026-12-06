# Recordings and playtests

These tools keep and reuse what a recorded emulator run played: stop and export a recording, save and restore
checkpoints, replay an attempt onto a rebuilt ROM, run the game's test plan, review an interval and cut a GIF. A
recording starts only with `chromatic_emulator_run {"romPath": ..., "recording": {}}`. Their refusals from the engine
come as `GB_STUDIO_TOOL_ERROR` with a message that says why.

## `chromatic_emulator_recording`

Reports, exports or stops the active recording, and archives, retrieves or restores a finished one.

- **Inputs:** `action`: `status`; `export` (`actionOffset`, `limit`, `branchId`) pages the recorded inputs and the
  latest evidence; `stop` (`outcome`: `passed`, `failed`, `needs-review` or `cancelled`, and a `reason`) finalizes
  the recording and ends its session; `archive`, `retrieve`, `restore` take only `recordingPath`.
  `recordingPath`: an earlier recording, for `status`, `export` and the archive actions.
- **Use it:** `stop` with `outcome:"passed"` once the finishable run reaches the ending (F1's binding and the build
  report's `finishRun` need it). First step on a few frames at a time with no buttons until the ending's fade-in is
  over (some ten frames by default, over four seconds at the slowest speed) and judge that frame: one from inside
  the fade is pale or black and shows nothing wrong. After `stop`, boot again with `chromatic_emulator_run`, or
  continue from where it ended with `chromatic_emulator_replay`, passing the `recordingPath` and `branchId` that
  `stop` returned. Never archive a recording a test-plan check is bound to.
- **Refusals:** "Recording access is live or unresolved" on an archive action: another client still has the
  recording open; close it first, never remove the lease. `{"action":"access_diagnostic"}` (no other input) reports
  the local access state without opening a recording or taking the lease; it never authorizes a recovery.
- **Example:** `chromatic_emulator_recording {"action": "stop", "outcome": "failed", "reason": "The player cannot pass through the opened door."}`
- **More:** [retain an attempt](../../../rom-debugging/references/recorded-playtesting.md#retain-an-attempt),
  [reversible recording maintenance](../../../rom-debugging/references/recorded-playtesting.md#reversible-recording-maintenance).

## `chromatic_emulator_checkpoint`

Saves the paused emulator state inside the active recording, or restores a saved one as a new recorded branch.
Checkpoints restore only onto the same build.

- **Inputs:** `action`: `save` (optional `label`) or `restore` (`checkpointId` from the save; `recordingPath` for a
  checkpoint of an earlier recording).
- **Use it:** before a hard part you will retry. Saving needs an active recording and a sampled neutral frame: end
  the last `chromatic_emulator_step` with `{"buttons":[],"frames":1}`. A rebuild takes the checkpoint only when it is
  the same build: identical bytes, or, when both ROMs were run as `chromatic_rom_build` returned them in this
  session, a rebuild that changed only the save signature (an editor-only change). Then boot the new ROM with `recording:{}` and the same
  `cgb` setting as before, on the same emulator worker runtime, and restore it with its `recordingPath`. After a gameplay edit, replay the attempt or play a fresh run. A restore never
  changes the original route.
- **Refusals:** "Checkpoint save requires an active recording": boot with `recording:{}` (or the recording was
  stopped). "...requires a sampled neutral controller": step one neutral frame first. "Checkpoint ROM identity is
  incompatible": the ROM changed beyond its save signature, or the new boot's `cgb` setting differs; check the
  setting first, else replay the attempt. "Checkpoint runtime identity is incompatible with this PyBoy worker": the
  emulator changed since the save (an update); replay the recording or play a fresh run.
- **Example:** `chromatic_emulator_checkpoint {"action": "save", "label": "Before the jump"}`
- **More:** [checkpoints are for the same build](../../../rom-debugging/references/recorded-playtesting.md#checkpoints-are-for-the-same-build).

## `chromatic_emulator_replay`

Boots a ROM, usually the one just rebuilt, the way a recorded attempt booted and plays its inputs again in one call,
comparing every frame with the recording. The session stays open where the replay ended, recorded as a new attempt.

- **Inputs:** `romPath`: the ROM to replay on. `recordingPath`, `branchId`: the attempt (default the current or most
  recent recording). `toActionIndex`: replay only up to a `recordingSpan`'s `toActionIndex`.
  `onDivergence:"continue"`: play every input past the first difference. `expect` (`scene`, `variables`,
  `frames:"ignore"`) with `finishRecording:true`: judge the end and stop the replay's recording with that verdict.
- **Use it:** after each rebuild instead of playing a route again by hand. Read `replay.status` (`matched` or
  `diverged`) and the `expected`, `actual` and `end` images; a change you made on purpose also differs: look, then
  replay with `onDivergence:"continue"`. Check `replay.replayedActions` against `replay.source.actionCount`. For a game
  with a test plan, `chromatic_playtest` replays every bound check for you.
- **Refusals:** a wrong `toActionIndex`, `branchId` or `sessionId`, or a `recording.maxFrames` shorter than the route:
  the current session keeps running; fix the input. A branch restored from another build's checkpoint replays only
  up to that restore: pass `toActionIndex` up to it.
- **Example:** `chromatic_emulator_replay {"romPath": "build/game.gbc", "recordingPath": "artifacts/playtests/<recording>", "toActionIndex": 42}`
- **More:** [replay after a rebuild](../../../rom-debugging/references/recorded-playtesting.md#replay-after-a-rebuild).

## `chromatic_playtest`

hermretro's own tool for the game's test plan (`docs/game/TEST-PLAN.md`): binds each check to the recorded attempt
that passed it, and replays every bound check on the game's ROM as it is now, each judging itself in the same call.

- **Inputs:** `action`: `run` (default; `checks` limits it to some bound checks), `bind` or `unbind`. For `bind`:
  `check` (its ID, such as `T3`), `recording` (a `recordingPath` or session id from a fresh boot with `recording:{}`),
  `toActionIndex` (the step's `recordingSpan.toActionIndex` where the check passed; required while still recording;
  never for F1), `expect` (`scene`, `variables`; default every frame must match). For several checks one recording
  passed, `bindings` instead of `check`: one item per check with its own `toActionIndex`, `branchId` and `expect`,
  all bound or none; with `bindings`, none of those fields is given at the top level (`INVALID_ARGUMENTS`).
- **Use it:** play each check's Given first, then end a step on its Then and note that step's
  `recordingSpan.sessionId`, `branchId` and `toActionIndex` (a check bound to another check's evidence proves
  nothing; each boot starts another recording, and a checkpoint restore another branch). Bind each recording's
  checks in one call with `bindings`. A `scene` and `variables` are read only where the inputs
  end, and with them the frames are not compared: a Then that is something seen (a locked message, a picture)
  needs `"frames": "match"` in `expect`, alone or beside the scene and variables. A check the replay cannot judge,
  such as how the music sounds, stays `needs review`. Bind F1 to the whole run stopped with `outcome:"passed"`. Run
  `chromatic_playtest {}` after every rebuild (the build's `testPlan` says when). Each check answers `passed`,
  `sampled`, `failed` or `error` with its images; give F1's `finishRun` to `chromatic_build_report`. A run ends the
  emulator session and leaves the last replay's open. `chromatic_present_game` and the report wait for it
  (`PLAYTEST_FIRST`).
- **Refusals:** `INVALID_BINDING`: nothing was bound; fix every item in `problems` (an unknown check, a recording
  still being made without `toActionIndex`, an F1 run not stopped `passed` or with a checkpoint restore, a bad
  `expect`). `NOT_RUN`: nothing was kept (no test plan, no
  ROM in `build/`, a named check unbound or changed in the plan, a refused replay, a build finished during the run);
  do what `error` says and run again. `PARENT_ONLY`: only the main conversation binds or runs checks. `NO_PROJECT`:
  select or create the game first.
- **Example:** `chromatic_playtest {"action": "bind", "recording": "artifacts/playtests/<recording>", "bindings": [{"check": "T3", "branchId": "branch-0001", "toActionIndex": 31}, {"check": "T4", "branchId": "branch-0001", "toActionIndex": 57, "expect": {"scene": "Cellar", "variables": {"Oil": 2}}}]}`
- **More:** [the test plan, replayed](../../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed),
  [finishable](../../../rom-debugging/SKILL.md#finishable).

## `chromatic_emulator_review`

Reads the inputs, retained frames and coverage of a recorded interval without playing, capturing or loading a ROM;
it also works after the emulator closed.

- **Inputs:** `sessionId`, `branchId`, `fromActionIndex`, `toActionIndex`: copied from a step's `recordingSpan`,
  never reconstructed; `fromFrame`, `toFrame` and `prefixPin`, in a span from `detail:"full"`, are optional.
  `recordingPath` for an earlier recording. `maxImages`
  (1 to 8, default 4); `imageLayout:"contact-sheet"` labels them in one image.
- **Use it:** to look again at what an earlier step showed, without stepping to produce an overview. It does not
  judge an outcome: inspect the frames yourself.
- **Refusals:** "requires an exact sessionId" or "branchId": copy them from the step's `recordingSpan`. "Review
  requires an ordered interval of at most ...": narrow the interval or review it in parts.
- **Example:** `chromatic_emulator_review {"sessionId": "<recordingSpan.sessionId>", "branchId": "branch-0001", "fromActionIndex": 0, "toActionIndex": 3, "maxImages": 8, "imageLayout": "contact-sheet"}`
- **More:** [review an interval already played](../../../rom-debugging/references/recorded-playtesting.md#review-an-interval-already-played).

## `chromatic_emulator_clip`

Makes a GIF from a recording's retained frames without reopening the ROM; sparse samples are held, never interpolated.

- **Inputs:** `branchId`: the branch the reviewed frames came from (left out, the recording's current branch,
  which after a checkpoint restore can hold a different route at the same frame numbers). `outputPath`: a new `.gif` inside the recording folder or the project's `artifacts/` (never
  overwritten). `recordingPath`. `startFrame`, `endFrame`: the retained frames between them (evenly thinned past
  the frame limit); or ordered `cuts` (up to 16), each starting and ending on an exact retained frame, never
  thinned. At most 600 selected frames; `cuts` together cover at most 60 seconds of game time.
- **Use it:** to show a moment of play as one image. Record with `recording:{"sampleEveryFrames":1}`
  when every frame matters; restore an archived recording first.
- **Refusals:** "Every montage cut requires both exact endpoints": take each cut's `startFrame` and `endFrame` from
  frames `chromatic_emulator_review` shows were retained, on the same `branchId`. "The requested clip interval has no recorded frames":
  widen the range. "requires a new .gif output path": choose a new name. "Restore an archived recording":
  `chromatic_emulator_recording` `restore` it first.
- **Example:** `chromatic_emulator_clip {"recordingPath": "artifacts/playtests/<recording>", "branchId": "branch-0001", "outputPath": "artifacts/clips/door-before.gif", "startFrame": 120, "endFrame": 156}`
- **More:** [extract a supporting GIF](../../../rom-debugging/references/recorded-playtesting.md#extract-a-supporting-gif).
