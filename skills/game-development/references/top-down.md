# Top-down scenes

How GB Studio 4.3.2's `TOPDOWN` scenes move the player on their grid, so a plan and a level fit them without a test
build. Its settings are engine fields: read them with `chromatic_engine_field_inspect` (it lists only the project's
overrides; anything not listed has GB Studio's default, given here) and change them with
`chromatic_engine_field_update`.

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
