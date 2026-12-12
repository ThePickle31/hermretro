# Solvability checklist

Check each item on paper while planning, then on the built ROM:

- **Every goal is reachable.** Each required item, switch and exit can be
  reached from the start; a gate never needs more items than the game holds.
- **A counted gate has a row of its own.** It says how a player who arrives
  with too few gets the rest (a way back to them, or a restart that puts them
  back), so no count can lock the game for good, and how a test arrives with
  too few without dying on the way. Never change the count to suit a test.
- **One row per placed hazard.** The Solvability table has a row for each
  hazard and gate where it is placed (scene and cell), not one per kind: three
  sparks are three rows. Hazards close together are checked together: the
  space between them must hold the player, with a way out on the far side.
  After every hazard the player jumps, there is a clear spot to land on,
  and a jump lands somewhere in a range, not on one cell: for each jumped
  hazard write the take-off cell, the nearest cell a jump that clears the
  hazard can come down on (A let go early shortens a jump) and the farthest
  one the run-up there allows, and keep the next hazard out of every cell
  between them. Two hazards too close for that are placed to be cleared by
  one jump. Write the same range for every jump the route makes, not only
  those over a hazard: a hop onto or over a crate and a jump off a block's
  top land somewhere too.
- **Hazard lanes leave a way through.** For each moving hazard, write its lane
  (cells it covers), its period and the player's time to cross the lane at
  their move speed. The safe window must be longer than the crossing, with
  margin for a human; a required item inside a lane needs a window to reach
  it and to leave. An exit is never inside a lane: the lane ends at least two
  tiles short of the exit's trigger, since a hit at the exit can be ended by
  the exit's own scene switch.
- **Jumps fit the player's jump.** In a platformer, check every gap, ledge
  and hazard the player must jump against the jump's height and length.
  For C, calculate the arc from the actual movement code and measure it in the emulator.
  GB Studio's defaults (a held jump rises 66 px and carries about 80 px at
  walking speed) are in the game-development skill's
  [platformer scenes](../../game-development/references/platformer.md); if the
  project changes the jump's engine fields, measure it once on a build and
  write the numbers in the brief. Leave a human margin: a required jump
  should not need the longest jump at full speed. A landing higher than the
  take-off shortens the jump, since the player lands on it on the way down: a
  ledge near the top of the jump is reached only from close in. A landing
  lower than the take-off lengthens it: mark where a jump and a walk off each
  platform come down, and keep hazards out of that spot. Judge a jump by the
  run-up the level gives it: full walking speed takes about 4 tiles, and a
  held jump from a standstill carries about 46 px, not 80.
- **Respawn is safe.** Start and respawn points sit outside every lane and
  hazard, and a respawn mid-move lands on a whole cell. The first hazard
  after a start or respawn point leaves the run-up its jump needs.
- **No dead ends.** No item is used up where another goal still needs it, no
  door locks behind the player without a way back, and a timer is longer than
  the shortest route with room to spare.
- **Failure returns to a winnable state.** Losing restores the counts, items and
  positions the run needs to continue or restart.
- **The tuning is written down.** Speeds, timings and counts that set the
  difficulty are in the brief, and the build report's difficulty says how they
  played.

## Hardware budget pointers

Write budgets as assumptions with a source. Useful references:
[hardware and imports](../../pixel-art/references/hardware-and-imports.md)
(palettes, sprites, tiles), [cartridge and hardware limits](../../rom-debugging/references/hardware-and-cartridge.md),
and the [operating contract](../../game-development/references/operating-contract.md) for the kinds of
evidence each tool establishes. Do not copy a presumed cartridge capacity or
mapper from a brand name; leave unknowns unknown.
