# The emulator

These tools play a real ROM in a headless PyBoy emulator: boot it, hold buttons for exact frames, look at the genuine
frames, and read the game's live state, sprites, memory and sound registers. Nothing advances between calls. Booting,
stepping and closing run only in the main conversation (`LEASE_REQUIRED`, `PARENT_ONLY` from a delegated subagent);
the reading tools (`observe`, `debug`, `inspect`, `audio`, `status`) work from one too.

## `chromatic_emulator_run`

Boots a ROM in this chat's emulator session, or reuses the running one when the ROM is unchanged.

- **Use it:** after a build. Boot with `recording:{}` for checkpoints, replays, test-plan bindings and the finishable
  run; leave it out for quick looks. It starts in source mode when a GB Studio build in this session captured debug
  artifacts for this ROM, so `chromatic_emulator_debug` and a step's `debug` work at once; a C game's ROM boots in ROM
  mode. Then `chromatic_emulator_observe` or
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

- **Use it:** to play. Send a press, wait and press again as one `inputs` list, never as repeated identical calls
  (Hermes drops the repeats). End with `{"buttons":[],"frames":1}` before a checkpoint save. Keep the returned
  `recordingSpan` for review and bindings.
- **Refusals:** `GB_STUDIO_TOOL_ERROR` "This recording is finalized": the recording was stopped; boot again with
  `chromatic_emulator_run` (`restart:true`) or continue with `chromatic_emulator_replay`. An error that confirms the
  inputs ran but lost the image: do not repeat the input; call `chromatic_emulator_observe`. `SOURCE_DEBUG_DISABLED`
  with `until` or `watch`: the session runs a ROM without its build's debug artifacts; boot the ROM the last
  `chromatic_rom_build` returned. `SOURCE_DEBUG_INVALID_QUERY`: a scene no build scene is named; use one the error
  lists. Nothing ran in either case. In a game written in C, `until` and `watch` are refused before anything runs,
  and `debug` after the step's inputs have run, so the game has moved on: step frames and read variables with
  `chromatic_emulator_inspect`.
- **Example:** `chromatic_emulator_step {"inputs": [{"buttons": ["right"], "frames": 20, "sample": true}, {"buttons": [], "frames": 1}], "debug": {"variableNames": ["Keys"]}}`
- **Example:** `chromatic_emulator_step {"inputs": [{"buttons": ["right"], "frames": 600}], "until": [{"scene": "changes"}, {"variable": "Lives", "below": 3}], "watch": {"variableNames": ["Score"]}}`
- **More:** [make each input explicit](../../../rom-debugging/references/stepped-playtesting.md#make-each-input-explicit),
  [see the live state in the same call](../../../rom-debugging/references/stepped-playtesting.md#see-the-live-state-in-the-same-call).

## `chromatic_emulator_observe`

Returns the current 160×144 frame and the frame and input metadata without advancing, changing the held buttons or
adding to the recording.

- **Use it:** to look without playing: after `chromatic_emulator_run`, or when a step's image did not arrive.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first.
- **Example:** `chromatic_emulator_observe {"scale": 2}`
- **More:** [steps and observations](../emulator-playtesting.md#steps-and-observations).

## `chromatic_emulator_debug`

Reads the current scene, named variables, the player's and named actors' positions and movement, the dialogue or menu
state with the buttons it accepts, running scripts and authored collision tiles, on a paused frame.

- **Use it:** `collisions` is in tiles of the current scene.
- **Refusals:** `SOURCE_DEBUG_DISABLED`: the session runs in ROM mode; rebuild with `chromatic_rom_build` and run the
  ROM it returns. A game written in C has no such state to read: use `chromatic_emulator_inspect`. `SOURCE_DEBUG_STALE_SOURCE`: the sources changed after that build; rebuild. `SOURCE_DEBUG_VARIABLE_UNAVAILABLE`,
  `SOURCE_DEBUG_ACTOR_UNAVAILABLE`: no such name, or an ambiguous one; the message lists the real names or IDs.
  `SOURCE_DEBUG_COLLISIONS_UNAVAILABLE`: this scene has no authored collision grid.
- **Example:** `chromatic_emulator_debug {"variableNames": ["has_oil"], "actors": ["Guard"]}`
- **More:** [memory and live state](../emulator-playtesting.md#memory-and-live-state),
  [bounded hardware and source diagnostics](../../../rom-debugging/references/emulation-and-regression.md#bounded-hardware-and-source-diagnostics).

## `chromatic_emulator_inspect`

Reads hardware sprites (OAM) or a bounded byte range (up to 2,048 bytes) of VRAM, WRAM, OAM or HRAM without
advancing.

- **Use it:** for sprite counts, flicker and the 10-sprites-per-line limit, or raw tile data. In a game written in C,
  `symbol` reads a variable by its C name (with `view: "memory"` and `length`, 1 to 256 bytes; a `length` of 1 or 2
  also gives `value`) while the emulator runs the game's last build. A step ends at the end of the emulator's frame,
  which knows nothing of `vsync()`: by then `vsync()` has returned and the game is some way into its next update, or
  anywhere in one that takes more than a frame, so a variable may already hold what the next update gave it, or half
  of it. A count of updates the game adds to as each completes, seen to change, confirms an update completed, not
  that what is read then is that update's, and a step can end partway through a copy: to read an update whole, have
  the game copy what matters, when the update completes, into the one of two copies it last left alone, then set a
  one-byte variable naming that copy, and read the copy it names without stepping in between.
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first. "The requested
  byte range exceeds the region": `offset` plus `length` must stay inside the region. With `symbol`:
  `SYMBOLS_DO_NOT_MATCH`: build with `chromatic_rom_build` and run `build/game.gbc`; `SYMBOL_NOT_FOUND` names the
  nearest; `SYMBOL_NOT_READABLE`: a banked symbol, a `const` or a function in ROM, a read past its RAM, or a variable
  in cartridge RAM the cartridge has none of (set `saveKiB`), or has more than one bank of (`saveKiB` 32 or 128: the
  read cannot tell which bank holds it; keep the variable in work RAM, or use `saveKiB` 8, to read it by name), or
  whose window reads `0xFF` in every byte on this frame, as it does while the game has it disabled (read it once the
  game has it enabled and has written to it), or a variable in work RAM from `0xD000` on while the game has a work
  RAM bank other than 1 selected (`SVBK`, `0xFF70`): GBDK places it in bank 1, so read it on a frame where the game
  has bank 1 selected.
- **Example:** `chromatic_emulator_inspect {"view": "oam", "visibleOnly": true, "includeScanlineSummary": true}`
- **More:** [memory and live state](../emulator-playtesting.md#memory-and-live-state),
  [playing a game written in C](../../../c-game-development/references/playing-and-faults.md).

## `chromatic_emulator_audio`

Reads the sound hardware's registers on the current frame: whether sound is on and, per channel (`pulse1`, `pulse2`,
`wave`, `noise`), whether it is enabled, its DAC on, panned to a speaker, and its start volume or output level.

- **Use it:** on the frames just after a sound effect or song should start (it reads one frame).
- **Refusals:** "No emulator session is running": boot the ROM with `chromatic_emulator_run` first.
- **Example:** `chromatic_emulator_audio {}`
- **More:** [what the frames prove](../emulator-playtesting.md#what-the-frames-prove),
  [music and sound](../music-and-sound.md).

## `chromatic_emulator_status`

Reports the open ROM's identity, frame count, execution time, recording limits and held buttons without advancing.

- **Use it:** to check what is loaded and which buttons are held before stepping.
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
