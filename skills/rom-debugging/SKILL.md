---
name: rom-debugging
description: "Build, inspect, and debug Game Boy or Game Boy Color ROMs. Use for native project or GBDK build failures, browser previews, direct emulator playtesting, and source or cartridge diagnostics."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, rom, emulator, debugging]
    related_skills: [hermretro:game-development, hermretro:deployment, hermretro:setup]
---

# ModRetro Chromatic ROM debugging

Each tool's card (what it does, the inputs that matter, its refusals and an example) is in the
[game-development skill](../game-development/SKILL.md#the-tools-by-job); this skill covers finding what goes wrong in a build or in play.

Work from the user's actual cartridge and project. Select the intended project
explicitly; an unconfigured `chromatic_project_select` needs its absolute `.gbsproj` path,
and `chromatic_project_create` leaves it unselected unless called with `select:true`.
Never fall back to the bundled starter. See the [project selection rules](../game-development/references/project-selection.md)
when no authorized project or workspace is selected. If compiler or optional
PyBoy availability is uncertain, use `chromatic_toolchain_doctor`; report unavailable
checks rather than substituting a sample ROM or silently installing a runtime.
Use authorized ROMs and output roots; preserve existing user saves and evidence.

If the Chromatic tools cannot start or dependencies are missing, use the [setup skill](../setup/SKILL.md).
Select build and/or emulator components for the requested checks; ROM inspection
alone needs only the runtime.

## Browser previews

Show the game to the user in the **hermretro emulator** beside the chat: once everything agreed with the user is in it and you have tested it, call `chromatic_present_game`, optionally with a short `note` on what to try. Do not open `chromatic_web_preview` URLs, including screenshot Open links, yourself, and do not reload the player with `drive_preview`. Only if the user says they cannot see the emulator, open `studio.playerUrl` from that result with `desktop_preview` (`action: "open"`); without desktop tools, give the user that URL. Give `chromatic_device_capture` URLs to the user without claiming they opened (not yet verified inside Hermes). Never launch an external browser yourself.

If the browser is unavailable, locked or unreachable, retain its state and
continue gameplay with the public PyBoy loop below on the intended exact ROM;
browser access is not a prerequisite. Use the setup skill's `emulator` component
if needed. Keep browser UI/annotation and physical-device/capture checks
separate. See [headless fallback](references/stepped-playtesting.md#when-browser-play-is-unavailable)
for retained evidence and scoped failures.

Reuse the active preview URL or emulator/capture session for the same task. When temporary testing is complete, close only the session this task owns with `chromatic_web_preview_close`, `chromatic_emulator_close`, or `chromatic_device_capture {"action":"close"}`. Preserve user play (including paused games), ongoing recordings, and unresolved saves or commands; inspect status and retain recovery evidence before closing. Never scan processes, kill by name, claim an unfamiliar port, or clean up another task's session. An unknown action is not safe to replay.

### A preview URL refuses the connection

Preview URLs belong to the engine worker (one per chat) that opened them. A plugin
update, a restart, an idle worker shutdown, or a fresh chat can leave an old browser tab pointing at a closed server.
On every platform, including Windows, inspect `chromatic_web_preview {"action":"status"}`
in the owning session before reusing a URL. A connection-refused page alone is
not evidence of browser policy, a missing emulator, or a device-driver problem.

If there is no live preview in the current session, select the user's original
project and call `chromatic_web_preview {"action":"recover"}` to reopen its verified export without compiling. If no unchanged export exists, use `chromatic_web_preview {}` to build and open it, then present
the game again with `chromatic_present_game`. Do not invent the port, reuse a historical URL, or rebuild
with `force:true` just to reopen a server. Preserve any unresolved recording or
save from the old owner; opening a new preview does not recover unsaved state.
If a live listener is reported but the browser still fails, retain the exact
error and inspect the current owner; do not reset security settings or loop on
reload. An explicit access refusal must not be bypassed through another caller.

## Build and choose the right evidence

- Build the selected project with `chromatic_rom_build` and inspect its returned cartridge
  with `chromatic_rom_inspect`. Preserve compiler stderr and exit status on failures; the
  whole compiler output is in the build's `logPath`. A `DEPRECATED_EVENT` diagnostic is a
  warning; a failed process, missing/invalid ROM, or mismatched artifact is not a successful build. A GBDK
  `sourcePath` probe proves only its C source compiled.
- For direct model playtesting, use the optional PyBoy `chromatic_emulator_*` tools. The
  model making the change should choose each bounded input, inspect the actual
  returned frames, and decide what to do next; the emulator stays paused between
  calls.
- For interactive human play or annotation, `chromatic_web_preview {}` opens or reuses the
  selected project's official Binjgb browser export; show it to the user with
  `chromatic_present_game`. [Browser playback](references/emulation-and-regression.md#official-browser-play),
  [saved progress](../game-development/references/preview-states-and-recording.md#saved-progress), and
  [frame annotation](../game-development/references/preview-evidence-and-annotation.md#annotate-a-game-preview) cover
  those modes. A browser export, a native `chromatic_rom_build`, PyBoy, and physical
  hardware each establish different facts. For physical Chromatic play or
  flashing, use [Chromatic deployment](../deployment/SKILL.md).

## Direct play and regression checks

Example: hold right, add A for two frames, then release every button, all in one call:

```text
chromatic_emulator_run {"romPath":"<absolute ROM outputPath returned by the build>","restart":true,"initialFrames":120}
chromatic_emulator_observe {}
chromatic_emulator_step {"inputs":[{"buttons":["right"],"frames":12,"sample":true},{"buttons":["right","a"],"frames":2},{"buttons":[],"frames":1}]}
```

Every input supplies the **complete held-button set** for its frames; one call
advances at most 3,600 frames over at most 64 inputs. The set persists: repeated
buttons stay held without a new press; `[]` releases all buttons but still
advances frames. A single held set can also be sent as
`{"buttons":["right"],"frames":12}`.

**Send a sequence as one `inputs` list, never as repeated identical calls in one
turn.** Hermes drops a tool call identical to an earlier one in the same turn
without saying so, so "press A, wait, press A, wait" as separate calls loses
presses. Put the presses and waits in one list:
`{"inputs":[{"buttons":["a"],"frames":2},{"buttons":[],"frames":30},{"buttons":["a"],"frames":2},{"buttons":[],"frames":30}]}`.

The result is compact: frame, held and sampled buttons, sample hashes and
`recordingSpan`, with the image of the last frame. Mark an input `sample:true`
to also see its last frame (at most 8 samples a call), give `scale` 2–4 for
larger images, `colorCorrection:"chromatic"` to see a color-hardware session's
colors as the Chromatic shows them, and `detail:"full"` only when you need ROM,
runtime, clock or recording state. A step always advances and samples at least
one frame; to only look, use `chromatic_emulator_observe {}`. It is inert: it
reads the genuine 160 × 144 framebuffer without advancing frames, delivering
input, or changing a recording. Stopping a recording ends its session: boot
again with `chromatic_emulator_run`, or continue from its end with
`chromatic_emulator_replay` given the `recordingPath` and `branchId` that `stop`
returned ([after a stop](references/recorded-playtesting.md#retain-an-attempt)).
Use short inputs near uncertain timings and consecutive samples for flicker; a
sampled frame proves nothing about gaps.

To see the live state after the inputs (player and actor positions, the text
box or menu waiting for a button, variables), add `debug` to the same step
instead of a separate `chromatic_emulator_debug` call:
`{"inputs":[...],"debug":{"actors":["Guard"],"variableNames":["has_key"]}}`.
`debug:{}` returns the player, `ui`, scripts and the scene; variables only when
named. See [stepped playtesting](references/stepped-playtesting.md#see-the-live-state-in-the-same-call).

If images fail, check `execution` separately from `imageDelivery`. The input may
have advanced even if no image arrived or transport left execution unknown. Do
not repeat it to recover evidence; use inert observation or `chromatic_emulator_review`
of a retained interval. See [stepped playtesting](references/stepped-playtesting.md)
for execution status, contact sheets, cancellation, and cleanup.

Play with `recording:{}` on a fresh boot so the route can be replayed. For a
game with a test plan, **bind each check to the recording as it passes, and
after every rebuild run `chromatic_playtest {}`** instead of choosing what to
replay yourself: it replays every bound check on the new ROM and answers
`passed`, `sampled`, `failed` or `error` for each
([the test plan, replayed](references/recorded-playtesting.md#the-test-plan-replayed)).
`chromatic_present_game` and `chromatic_build_report` are refused until every
bound check and F1 pass on the latest build; a build's `testPlan` names the
checks it left to replay.

```text
chromatic_playtest {"action":"bind","check":"T3","recording":"<recordingPath>","toActionIndex":<recordingSpan.toActionIndex>}
chromatic_playtest {}
```

**For any other recorded attempt, replay it onto the new ROM instead of playing
the route again by hand:**

```text
chromatic_emulator_replay {"romPath":"<new ROM outputPath>"}
```

It boots the new ROM as the attempt booted, plays every recorded input in one
call and compares each frame with the attempt's. `status:"matched"` with
`coverage:"every-frame"` means the new ROM showed the same frames all the way;
an attempt recorded before replay existed kept only every few frames
(`coverage:"retained-frames"`), and only those were compared. `status:"diverged"`
stops at the first frame that differs and returns the new (`actual`) image, with
the recorded one (`expected`) when the attempt kept it: a difference you made on
purpose, or a regression. To play the rest of the route anyway, replay the same
attempt again with `onDivergence:"continue"`, naming it from `replay.source`:

```text
chromatic_emulator_replay {"romPath":"<new ROM outputPath>","recordingPath":"<replay.source.recordingPath>","branchId":"<replay.source.branchId>","onDivergence":"continue"}
```

`toActionIndex` (a `recordingSpan`'s `toActionIndex`) stops where the fix is to
be checked. The session stays open where the replay ended, recorded as a new
attempt, so keep playing, save checkpoints or replay again from there. A
cartridge with a real-time clock replays best effort (`deterministic:false`).
See [replay after a rebuild](references/recorded-playtesting.md#replay-after-a-rebuild).

An unchanged ROM reuses its session; use `restart:true` for an intentional fresh
boot and `chromatic_emulator_close {}` before selecting another project. For
branching an attempt, see [recordings and checkpoints](references/recorded-playtesting.md).
Checkpoints need a recording: boot with `recording:{}` before playing to where
you will save, or every save is refused. Save after a step that ends with `[]`
for at least one frame, and restore only into the same build and runtime,
including the worker hash: the identical ROM (a rebuild of the unchanged
project gives the same bytes), or a rebuild that differs only in its save
signature when both builds came from `chromatic_rom_build` in this session with
their debug symbols. After an edit that changes the ROM otherwise, replay
instead.

## Finishable

A game is **finishable** when one run from power-on reaches its ending on the
exact ROM the user gets, with no checkpoint restores, save-state loads, memory
writes or debug shortcuts in between. Prove it once all of the game is in.
Start the recording before the run, never after: boot that ROM fresh with
`restart:true` and `recording:{}`, play to the ending, then stop the recording
with `chromatic_emulator_recording {"action":"stop","outcome":"passed"}` (or
`failed`, with the reason) and keep its `recordingPath`: it is the evidence.
Checkpoints are fine while finding a bug, but a route pieced together from them
shows each part works, not that the game can be finished, and a recording with
a restore in it is no finishable run. A build whose ROM changed (another
SHA-256) needs the run again; a run on an earlier ROM does not count, and a
rebuild with the same bytes keeps it.

From that run, report the difficulty in `chromatic_build_report`: time to
finish, deaths or retries and where, and what you tuned, and give its
`recordingPath` as `finishRun`. The report checks that recording: it must be in
the project, made on the game's ROM as it is now, stopped, and free of
checkpoint restores. For a game with a test plan, the report gives each open
check its result on this ROM (`not run` for any you did not play on it) and the
run is the plan's finishable check (F1): an F1 `passed` or `failed` with no
`finishRun` is refused, and so is a `passed` one whose recording was not stopped
with `outcome:"passed"` (closing the emulator records no outcome). With no such
run on this ROM (the ending unreachable, the run skipped, a game with no
ending), report what happened instead, as `hermretro:game-planning` step 6 says.

## Diagnose and report

For variable values, the current scene, live player and actor positions,
whether dialogue or a menu is waiting for a button, add `debug` to the step that
gets there; for authored collision/event references or `detail:"full"`, call
`chromatic_emulator_debug` while paused. Both read the ROM the last
build returned (builds capture debug artifacts and `chromatic_emulator_run`
starts their ROM in source mode by default). Read
state there instead of decoding WRAM or `symbols.noi` by hand. They require
authenticated same-build artifacts and unchanged source; unsupported or
optimized-out data stays unavailable. For bounded OAM/VRAM/WRAM/HRAM inspection
(up to 2,048 bytes), use `chromatic_emulator_inspect`. To check that music or a sound effect plays, step to just
after it starts and call `chromatic_emulator_audio`: it reads the sound hardware's registers on that frame
(`active`, and per channel `active`, `enabled`, `dac`, `panned`, `startVolume` or `outputLevel`). See [hardware and source diagnostics](references/emulation-and-regression.md#bounded-hardware-and-source-diagnostics)
or [cartridge headers, hardware limits, and common failures](references/hardware-and-cartridge.md).

Distinguish authored source, typechecks or generated imagery, static dialogue or
art previews, a compiled native cartridge, and actual observed runtime frames.
Neither sampled images nor host-side throughput prove how audio sounds, saves, physical
hardware behavior, or cartridge CPU-cycle performance. Report what ran, what
the frames showed, and what remains unverified. hermretro runs on Linux and macOS
only.

## In hermretro

- Builds open nothing for the user. With "Keep the playable copy current" on (the default), each
  successful project `chromatic_rom_build` also refreshes the playable web copy, and the result's `player`
  and `nextStep` report it. If `player.ready` is false, say the playable copy could not be updated and
  why. If `nextStep` says the preview still belongs to an older build, follow it and do not claim the new
  build is in a player. `chromatic_present_game` returns `BUILD_FIRST` until the copy is the engine's own copy of
  the current build; its `nextStep` says what to do.
- Playtest the ROM the user will play: the emulator beside the chat loads the web copy
  (`build/web/rom/*.gbc`), which holds the last build's own ROM byte for byte, unless the project has
  batteryless saves on (GB Studio then compiles the web copy without them). Pass its path to
  `chromatic_emulator_run` when you test right before presenting.
- The player saves the user's screenshots and recordings under `<project>/captures/`. **Ask Hermes** and
  marked annotations put a message with `Screenshot: <path>` into this game's chat: open that file.
- Each chat has its own engine worker for one project. After a long idle period it is shut down; the next
  call restores the selection, and its `notice` says the emulator, preview and held buttons were reset.
  Call `chromatic_*` tools directly, never from `execute_code`; delegated subagents can only inspect.
- An emulator lease left on a game by a worker that was killed (a Hermes restart, a crash) is cleared by
  hermretro itself once it proves the owning process is gone: `chromatic_emulator_run` then just works, and
  its `notice` names the lease it cleared. If `chromatic_emulator_run` is still refused with "Recording access
  is live or unresolved", the owner is still running: another chat's emulator on this game, or another app
  using the same project. Tell the user which game it is and that its emulator is open elsewhere. Do not
  delete the lease, kill a process or ask the user to restart Hermes.
- Links into `../<skill>/` are sibling hermretro skills: open them with
  `skill_view("hermretro:<skill>", file_path="references/<file>")`.
