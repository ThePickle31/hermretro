---
name: c-game-development
description: "Build and edit C games using GBDK and gbdk.json."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-development, hermretro:pixel-art, hermretro:rom-debugging, hermretro:game-planning, hermretro:deployment]
---

# Making a game in C

Follow the selected engine and the current approval stage. A bound chat already has its project.
For an approved new game use `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
Use the returned root. Keep the source in this project even if a feature is difficult.

## Build a playable loop

1. Read `gbdk.json` and `src/main.c`. Write C and headers under `src/`, included data under `assets/`,
   art sources in `art/` and local helpers in `scratch/`. Keep regular files only. Never change generated
   `build/` files, `.hermretro/`, licence or managed card fields. For `write_file` and `patch` use absolute paths
   from `projectRoot`.
2. Get input, movement, one mechanic, failure, retry and a win working early. Use the pieces below
   selectively. Author controls and game state in C. Scene, event and asset-import tools are for other projects.
3. For art, keep PNGs under `assets/`. Run `chromatic_graphics_analyze` without `colorMode`, then
   `chromatic_graphics_to_c`. Follow the returned `use` instructions. Load a sprite sheet once, then show
   its frames. Convert again after changing a PNG.
4. Use only `chromatic_rom_build {}`. Read the first diagnostic's `code` and `suggestedAction`, fix it
   and rebuild. See `logPath` for truncated diagnostics or compiler details. Changes to `gbdk.json`, `src/`
   or `assets/` need another build.
5. Play `chromatic_emulator_run {"romPath":"build/game.gbc","restart":true}`, step inputs and inspect frames.
   For a global use `chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`.
   Use frame evidence for bindings. Skip scene predicates, web exports and script debugging.
6. In an open review, submit only that stage. For delivery verify the full agreed game on the latest ROM,
   including ending, loss and retry. With a test plan run `chromatic_playtest {}` after rebuilds.
   Follow `hermretro:rom-debugging` for proof and exceptions. Fill `chromatic_game_info`, write the README,
   present the cartridge with `chromatic_present_game` and submit one `chromatic_build_report`.
   When evidence needs report approval first, present after acceptance.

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


Read a piece with `skill_view("hermretro:c-game-development", file_path="templates/pieces/body.c")`.
Write the source and matching header into the game's `src/`. For the complete Glimmer Hedge example see
[the sample game](references/pieces.md#the-sample-game). Copy only into a new project.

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

Use [planning](../game-planning/SKILL.md) for scope and level design, [pixel art](../pixel-art/SKILL.md)
for art quality, [deployment](../deployment/SKILL.md) for physical play and
[sharing](../hermretro-game-uploading/SKILL.md) for export or publication.
