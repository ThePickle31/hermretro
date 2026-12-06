# The emulator

These tools play a real ROM in a headless PyBoy emulator: boot it, hold buttons for exact frames, look at the genuine
frames, and read the game's live state, sprites, memory and sound registers. Nothing advances between calls. Booting,
stepping and closing run only in the main conversation (`LEASE_REQUIRED`, `PARENT_ONLY` from a delegated subagent);
the reading tools (`observe`, `debug`, `inspect`, `audio`, `status`) work from one too.

## `chromatic_emulator_run`

Boots a ROM in this chat's emulator session, or reuses the running one when the ROM is unchanged.

- **Inputs:** `romPath`: the exact `outputPath` from `chromatic_rom_build` (or `chromatic_rom_inspect`'s `path`).
  `recording:{}`: a fresh recorded boot (for checkpoints, replays, test-plan bindings and the finishable run); leave
  it out for quick looks. `restart:true`: an intentional fresh boot. `initialFrames`: frames to run on a fresh boot
  (default 120). `cgb:false` forces monochrome.
- **Use it:** after a build. It starts in source mode when the last build in this session made this ROM, so
  `chromatic_emulator_debug` and a step's `debug` work at once. Then `chromatic_emulator_observe` or
  `chromatic_emulator_step`. The user's player may play a different file: which one is in
  [ROM debugging](../../../rom-debugging/SKILL.md#in-hermretro).
- **Refusals:** `EMULATOR_BUSY`: the session is still closing; wait and call again. `GB_STUDIO_TOOL_ERROR` with
  "Recording access is live or unresolved": this game's emulator is open in another chat or app; tell the user,
  never delete the lease or kill a process. "Retained recording quota reached": the project's recordings folder is
  full (about 16 at the default 64 MiB); boot without `recording`, or ask the owner before archiving old attempts.
- **Example:** `chromatic_emulator_run {"romPath": "build/game.gbc", "restart": true, "recording": {}}`
- **More:** [emulator playtesting](../emulator-playtesting.md),
  [play the selected project](../../../rom-debugging/references/stepped-playtesting.md#play-the-selected-project),
  [runtime availability](../../../rom-debugging/references/emulation-and-regression.md#runtime-availability).

## `chromatic_emulator_step`

Holds exact button sets for exact native frames and returns real sampled frames. Buttons stay held after the call;
`[]` is neutral.

- **Inputs:** `buttons` with `frames` for one held set, or `inputs` for an ordered sequence in one call (at most 64
  inputs, 3,600 frames and 8 samples): `[{"buttons":["a"],"frames":2},{"buttons":[],"frames":30}]`.
  `sample:true` on an input or `sampleCount` adds images; `scale` enlarges them; `imageLayout:"contact-sheet"` lays
  the same samples out labelled. `debug` (`chromatic_emulator_debug`'s selectors) adds the live state on the last
  frame. `until` stops the step on the frame a condition becomes true (a scene starts, a text box shows, a variable
  or the player's position crosses a value); `watch` lists scene and variable changes with their frames, the first 31 and the last.
- **Use it:** to play. Send a press, wait and press again as one `inputs` list, never as repeated identical calls
  (Hermes drops the repeats). Add `debug` instead of a separate debug call. End with `{"buttons":[],"frames":1}`
  before a checkpoint save. Keep the returned `recordingSpan` for review and bindings. To wait for something, give
  `until` with long inputs in one call; `stopped` names the condition and the frame it stopped on.
- **Refusals:** `GB_STUDIO_TOOL_ERROR` "This recording is finalized": the recording was stopped; boot again with
  `chromatic_emulator_run` (`restart:true`) or continue with `chromatic_emulator_replay`. An error that confirms the
  inputs ran but lost the image: do not repeat the input; call `chromatic_emulator_observe`. `SOURCE_DEBUG_DISABLED`
  with `until` or `watch`: the session runs a ROM without its build's debug artifacts; boot the ROM the last
  `chromatic_rom_build` returned. `SOURCE_DEBUG_INVALID_QUERY`: a scene no build scene is named; use one the error
  lists. Nothing ran in either case.
- **Example:** `chromatic_emulator_step {"inputs": [{"buttons": ["right"], "frames": 20, "sample": true}, {"buttons": [], "frames": 1}], "debug": {"variableNames": ["Keys"]}}`
- **Example:** `chromatic_emulator_step {"inputs": [{"buttons": ["right"], "frames": 600}], "until": [{"scene": "changes"}, {"variable": "Lives", "below": 3}], "watch": {"variableNames": ["Score"]}}`
- **More:** [make each input explicit](../../../rom-debugging/references/stepped-playtesting.md#make-each-input-explicit),
  [see the live state in the same call](../../../rom-debugging/references/stepped-playtesting.md#see-the-live-state-in-the-same-call).

## `chromatic_emulator_reach`

Finds inputs that reach a goal on a copy of the running game and plays them for real: one call instead of stepping
and looking.

- **Inputs:** `goal` (an `until` condition, `{"actor": "<name>", "touches": true}` or `{"survives": <frames>}`),
  `avoid`, `toward`, `budget`.
- **Refusals:** `REACH_AVOID_ALREADY_TRUE`, `REACH_CONTROLLER_PENDING` (step one frame first),
  `REACH_NONDETERMINISTIC` (a real-time clock: step by hand). Nothing ran.
- **Example:** `chromatic_emulator_reach {"goal": {"scene": "Level 2"}, "avoid": [{"variable": "Lives", "below": 3}]}`
- **More:** [reach a goal](../../../rom-debugging/references/stepped-playtesting.md#reach-a-goal).

## `chromatic_emulator_observe`

Returns the current 160×144 frame and the frame and input metadata without advancing, changing the held buttons or
adding to the recording.

- **Inputs:** `scale` enlarges the image; `colorCorrection:"chromatic"` shows a colour game as the Chromatic's screen
  does; `detail:"full"` returns every field.
- **Use it:** to look without playing: after `chromatic_emulator_run`, or when a step's image did not arrive. Use
  `chromatic_emulator_step` to play.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first.
- **Example:** `chromatic_emulator_observe {"scale": 2}`
- **More:** [steps and observations](../emulator-playtesting.md#steps-and-observations).

## `chromatic_emulator_debug`

Reads the current scene, named variables, the player's and named actors' positions and movement, the dialogue or menu
state with the buttons it accepts, running scripts and authored collision tiles, on a paused frame.

- **Inputs:** `variableNames` (authored names or symbols), `actors` (names, IDs or `"all"`; the player is always
  reported), `collisions` (`{"x","y","width","height"}` in tiles of the current scene), `detail:"full"` for the build
  identity and references.
- **Use it:** after `chromatic_emulator_run` on a ROM built in this session; after playing, pass `debug` to
  `chromatic_emulator_step` instead.
- **Refusals:** `SOURCE_DEBUG_DISABLED`: the session runs in ROM mode; rebuild with `chromatic_rom_build` and run the
  ROM it returns. `SOURCE_DEBUG_STALE_SOURCE`: the sources changed after that build; rebuild. `SOURCE_DEBUG_VARIABLE_UNAVAILABLE`,
  `SOURCE_DEBUG_ACTOR_UNAVAILABLE`: no such name, or an ambiguous one; the message lists the real names or IDs.
  `SOURCE_DEBUG_COLLISIONS_UNAVAILABLE`: this scene has no authored collision grid.
- **Example:** `chromatic_emulator_debug {"variableNames": ["has_oil"], "actors": ["Guard"]}`
- **More:** [memory and live state](../emulator-playtesting.md#memory-and-live-state),
  [bounded hardware and source diagnostics](../../../rom-debugging/references/emulation-and-regression.md#bounded-hardware-and-source-diagnostics).

## `chromatic_emulator_inspect`

Reads hardware sprites (OAM) or a bounded byte range (up to 2,048 bytes) of VRAM, WRAM, OAM or HRAM without
advancing.

- **Inputs:** `view`: `oam` (with `visibleOnly`, `limit`, `includeScanlineSummary` for the per-scanline sprite peak),
  or `memory`/`vram` with `region`, `offset` (from the start of the region, not a CPU address) and `length`.
- **Use it:** for sprite counts, flicker and the 10-sprites-per-line limit, or raw tile data. For variables, scenes,
  actors or dialogue use `chromatic_emulator_debug`.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first. "The requested
  byte range exceeds the region": `offset` plus `length` must stay inside the region.
- **Example:** `chromatic_emulator_inspect {"view": "oam", "visibleOnly": true, "includeScanlineSummary": true}`
- **More:** [memory and live state](../emulator-playtesting.md#memory-and-live-state).

## `chromatic_emulator_audio`

Reads the sound hardware's registers on the current frame: whether sound is on and, per channel (`pulse1`, `pulse2`,
`wave`, `noise`), whether it is enabled, its DAC on, panned to a speaker, and its start volume or output level.

- **Use it:** on the frames just after a sound effect or song should start (it reads one frame). It says what the
  game drives, not how it sounds.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first.
- **Example:** `chromatic_emulator_audio {}`
- **More:** [what the frames prove](../emulator-playtesting.md#what-the-frames-prove),
  [music and sound](../music-and-sound.md).

## `chromatic_emulator_status`

Reports the open ROM's identity, frame count, execution time, recording limits and held buttons without advancing.

- **Use it:** to check what is loaded and which buttons are held before stepping. To see whether an emulator is
  active at all without starting one, read `chromatic_session_status`'s `emulatorActive`.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first.
- **Example:** `chromatic_emulator_status {}`

## `chromatic_emulator_close`

Cancels queued or running emulator work, keeps any recording's evidence, stops the emulator and waits for cleanup.
Safe to repeat; never deletes attempts.

- **Use it:** when testing is done, or before switching projects. Close stops an active recording with no outcome:
  stop it with `chromatic_emulator_recording` first when its outcome matters (F1 needs `outcome:"passed"`).
- **Refusals:** `PARENT_ONLY`: only the main conversation closes the emulator.
- **Example:** `chromatic_emulator_close {}`
- **More:** [stop and retain only what you need](../../../rom-debugging/references/stepped-playtesting.md#stop-and-retain-only-what-you-need).
