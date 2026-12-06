# GB Studio behaviours

How GB Studio's compiler and engine behave in ways that build without an error but show up only in play. The
[event cookbook](event-cookbook.md) already follows these. `chromatic_rom_build` warns about the ones marked
*(build warning)*.

## Graphics

- **Sprite palettes show three colours.** GB Studio compiles a sprite palette as `[c0, c0, c1, c3]`: hardware
  entry 0 is transparent, so the colours on screen are the palette's entries 0, 1 and 3, and entry 2 never shows.
  Give `chromatic_palette_create` three colours for a sprite palette (lightest, middle, darkest).
- **A sprite's colours come from its tiles, not its actor** *(build warning)*. In colour, each sprite tile's
  `paletteIndex` picks one of the scene's eight sprite palette slots (default 0); GB Studio never reads an actor's
  `paletteId`, so the actor tools refuse one (`ACTOR_PALETTE_UNSUPPORTED`). Choose the slot with
  `chromatic_asset_import`'s `sprite.paletteIndex`, then `chromatic_palette_assign` the palette to that slot.
  Actors sharing a sprite share its slot: for another colour, import the art again to a new path with another slot.
  A scene that assigns a sprite slot 0-6 none of its sprite tiles use warns (`UNUSED_SPRITE_PALETTE_SLOTS`), in
  `chromatic_graphics_analyze_scene` too. Slot 7 is never reported (it also colours emote bubbles), nor is a scene
  whose sprites cannot all be known (a plugin event, a missing custom script or prefab, no player sprite set).
- **LOGO scenes cannot show text** *(build warning)*. Text in a `LOGO` scene (`EVENT_TEXT`, `EVENT_MENU`,
  `EVENT_CHOICE`, `EVENT_TEXT_DRAW`) draws with glitches. Use `LOGO` for a still picture only; a title or ending with
  words is a `TOPDOWN` scene with the player hidden (`EVENT_ACTOR_HIDE` with `actorId: "player"`).
- **Actor sprites draw over a right-hand menu** *(build warning)*. A text box, a choice and an `EVENT_MENU` with
  `layout: "dialogue"` span the screen's width, and the engine hides sprites below their top edge. An `EVENT_MENU`
  with `layout: "menu"` (or no `layout`: the compiler's default) takes the right half, and on Game Boy Color actors
  and the player under it show through. Put `EVENT_HIDE_SPRITES` before the menu, on every path that reaches it,
  and `EVENT_SHOW_SPRITES` after it; a hide in another branch, a thread or a button script does not count. The
  build warns for actors placed under such a menu, and for the player's start or landing tile, in a scene no larger
  than the screen; in a scrolling scene, check the frame. In a scene with parallax the engine never hides sprites
  under the window, so full-width boxes show them too: hide the sprites there as well.
- **Text never wraps** *(build warning)*. A line wider than its text box draws over the box's frame, and text past
  the screen's right edge is lost. Shorten the line or break it with a newline (`chromatic_dialogue_analyze` suggests
  breaks for `EVENT_TEXT`). The build checks lines without tokens or controls, in the project's font.
- **The overlay stays across scenes.** `EVENT_OVERLAY_SHOW` (a HUD, a black screen) stays on after a scene change
  until `EVENT_OVERLAY_HIDE`. A text box or menu uses the same window and leaves it closed, so show the overlay and
  draw a HUD again once it has closed.
- **Text tiles are reused in a ring.** Every `EVENT_TEXT_DRAW`, text box and menu draws its letters into new tiles
  from one ring, 116 tiles when the game runs in colour and 52 in a mono game (up to one tile per character), and
  when the ring is full GB Studio starts again from its first tile, whatever still shows it. Text left on screen is
  overwritten once that much newer text has been drawn: a HUD whose parts are redrawn separately, or a line redrawn
  shorter over the old one, turns to garbage (`SS 5`). Keep all text that stays up together in one draw, and draw
  it again whole and at the same length, with fixed-width numbers (the
  [event cookbook's HUD](event-cookbook.md#hud-text-on-the-overlay) does).

## Scripts

- **Start scripts begin locked; loops must wait** *(build warning)*. A scene's `script` and its actors'
  `startScript`s start locked: the player cannot move and no other script runs until they end or unlock
  (`EVENT_THREAD_START` and `EVENT_SCRIPT_UNLOCK` unlock, `EVENT_SCRIPT_LOCK` locks again). Loop in a thread or an
  actor's `updateScript`, and wait in every pass (`EVENT_WAIT`; a fade-out, an instant overlay move or a zero-frame
  shake does not wait).
- **The fade-in comes at the first wait** *(build warning)*. GB Studio fades a scene in just before the first event
  of its start scripts (the actors', then the scene's) that waits on screen (`EVENT_WAIT`, text, a move, a fade), or
  at their end, and runs everything before it on a blank screen; a waiting sound is not such an event. A scene whose
  `autoFadeSpeed` is `null` needs its own `EVENT_FADE_IN`.
- **`$0$` is not global variable 0** *(build warning)*. The compiler drops one leading zero from a text token's
  number: `$00$` prints global variable 0, `$01$` and `$1$` both print variable 1, `$12$` variable 12. `$0$` becomes
  an empty name, which GB Studio fills with the script's default variable: the local `L0` in a scene, actor or
  trigger script, the parameter `V0` in a custom script. `$L0$` is a local, `$T0$` a temporary.
- **Button scripts fire on press only.** `EVENT_SET_INPUT_SCRIPT` runs once per press. For something that lasts while
  a button is held, check `EVENT_IF_INPUT` every frame in a thread.
- **Deprecated events** *(build warning)*. Most still build, but GB Studio is removing them: `EVENT_IF_VALUE`,
  `EVENT_IF_TRUE`, `EVENT_IF_FALSE`, `EVENT_IF_VALUE_COMPARE` and `EVENT_IF_EXPRESSION` become `EVENT_IF` with a
  condition; `EVENT_SET_TRUE` and `EVENT_SET_FALSE` become `EVENT_SET_VALUE`. Convert the args, not only the
  command: `EVENT_IF_TRUE` is true only above 0, while a variable alone as an `EVENT_IF` condition is true for
  anything but 0. `EVENT_WEAPON_ATTACK` no longer builds at all, so the script tools refuse it: use
  `EVENT_LAUNCH_PROJECTILE`. `chromatic_event_describe` gives each replacement
  and its conversion, and the build warning repeats it, for events in custom scripts and prefabs too.

## Movement and collisions

- **Moving a walking top-down player can overshoot.** A hit script runs a frame after the touch, while a
  grid-moving player may be between cells. `EVENT_ACTOR_SET_POSITION` moves the player but keeps its movement state:
  on a tile-aligned destination the move resets on the next update, but on an unaligned one the move can carry on
  from the new spot (stopping a cell further on) or be clamped. Respawn by switching to the same scene at the respawn
  tile (`chromatic_script_transition`), which starts the player still.
- **Check the collision box** *(build warning)*. Sprites from older or migrated projects often have a 16 × 8 box at
  their bottom, which on a 16 px top-down grid touches with only the lower half of a cell (GB Studio 4.3.2's new
  sprites and hermretro's top-down imports get the full 16 × 16 cell). The build checks the player's sprite; check
  actors' sprites with `chromatic_sprite_inspect` and set a box with `chromatic_sprite_edit`.
- **Collision groups.** Touching an actor in collision group 1, 2 or 3 runs the scene's `playerHit1Script`,
  `playerHit2Script` or `playerHit3Script` and the actor's own `script`, then the player cannot be hit for 20
  frames. Such an actor cannot be talked to with A; in a top-down scene an actor without a group runs its `script` when
  the player faces it and presses A.
- **Projectile hits.** A projectile takes the first actor with collisions on that it overlaps (the player
  included) and hits it only if that actor's group is in its `collisionMask`, so an overlapping actor outside the
  mask (a pickup, a prop) shields an enemy behind it. A hit runs the actor's `hit1Script`, `hit2Script` or
  `hit3Script` for the projectile's own `collisionGroup` (1, 2, 3), never its `script`; an actor with no group is
  never hit. A projectile whose mask is `player` runs the scene's `playerHit1Script` to `playerHit3Script` for its
  group instead, even during the 20 frames after a touch. A hit is ignored only while the actor's hit script from
  an earlier one is still running, and a script that never waits ends in the same frame (the projectile still
  vanishes unless `destroyOnHit` is false). A shoot-'em-up's recipes: [shooting](shooting.md).
- **Script keys.** GB Studio compiles only these: an actor's `script`, `startScript`, `updateScript`,
  `hit1Script`, `hit2Script`, `hit3Script`; a scene's `script`, `playerHit1Script`, `playerHit2Script`,
  `playerHit3Script`; a trigger's `script` (on enter) and `leaveScript`. The script tools answer `SCRIPT_NOT_FOUND`
  for a `scriptKey` the actor, scene or trigger has no script under.
- **Actors off screen are inactive.** The engine stops each actor that is more than about 48 px (three 16 px cells)
  outside the screen: its `updateScript` ends, and it touches nothing and cannot be hit. It starts again, with its
  `updateScript` from the top, when scrolling brings its tile column or row into the strip a tile or so beyond the
  screen's edge, so in a scrolling scene enemies wake just before they come into view. A hit script already running
  carries on. The player and an actor with `persistent: true` (`chromatic_actor_update` `properties`) stay active
  off screen.

## Dialogue

- **The first A finishes the typing, the second closes the box.** While a text box is still typing, A shows the
  rest of the page at once; the next A closes it (or turns the page). A playtest that presses A once while the text
  types leaves the box open: press A, step a few frames, press A again, and check the frame.
