# Custom scene types in C

A scene type is the C code that runs a scene every frame: `TOPDOWN`, `PLATFORM`, `SHMUP` and the others are each
two functions in GB Studio's engine. When none of them can do what a scene needs (a raster-scrolling title, a
rhythm lane, a road drawn in perspective, a player that moves along a path), give the game its own type: a GB
Studio 4.3.2 engine plugin in the game's `plugins/` folder. The game stays a normal GB Studio project: the editor
lists the type with the built-in ones and `chromatic_rom_build` compiles it with the engine.

Try the built-in types, events and engine fields first ([extensions](extensions-and-build.md#choose-the-smallest-extension)).
Add a new type; never replace a built-in one.

## The files

One plugin, three files. Write them with `write_file`; the folder name (`orbit` below) is yours to choose.

| File | What it is |
| --- | --- |
| `plugins/<name>/engine/engine.json` | Declares the type and its engine fields |
| `plugins/<name>/engine/include/states/<type>.h` | Declares the two functions |
| `plugins/<name>/engine/src/states/<type>.c` | The scene type's code |

At build time everything under `plugins/<name>/engine/` is copied over the engine at the same path, so `src/` and
`include/` mirror the engine's own folders. Every `.c` and `.s` under `src/` is compiled, and each object file is
named after its file alone: give your file a name no engine file has (`orbit.c`, never `actor.c` or `camera.c`). No
`plugin.json` is needed.

## engine.json

- `version` must be `"4.3.0-e1"`, the engine GB Studio 4.3.2 ships; without it every build warns that the plugin
  is based on an unknown engine version.
- `sceneTypes` lists each new type: `key` (a capital letter, then capital letters, digits and `_`: it becomes a C
  name), `label` (the name the editor shows) and `files` (the type's header and source, relative to `engine/`).
- `fields` (optional) lists its engine fields (below).

## The key selects the code

- A scene uses the type when its `type` is the key, exactly: `chromatic_scene_update {"sceneId": "...", "type":
  "ORBIT"}` or `chromatic_scene_create` with `"type": "ORBIT"`.
- The key, in lower case, names the two functions the engine calls: key `ORBIT` needs `orbit_init` and
  `orbit_update`, spelt exactly so.
- A new type has no player sprite, and its player is invisible until it gets one: `chromatic_settings_update
  {"settings": {"defaultPlayerSprites": {"ORBIT": "<sprite id>"}}}` adds it to the sprites the other types have (a
  scene's own `playerSpriteSheetId` comes first).
- A scene whose `type` no `engine.json` declares is left out of the ROM (GB Studio's warning, `Scene type
  "<type>" is not enabled`, is in the build's log); with no scene left, the build fails with `No scenes are
  included in your project`. After adding a type, play a scene of it, not only the build.

## The two functions

Both are `void <type>_init(void) BANKED;` and `void <type>_update(void) BANKED;`, in a file that starts with
`#pragma bank 255` (the linker picks its ROM bank) and includes `data/states_defines.h` first.

- **`_init`** runs once each time a scene of the type loads: after its actors and the player are placed, before the
  first frame is drawn and before the scene's fade-in and start script. Set the camera, the player's position and
  your own variables here: they keep their values from the last scene otherwise.
- **`_update`** runs once a frame, before the engine moves the camera, scrolls, updates and draws the actors and
  projectiles, and checks the player's collisions with actors. It does not run while the game is locked: GB Studio
  locks it while the scene's start script, an actor's interaction script or a trigger's script runs, so the scene's
  own movement waits for them as the built-in types' does.

In `_update`:

- Return within the frame. Never wait for a frame (`wait_vbl_done`, `delay`), loop until a button is pressed, or
  turn the screen off: the whole game, scripts included, stops until it returns.
- Read input with the `INPUT_*` macros from `input.h`: `INPUT_LEFT`, `INPUT_A` and the others while held,
  `INPUT_A_PRESSED` and the others on the first frame only.
- Move the player by writing `PLAYER.pos.x` and `PLAYER.pos.y` (`actor.h`), in subpixels: 32 to a pixel,
  `PX_TO_SUBPX(px)` and `SUBPX_TO_PX(subpx)` from `math.h`. The scene's size in pixels is `image_width` and
  `image_height` (`data_manager.h`). Keep the player inside them: a position below 0 wraps to the far edge.
- The camera follows the player by itself (`camera.h`): set `camera_offset_x`, `camera_offset_y`,
  `camera_deadzone_x` and `camera_deadzone_y` in `_init` to change how. A Set Camera Position or Camera Move To
  event stops the following. A Change Scene or Restore Previous Scene event starts it again, and so does a Set
  Camera Lock On Player event (`EVENT_CAMERA_SET_LOCK`) in the same scene; a Game Data Load does not, so a scene
  that must follow also sets `camera_settings |= CAMERA_LOCK_FLAG;` in `_init`. A scene the size of the screen
  (20 × 18 tiles) never scrolls.
- To run triggers and actors' scripts, copy how `topdown.c` does it: `trigger_activate_at_intersection(&PLAYER.bounds,
  &PLAYER.pos, FALSE)` (`trigger.h`), `actor_overlapping_player()` and `player_register_collision_with(actor)`
  (`actor.h`), and `script_execute(...)` (`vm.h`).
- Build angles with `SIN(angle)` and `COS(angle)` from `sincos.h`: the angle is a byte (256 to a turn, 0 up, 64
  right) and the result is −127 to 127.

## Engine fields

A field the plugin declares is set like any other, with `chromatic_engine_field_update {"updates": [{"id":
"orbit_speed", "value": 2}]}`, and the editor shows it in the type's settings.

- `cType` `"UBYTE"`, `"BYTE"`, `"UWORD"` or `"WORD"`: define a global of that C type with the field's `key` as its
  name in your `.c` file. The game sets it before the first scene, to the project's value or `defaultValue`, and
  only when a scene uses the field's `sceneType`.
- `cType` `"define"`: a choice fixed at build time, written into `data/states_defines.h`. A slider, number or
  select becomes `#define <key> <value>`. A checkbox becomes `#define <key>` with no value when it is on and
  nothing when it is off: test it with `#ifdef <key>`, never as a number.
- `type` is how the editor shows it: `"slider"` (with `min`, `max`), `"number"`, `"checkbox"`, `"select"` (with
  `options`). `group` and `label` are the heading and name it shows there.

## Limits

- One `.c` file's code and its `const` tables go into one 16 KB ROM bank: split a large type into several files.
- Globals take RAM, which the engine mostly uses: keep the type's state to a few dozen bytes and its tables
  `const`.
- The compiler is GBDK's SDCC: `int` is 16 bits, there is no floating point, and nothing allocates memory. Use
  `UBYTE`, `BYTE`, `UWORD` and `WORD`, and shift instead of dividing.
- A compile error fails `chromatic_rom_build` with the compiler's lines in `diagnostics`; the whole output is at
  its `logPath`.
- A published game's plugins are code that runs when someone builds it: the publish lists them, and an install asks
  before building such a game.

## Worked example: an orbit scene

`ORBIT` keeps the player on a circle 48 px around the middle of the scene: holding Right goes clockwise, Left
anticlockwise, `orbit_speed` steps of 256 to a turn each frame. No built-in type moves the player along a curve.

`plugins/orbit/engine/engine.json`:

```json
{
  "version": "4.3.0-e1",
  "sceneTypes": [
    {
      "key": "ORBIT",
      "label": "Orbit",
      "files": ["include/states/orbit.h", "src/states/orbit.c"]
    }
  ],
  "fields": [
    {
      "key": "orbit_speed",
      "sceneType": "ORBIT",
      "label": "Orbit speed",
      "group": "Orbit",
      "type": "slider",
      "cType": "UBYTE",
      "defaultValue": 1,
      "min": 1,
      "max": 8
    }
  ]
}
```

`plugins/orbit/engine/include/states/orbit.h`:

```c
#ifndef STATE_ORBIT_H
#define STATE_ORBIT_H

#include <gbdk/platform.h>

void orbit_init(void) BANKED;
void orbit_update(void) BANKED;

#endif
```

`plugins/orbit/engine/src/states/orbit.c`:

```c
#pragma bank 255

#include "data/states_defines.h"
#include "states/orbit.h"

#include "actor.h"
#include "data_manager.h"
#include "input.h"
#include "sincos.h"

#define ORBIT_RADIUS 48

UBYTE orbit_speed;
static UBYTE orbit_angle;

static void orbit_place(void) {
    PLAYER.pos.x = PX_TO_SUBPX((image_width >> 1) + ((SIN(orbit_angle) * ORBIT_RADIUS) >> 7));
    PLAYER.pos.y = PX_TO_SUBPX((image_height >> 1) - ((COS(orbit_angle) * ORBIT_RADIUS) >> 7));
}

void orbit_init(void) BANKED {
    orbit_angle = 0;
    orbit_place();
}

void orbit_update(void) BANKED {
    if (INPUT_RIGHT) {
        orbit_angle += orbit_speed;
    } else if (INPUT_LEFT) {
        orbit_angle -= orbit_speed;
    }
    orbit_place();
}
```

Then give `ORBIT` a player sprite (`defaultPlayerSprites`, above), set a scene's `type` to `ORBIT`, build, and
play it: in a 20 × 18 tile scene the player starts at (80, 25), straight above the middle, and with `orbit_speed`
2, holding Right for 32 frames brings it to (127, 72), right of the middle (`chromatic_emulator_debug`'s
`live.player` `pixelX` and `pixelY`). Look at the frame too: the player's sprite is on the circle.
