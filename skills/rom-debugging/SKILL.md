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

Work from the user's actual cartridge and project: the game this conversation has selected, never the bundled
starter or a sample ROM ([project selection rules](../game-development/references/project-selection.md) when
nothing is selected). If compiler or PyBoy availability is uncertain, use `chromatic_toolchain_doctor` and report
unavailable checks; never install a runtime silently. Preserve existing user saves and evidence.

If the Chromatic tools cannot start or dependencies are missing, use the [setup skill](../setup/SKILL.md).
Select build and/or emulator components for the requested checks; ROM inspection
alone needs only the runtime.

## Browser previews

Show the game to the user, and reuse or close preview, emulator and capture sessions, as the game-development
skill's [browser previews](../game-development/SKILL.md#browser-previews) says.

If the browser is unavailable, locked or unreachable, retain its state and
continue gameplay with the public PyBoy loop below on the intended exact ROM;
browser access is not a prerequisite. Keep browser UI/annotation and physical-device/capture checks
separate. See [headless fallback](references/stepped-playtesting.md#when-browser-play-is-unavailable)
for retained evidence and scoped failures. When a preview URL refuses the connection, do not invent a port or
reuse an old URL: follow [a preview URL refuses the connection](../game-development/references/browser-preview.md#a-preview-url-refuses-the-connection).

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

The result is compact: frame, held and sampled buttons, each sample's frame and
`recordingSpan` (the attempt's `sessionId` and `branchId`, and the action
indices the step added), with the image of the last frame. Mark an input `sample:true`
to also see its last frame (at most 8 samples a call), give `scale` 2–4 for
larger images, `colorCorrection:"chromatic"` to see a color-hardware session's
colors as the Chromatic shows them, and `detail:"full"` only when you need ROM,
runtime, clock, recording state or sample hashes. A step always advances and samples at least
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

**Reach a goal before stepping by hand:**
`chromatic_emulator_reach {"goal":{"scene":"Level 2"}}` finds the inputs on a
copy of the game and plays them. See [reach a goal](references/stepped-playtesting.md#reach-a-goal).

**Play until something happens in one step.** Give `until` with inputs long
enough to reach it, instead of a few frames at a time:
`{"inputs":[{"buttons":["right"],"frames":600}],"until":[{"scene":"changes"},{"variable":"Lives","below":3}]}`
stops on the frame the scene changes or a life is lost, and samples it;
`stopped` names which and the frame. `watch:{"variableNames":[...]}` lists each
change with its frame in `events`, the first 32. See
[play until something happens](references/stepped-playtesting.md#play-until-something-happens).

If images fail, check `execution` separately from `imageDelivery`. The input may
have advanced even if no image arrived or transport left execution unknown. Do
not repeat it to recover evidence; use inert observation or `chromatic_emulator_review`
of a retained interval. See [stepped playtesting](references/stepped-playtesting.md)
for execution status, contact sheets, cancellation, and cleanup.

For a game with a test plan, **bind each check and after every rebuild run
`chromatic_playtest {}`** instead of choosing what to replay yourself. A check
whose Then is a state binds the `chromatic_emulator_reach` steps that reached it
from a fresh boot: each run searches them again, so a moved platform or door
does not break it. Name the lives and pickup variables in them (a life lost as
an `avoid`, a pickup as a `goal`): the run's contact sheet shows deaths and
pickups only for those. A Then that is something seen binds a recording: play
with `recording:{}` on a fresh boot and note the `recordingSpan.sessionId`,
`branchId` and `toActionIndex` where it passes. Each check answers `passed`,
`sampled`, `failed` or `error`
([the test plan, replayed](references/recorded-playtesting.md#the-test-plan-replayed)).
`chromatic_present_game` and `chromatic_build_report` are refused until every
bound check and F1 pass on the latest build; a build's `testPlan` names the
checks it left to replay. A session id names a recording kept where
`recording:{}` keeps it; for one kept elsewhere, give its `recordingPath`.

```text
chromatic_playtest {"action":"bind","check":"T3","reach":[{"goal":{"scene":"Level 1"}},{"goal":{"variable":"Seeds","equals":2},"avoid":[{"variable":"Lives","below":3}],"toward":"right"}]}
chromatic_playtest {"action":"bind","recording":"<recordingSpan.sessionId>","bindings":[{"check":"T4","branchId":"<T4's branchId>","toActionIndex":<T4's toActionIndex>}]}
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
for at least one frame, and restore only onto the same build; when the new ROM no longer counts as it
([what does](references/recorded-playtesting.md#checkpoints-are-for-the-same-build)), replay instead.

## Finishable

A game is **finishable** when one run from power-on reaches its ending on the
exact ROM the user gets, with no checkpoint restores, save-state loads, memory
writes or debug shortcuts in between. Prove it once all of the game is in.
Start the recording before the run, never after: boot that ROM fresh with
`restart:true` and `recording:{}`, play to the ending, step on with no
buttons until its fade-in is over and it shows (a frame from inside the fade
is pale or black), then stop the recording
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
check its result on this ROM ([the report's card](../game-development/references/tools/handing-over.md)
has every result), held to what
`chromatic_playtest` last answered for a bound one there: `passed` for a replay
that passed or was `sampled`, `failed` for one that failed, and after an `error`
`passed` only with that check's `evidence`, your own recording of this ROM
showing it pass ([the outcomes](references/recorded-playtesting.md#the-test-plan-replayed)).
A check the user must judge (sound, the real Chromatic) is `needs review`;
`not run` is only for one with no result on this ROM and no such status. The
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

- Builds open nothing for the user. With "Keep the playable copy current" on (the default), a successful project
  `chromatic_rom_build` also prepares the Desktop player and reports it in `player` and `nextStep`; with it off the
  result has no `player` and the copy is prepared by `chromatic_web_preview`. Follow `nextStep`, say so when
  `player.ready` is false, and never
  claim a build is in a player that still holds an older one. `chromatic_present_game` returns `BUILD_FIRST`
  until a verified player holds the current build.
- Playtest the ROM the user will play when you test right before presenting, and pass its path to
  `chromatic_emulator_run`. Which file that is:
  - A game installed from a link with its source: its own `build/game.gbc` or `build/game.gb`, the newer one when
    both exist.
  - A game installed from a link without its source, or the copy of one kept through an update: the cartridge its
    install checked (its `build/game.gbc` or `build/game.gb`); the emulator refuses another path for it.
  - An authored game when the build's result says `player.mode: "direct"`: the `outputPath` returned by that
    build. Desktop plays this exact cartridge with GB Studio's stock browser runtime.
  - An authored game using the web export: once the export is ready, use `build/web/<rom>`, where `rom` comes
    from `build/web/gbstudio.json`. The export plays the current cartridge unless the project uses batteryless
    saves, in which case GB Studio compiles the web cartridge without them.
- The player saves the user's screenshots and recordings under `<project>/captures/`. **Ask Hermes** and
  marked annotations put a message with `Screenshot: <path>` into this game's chat: open that file.
- Each chat has its own engine worker for one project. After a long idle period it is shut down; the next
  call restores the selection, and its `notice` says the emulator, preview and held buttons were reset.
- An emulator lease left on a game by a worker that was killed (a Hermes restart, a crash) is cleared by
  hermretro itself once it proves the owning process is gone: `chromatic_emulator_run` then just works, and
  its `notice` names the lease it cleared. If `chromatic_emulator_run` is still refused with "Recording access
  is live or unresolved", the owner is still running: another chat's emulator on this game, or another app
  using the same project. Tell the user which game it is and that its emulator is open elsewhere. Do not
  delete the lease, kill a process or ask the user to restart Hermes.
- Links into `../<skill>/` are sibling hermretro skills: open them with
  `skill_view("hermretro:<skill>", file_path="references/<file>")`.
