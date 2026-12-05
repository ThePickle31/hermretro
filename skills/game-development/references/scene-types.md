# Scene types

How GB Studio 4.3.2's `PLATFORM`, `TOPDOWN` and `SHMUP` scenes move the player, so a plan and a level fit them
without a test build. Their settings are engine fields: read them with `chromatic_engine_field_inspect` (it lists only
the project's overrides; anything not listed has GB Studio's default, given here) and change them with
`chromatic_engine_field_update`. Positions inside the engine are in subpixels: 32 to a pixel, 256 to a tile.

## Platformer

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

## Top-down grid

- **The grid.** A tap moves the player one cell; holding a direction starts another step at each cell, and the
  player always stops on a whole cell. Cells are 8 px by default, 16 px with
  `chromatic_engine_field_update {"updates":[{"id":"topdown_grid","value":16}]}`. On the 16 px grid the player's
  cells are at even tile x and odd tile y (GB Studio snaps the start there), so put actors and items at even x and
  odd y too, and build walls and triggers from 2 × 2-tile blocks starting at even x and even y. A patrolling actor
  moves 2 tiles per cell.
- **Actors block the player.** Every actor with collisions on (not pinned, not disabled with
  `EVENT_ACTOR_COLLISIONS_DISABLE`) stops the player in front of it. Walking into an actor in a collision group
  counts as touching it (its hit scripts run) and the player stays where it is; to take a pickup the player walks
  into it, then on into the cell once its script has disabled its collisions.
- **Touches are checked on cells.** The engine checks whether the player overlaps an actor only while the player
  stands on a cell (every frame) and as it starts a move, not while it is between cells. A moving enemy passes
  through the player; the hit comes when the player is standing or about to step.
- **The player's box in corridors.** On the 8 px grid a 16 × 16 box needs passages 2 tiles wide and 2 tiles high,
  and the player gets through only when lined up with them exactly, one press at a time. For a maze, use the 16 px
  grid with 2 × 2-tile walls; or, on the 8 px grid, give the player a 16 × 8 box at its feet
  (`chromatic_sprite_edit` `boundsX` 0, `boundsY` 0, `boundsWidth` 16, `boundsHeight` 8), so passages left and
  right need only 1 tile of height, and keep up-and-down passages 2 tiles wide.

## Shoot-'em-up

- **Direction.** The scene scrolls the way the player faces when it starts: the project's `startDirection` for the
  first scene, or the `direction` of the `chromatic_script_transition` that enters it: facing right, the screen
  travels right through the scene; left, up and down likewise. Place the player at the end the screen starts from.
- **Speed.** `shooter_scroll_speed` is in subpixels per frame: 32 (the default) is 1 px per frame, 60 px a
  second; it goes from 0 to 128 (4 px per frame), and at 0 the screen does not scroll. Crossing a scene from one end
  takes about (scene length in px − 160) ÷ (speed ÷ 32) frames for a horizontal scroll, with 144 in place of 160
  for a vertical one; a player placed partway along starts the screen there, so count only the distance left.
- **The end.** Scrolling stops for good when the far edge of the scene reaches the edge of the screen. Nothing else
  happens there: put the boss, a trigger or a timed scene switch at that end.
- **Movement** (`SHOOTER_MOVEMENT_TYPE`). GB Studio's default, `MOVEMENT_TYPE_FREE`, moves the player in all eight
  directions and keeps it inside the screen along the scroll. With `MOVEMENT_TYPE_LOCK_PERPENDICULAR` the player
  moves only across the scroll (up and down in a horizontal shooter, left and right in a vertical one) and the
  screen carries it along. Walls stop the player's own moves but not the scroll, so leave a way past every wall the
  scroll brings at the player. A new project has `MOVEMENT_TYPE_FREE`: check the field before planning controls.
  The screen's edge stops the player's collision box, not its picture, and a
  [HUD](event-cookbook.md#hud-text-on-the-overlay) on row 17 covers the bottom 8 px of the screen: the player can
  slide under it. Make the collision box reach down to the picture's lowest pixels, so at most 8 px of it is
  covered, and keep its `boundsX` at 0, narrowing it from the right: a box inset from the left lets the player's
  position pass the scene's left edge, where it wraps and the player vanishes. In a horizontal shooter whose
  scene is 18 tiles high the HUD stays over scene row 17, and solid collision along that row stops the player
  above it (not with `SHOOTER_WALL_COLLISION_GROUP` set: the row would hurt). In a taller scene or a vertical shooter the HUD's row is not a fixed row of the scene.
- **Across the scroll** the scene's edges stop the player, and the screen follows it once it is more than 16 px
  from the middle. A horizontal shooter whose scene is 18 tiles high (the screen) never scrolls up or down.
- **Triggers** (`SHOOTER_TRIGGER_ACTIVATION`) run when the player touches them (`ON_PLAYER_COLLISION`, the
  default) or as they scroll onto the screen (`ON_SCREEN_ENTER`), which suits starting a wave or a boss.
- **Hurting walls** (`SHOOTER_WALL_COLLISION_GROUP`): `COLLISION_GROUP_1` to `_3` makes touching a wall run the
  scene's `playerHit1Script` to `playerHit3Script`, as an actor in that group does.
- **Enemies wake as they scroll in.** An actor's `updateScript` starts as its tile column (or row) scrolls in, a
  tile or so ahead of the screen's edge, and stops once it is about 48 px behind the screen (see
  [actors off screen](gb-studio-behaviours.md#movement-and-collisions)). Place enemies along the level where they
  should appear.

## Shooting

Enemies go in collision group 2, so touching one runs the scene's `playerHit2Script` like a
[hazard](event-cookbook.md#hazard). The player's shots are projectiles in group 1 that hit only actors in group 2
(`collisionMask`); the scene's start script fires one each time A is pressed (fire the way the level scrolls):

```json
[
  {"command": "EVENT_SET_INPUT_SCRIPT", "args": {"input": ["a"], "override": true}, "children": {"true": [
    {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "player", "x": 0, "y": 0, "directionType": "direction", "direction": "right", "speed": 3, "animSpeed": 15, "lifeTime": 0.8, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "1", "collisionMask": ["2"]}}
  ]}}
]
```

A shot in group 1 runs the enemy's `hit1Script` (group 2 runs `hit2Script`, group 3 `hit3Script`), not its
`script`. This enemy `hit1Script` removes the enemy, counts it in variable 0 and redraws the
[HUD](event-cookbook.md#hud-text-on-the-overlay) (script target
`{"sceneId": "<scene id>", "actorId": "<enemy id>", "scriptKey": "hit1Script"}`):

```json
[
  {"command": "EVENT_ACTOR_DEACTIVATE", "args": {"actorId": "$self$"}},
  {"command": "EVENT_INC_VALUE", "args": {"variable": "0"}},
  {"command": "EVENT_OVERLAY_SHOW", "args": {"color": "white", "x": 0, "y": 17}},
  {"command": "EVENT_TEXT_DRAW", "args": {"text": "COINS $00$ LIVES $01$", "x": 1, "y": 0, "location": "overlay"}}
]
```

`EVENT_ACTOR_DEACTIVATE` stops the enemy's `updateScript` and keeps it gone until the scene is entered again; the
hit script itself runs on to its end. Hiding it with collisions off would leave its `updateScript` firing.

An enemy fires back from its `updateScript`. Its shots hit only the player, and a shot in group 3 runs the scene's
`playerHit3Script`. This one stands still in a level scrolling at 1 px a frame, so it is in view for about 2.7
seconds: its script starts about a tile before it shows, so it waits 0.3 seconds, fires as it comes in and again
1.5 seconds later, then waits until it is behind the screen and removes itself. Each shot lives 1.2 seconds, 144 px at speed 2:

```json
[
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 0.3}, "units": "time"}},
  {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "$self$", "x": 0, "y": 0, "directionType": "target", "targetActorId": "player", "speed": 2, "animSpeed": 15, "lifeTime": 1.2, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "3", "collisionMask": ["player"]}},
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 1.5}, "units": "time"}},
  {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "$self$", "x": 0, "y": 0, "directionType": "target", "targetActorId": "player", "speed": 2, "animSpeed": 15, "lifeTime": 1.2, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "3", "collisionMask": ["player"]}},
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 1.7}, "units": "time"}},
  {"command": "EVENT_ACTOR_DEACTIVATE", "args": {"actorId": "$self$"}}
]
```

The `updateScript` runs again from its top for as long as the enemy is awake, which includes the 48 px after it has
left the screen: without an end of its own an enemy keeps firing from where the player cannot see it. Give every
enemy that fires a set number of shots, the first after it has come into view and each timed to leave while the
enemy is on screen (the scroll's speed and the enemy's own movement say how long that is). After the last one, an
enemy that scrolls out waits until it has left the screen and ends with `EVENT_ACTOR_DEACTIVATE`, as above, which removes it wherever it is. One that
stays in view (at the level's end, where the scroll stops) ends with `{"command": "EVENT_STOP", "args": {}}`
instead: the script does not run again, and the enemy can still be hit.

Projectile `speed` is in pixels per frame and `lifeTime` in seconds (at most 4, in steps of 0.1). A shot travels
speed × 60 × `lifeTime` pixels of the scene (144 px above) while the screen scrolls after it: fired the way a level
scrolls at 1 px per frame, that shot gains 2 px a frame on the screen, 96 px in all. An enemy can be hit as soon as
it wakes, a little before it scrolls into view, so a shot that outlives the screen clears the level of enemies
nobody saw. Choose the `lifeTime` from the farthest forward the player can fire and the room from there to the
screen's edge: room ÷ ((speed − the scroll's px per frame) × 60) seconds, which needs a shot faster than the
scroll and an answer of 4 or less. A player that moves freely along the scroll fires from anywhere, so no one value
fits: a shot that reaches the edge from the back of the screen hits enemies before they appear when fired from the
front, and one sized for the front falls short from the back. Decide which the game wants and write it in the
brief; either way a shot travels no farther than the screen is long. Check it on a build, at the end of the level
too: there the scroll has stopped and the same shot reaches farther. A shot that hits the
player runs the hit script even during the 20 frames after a touch: where the player stays in place after a hit, use
[hit and keep playing](event-cookbook.md#hit-and-keep-playing). Which actor a shot hits, and when a second shot is
ignored: [projectile hits](gb-studio-behaviours.md#movement-and-collisions).
