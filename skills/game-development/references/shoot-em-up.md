# Shoot-'em-up scenes

How GB Studio 4.3.2's `SHMUP` scenes scroll, stop and move the player, so a plan and a level fit them without a test
build. Its settings are engine fields: read them with `chromatic_engine_field_inspect` (it lists only the project's
overrides; anything not listed has GB Studio's default, given here) and change them with
`chromatic_engine_field_update`. Shooting and enemies that fire back: [shooting](shooting.md).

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
  position pass the scene's left edge, where it wraps and the player vanishes (`chromatic_rom_build` warns: `PLAYER_WRAPS_AT_EDGE`). In a horizontal shooter whose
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
