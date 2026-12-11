# Playing the game and finding faults

A clean build is not a playtest, and a title screen is not a game. Play the exact ROM the last build made, from
power-on, the way a player would.

## Playing it in the emulator

- `chromatic_emulator_run {"romPath": "build/game.gbc", "restart": true}` boots it as a Game Boy Color
  (`chromatic_emulator_observe {}` shows the current frame).
- `chromatic_emulator_step {"buttons": ["right", "a"], "frames": 20}` holds a set of buttons for a number of frames
  (`[]` is none held); `inputs` plays a sequence in one call: press, wait, press. Look at the frames it returns.
- `chromatic_emulator_inspect {"view": "memory", "symbol": "lit", "length": 1}` reads one of the game's variables
  by its C name, with `value` for 1 or 2 bytes (unsigned, little-endian; a signed one is read as its two's
  complement). The variable is a global outside any function and not `static` (a `static` one has no symbol), in
  work RAM: a `const`, a function or a banked symbol answers `SYMBOL_NOT_READABLE`, and so does one from `0xD000`
  on while the game has a work RAM bank other than 1 selected, and one in cartridge RAM but in the cases
  [saves](banks-and-saves.md#saves) gives. `SYMBOLS_DO_NOT_MATCH`: the emulator is running another ROM than the
  last build; run `build/game.gbc` again.
- `chromatic_emulator_inspect {"view": "oam", "visibleOnly": true}` lists the sprites: screen position, tile,
  attributes (`attributes & 0x20` is flipped), and with `includeScanlineSummary` the lines holding more than ten.
- `chromatic_emulator_audio {}` reads the sound channels ([sound](sound.md#checking-it)).

A step ends where the emulator's frame ends, which knows nothing of `vsync()`: by then the game is some way into its
next update, so a variable may already hold what that update gave it, or half of it. To read an update whole, have
the game copy what matters, when the update completes, into the one of two copies it last left alone, then set a
one-byte variable naming that copy, and read the copy it names without stepping in between.

`chromatic_emulator_debug`, `debugMode: "source"` and a step's `until`, `watch` or `debug` work only on GB Studio
games: on a game written in C their refusal says so, and rebuilding does not change that. A step's `until` and
`watch` are refused before anything runs, its `debug` after the step's inputs have run, so the game has moved on.
Read variables with `symbol` between steps instead.

When the game has a test plan, record the runs that prove its checks (`"recording": {}` on
`chromatic_emulator_run`), bind each check to its recording and run `chromatic_playtest {}` after each rebuild
([the test plan, replayed](../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed)); without
a plan it answers `NOT_RUN`. Bind a C game's checks without `expect`, so the replay must match the recording's
frames: a `scene` or `variables` there is read only through GB Studio's source debugging, so the check comes back
an error and presenting waits. Check a variable by hand with `chromatic_emulator_inspect` and `symbol`.

## What to play

- From power-on: the title appears, the controls start the game, the D-pad moves, releasing stops as designed.
- The mechanic's yes and no: a press in range and one out of range, a jump that lands and one that hits a ceiling.
- Walls and edges at corners and at full speed; nothing stuck in a wall.
- A loss and a retry: everything a run owns starts fresh (read the variables: position, lives, timers, enemies).
- A win, every level through to the ending, and what comes after it.
- Pause, sound and saves, when the game has them ([saves](banks-and-saves.md#saves)).

After fixing a fault, rebuild and play the same inputs again on the new ROM.

## Faults by their symptom

| Symptom | Look at |
| --- | --- |
| The build fails | `diagnostics` in order, each saying what to do; fix the first error ([building](building.md#reading-the-result)) |
| The build succeeds with warnings | its `COMPILER_WARNING`s, by file and line: a constant that overflows its type, a comparison always true, a missing prototype are bugs; past 16 (`diagnosticsTruncated`), and those from GBDK's own headers, in the log at `logPath` |
| A blank or white screen | `DISPLAY_ON` and `SHOW_BKG` after loading; palettes loaded with `set_bkg_palette` and `set_sprite_palette`; tiles loaded where the map's numbers point |
| Garbled background | tile numbers against what was loaded where; background tiles 128–255 overwritten by sprite tiles; the attribute map's VRAM bank bit; `VBK_REG` left at 1 |
| A sprite missing or wrong | `SHOW_SPRITES`, 8 × 8 or 8 × 16 mode, its tile, its palette bits, the (8, 16) offset added once; `chromatic_emulator_inspect` `"view": "oam"`; more than ten on its line |
| Buttons repeat, stick or miss | a press read from held instead of edges; a press carried across a screen change (`input_clear`); input read twice a frame |
| Only later levels or a bigger ROM fail | `game.map`: which bank holds the data; a pointer used while its bank is not mapped; `SWITCH_ROM` from banked code |
| A retry starts wrong | a variable the new run does not reset: read it with `symbol` at the start of the second run |
| It slows down or flickers | too much work a frame: whole-map writes while playing, loops over every tile, many sprites on one line |
| Garbage after a while | an array written past its end (a sprite or effect list), a counter that wraps its type |
| The save is lost or wrong | `saveKiB` is 0; `ENABLE_RAM` before reading; the save's version, size or check sum; what `save_load` answered, read by name |
