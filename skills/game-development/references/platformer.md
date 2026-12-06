# Platformer scenes

How GB Studio 4.3.2's `PLATFORM` scenes move the player, so a plan and a level fit them without a test build. Its
settings are engine fields: read them with `chromatic_engine_field_inspect` (it lists only the project's overrides;
anything not listed has GB Studio's default, given here) and change them with `chromatic_engine_field_update`.
Positions inside the engine are in subpixels: 32 to a pixel, 256 to a tile.

GB Studio's default jump and run, worked out from its platformer code at the default field values:

| Move | Default |
| --- | --- |
| Walk | 1.56 px per frame at full speed, reached after about 40 frames (`plat_walk_vel` 6400, `plat_walk_acc` 152) |
| Run (hold B) | 2.56 px per frame, reached after about 45 frames (`plat_run_vel` 10496, `plat_run_acc` 228) |
| Jump with A held | rises 66 px (just over 8 tiles), top after 32 frames, back to the same height after 50 frames |
| Jump with A tapped | rises 16 px (2 tiles), back down after 18 frames |
| Jump length, same height | about 80 px (10 tiles) at full walking speed, about 130 px (16 tiles) at full running speed |
| Jump from a standstill | about 46 px (under 6 tiles) with A and the direction held all the way; shorter when A is let go early |
| Run-up | full walking speed takes about 33 px (4 tiles); one tile of run-up already carries a held jump about 70 px |
| Landing lower than the take-off | about 3 px longer per tile lower (89 px onto ground 4 tiles down, at full walking speed) |
| Walking off a ledge | lands about 9 px out 1 tile down, 14 px at 2 tiles, 19 px at 4 (full walking speed) |
| Drop through a one-way platform | Down + A tapped (`INPUT_PLATFORM_DROP_THROUGH`), on by default (`FEAT_PLATFORM_DROP_THROUGH`) |

Frames here are frames in the air. A tap is A pressed for one frame and let go before the jump's first frame in
the air; held for that frame too, the jump rises 20 px over 20 frames, and letting go later gives a height between
that and 66 px.

A field's units: velocities (`plat_*_vel`) are 128ths of a subpixel per frame, so 4096 is 1 px per frame;
`plat_jump_vel` 16384 starts a jump at 4 px per frame, and gravity (`plat_grav` 1792, or `plat_hold_grav` 512 while
A is held) slows it each frame. Change one, and the jump changes with it: measure it again on a build before
placing gaps and hazards against it.

The drop-through is a control the player has whether or not the game mentions it: list it in the brief's controls and
the in-game instructions, or turn `FEAT_PLATFORM_DROP_THROUGH` off.
