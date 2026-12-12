---
name: c-game-development
description: "Make a Game Boy Color game in C with GBDK for the Chromatic: the game's folder, the build, the cartridge, art, sound, saves, finding faults, and pieces of C that are known to build and play."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-development, hermretro:pixel-art, hermretro:rom-debugging, hermretro:game-planning, hermretro:deployment]
---

# Making a game in C

A game written in C is yours from the first line: its input, states, movement, physics, collision, screens, art,
sound and rules are the C you write, built by GBDK into a real Game Boy Color cartridge that a Chromatic plays.
Nothing here says what the game should be. This skill says how the cartridge works, what the tools do with your
source, and hands over pieces of C that are known to build and play: copy them, change them, or write your own.

A game written in C is a folder whose project file is `gbdk.json` (in any letter case). The GB Studio tools (scenes,
actors, scripts, settings, assets, tilemaps, the project inspection, the browser export) answer it with `C_GAME`;
everything else works on it.

## The game's folder

| Path | What it holds |
| --- | --- |
| `gbdk.json` | `name` (the cartridge's title), `author`, `colorMode` (`"gbc-only"`, the default, or `"gbc"`), `saveKiB` (`0`, the default, `8`, `32` or `128` of battery-backed RAM) |
| `src/` | every `.c`, `.h` and `.s` of the game; each `.c` and `.s` is compiled |
| `assets/` | pictures to make into C, and data a source reads whole with `INCBIN(name, "assets/…")` (`gbdk/incbin.h`) |
| `art/` | the sources of the game's art: the script that draws a PNG, the PNG |
| `scratch/` | helper scripts and notes; stays on this machine, out of builds |
| `build/` | written by the build only: `game.gbc` and `game.gbc.debug/` |

Write the source with your file tools (`write_file`, `patch`, absolute paths). `chromatic_rom_build` is the only
build: there is no Makefile and there are no compiler flags to choose. It compiles every source under `src/` and
links them with autobanking, an MBC5 cartridge, the battery RAM `saveKiB` asks for and the colour flag of
`colorMode` ([building](references/building.md)). The Games page, presenting and publishing judge the ROM by a
digest of `gbdk.json`, `src/` and `assets/`: after any change there, build again. A link or a special file in
`src/` or `assets/` refuses the build, and there or in `art/` the publish: keep regular files only.

## The loop of work

1. `chromatic_project_create {"name": "Lantern Moth", "template": "c", "select": true}` makes the game (in a new
   game's conversation, the one project created becomes that conversation's game). Its `src/main.c` already boots:
   a marker the D-pad moves, and A near the target turns it green.
2. Write the game in `src/`, small and playable first: boot, input, one thing that moves, the mechanic, a way to
   win or lose and retry. Then grow it.
3. `chromatic_rom_build {}`. Read `diagnostics`: each says what failed and what to do, with the file and line where
   there is one, and the compiler's warnings come as `COMPILER_WARNING`. `diagnostics` holds at most 16
   (`diagnosticsTruncated` then true); the rest, and warnings from GBDK's own headers, are in the log at `logPath`.
   Fix the first error and build again.
4. Play the exact ROM: `chromatic_emulator_run {"romPath": "build/game.gbc", "restart": true}`, then
   `chromatic_emulator_step` with buttons and frames, and look at the frames it returns.
5. Read the game's own variables by name: `chromatic_emulator_inspect {"view": "memory", "symbol": "score", "length": 2}`.
6. When the game has a test plan, record the runs that prove its checks, bind each to its recording's frames and run
   `chromatic_playtest {}` after each rebuild ([playing and finding faults](references/playing-and-faults.md)).
7. Fill the game card (`chromatic_game_info`, its cover drawn in `art/cover/`), write its `README.md`,
   `chromatic_present_game`, and end the turn with `chromatic_build_report`, as for every game
   ([in hermretro](../game-development/SKILL.md#in-hermretro)).

Putting the ROM on a Chromatic goes through [deployment](../deployment/SKILL.md). Publishing goes through
`hermretro:hermretro-game-uploading`, for both local export and GitHub. Source includes a current ROM when available and carries `gbdk.json`, `src/`, `assets/` and
`art/`, never `build/game.gbc.debug/` or `scratch/`.

## Pieces of C

Small, complete files in this skill's `templates/pieces/`, each doing one job and each built and played by
hermretro's own tests. Every header says how to use it.

| Piece | Files | What it does |
| --- | --- | --- |
| The frame loop and states | `main.c` | title, play, pause and over, a fresh run on every retry |
| Input | `input.c`, `input.h` | held buttons and presses (edges), once a frame |
| Movement and collision | `body.c`, `body.h` | fixed-point speed, two-axis collision against tiles |
| Sprites | `sprites.c`, `sprites.h` | metasprites (multi-tile actors), flipped, unused sprites hidden |
| Text and numbers | `hud.c`, `hud.h` | a font as tiles on the window layer |
| Fades | `fade.c`, `fade.h` | every palette to black and back |
| A map larger than the screen | `scroll.c`, `scroll.h` | a camera over a map up to 255 tiles a side |
| Banked data and code | `levels.c`, `levels.h`, `far.c`, `far.h` | data and a function in a bank the linker picks, read from anywhere |
| Saves | `save.c`, `save.h` | battery RAM with a version and a check sum |
| Sound | `sound.c`, `sound.h`, `tune.c`, `tune.h` | a frame-driven player for the four channels, a tune, two effects |
| Randomness | `random.c`, `random.h` | numbers seeded from when the player pressed |

Read one with `skill_view("hermretro:c-game-development", file_path="templates/pieces/body.c")` and write what it
shows into the game's `src/` with `write_file`, its `.h` the same way. The build reads only the game's own folder, so
a piece is used by copying it in. What each needs and how they fit together: [the pieces](references/pieces.md).

`templates/game/` is a small complete game made only from the pieces, Glimmer Hedge: light the eight lanterns of a
hedge maze before the moths take your three sparks. Copy `templates/game/` and [the pieces it
uses](references/pieces.md#the-sample-game) into a new game's folder and it builds and plays.

## Pages

- [Building](references/building.md): what the build does with the folder, its result, what it refuses, the
  cartridge's header and the map.
- [The cartridge](references/cartridge.md): the screen, tiles, VRAM, palettes and attributes, sprites, the window,
  coordinates.
- [The game loop](references/game-loop.md): frames, input, states, fixed-point movement and collision, randomness,
  the frame's budget.
- [Banks and saves](references/banks-and-saves.md): banking with autobank, far calls, reading the map, battery
  RAM.
- [Sound](references/sound.md): the four channels, the sound piece, a tune and effects.
- [Art](references/art.md): from a picture to the screen, and tiles written by hand.
- [Playing and finding faults](references/playing-and-faults.md): the emulator on a C game, and each symptom's
  causes.
- [The pieces](references/pieces.md): each piece's tiles, palettes and calls, and the sample game.

## Done

- The game is complete and playable on the latest build, from power-on: its controls, its mechanic, a win or an
  ending, a loss and a retry where it has them.
- The ROM is `build/game.gbc` from `chromatic_rom_build`, its source is `src/` and its art's sources are in `art/`.
- What was checked in the emulator is said as that, never as checked on a Chromatic.
