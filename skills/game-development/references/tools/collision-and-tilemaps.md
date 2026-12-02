# Collision and tilemaps

These tools read and write a scene's collision grid, and build backgrounds from named 8 × 8 tiles: an atlas of
tiles, one room recipe per background, and the native PNG, sidecar and collision written from it. Every coordinate
and size is in 8-pixel tiles. The collision tools are for a scene with a drawn background; once a room has a
recipe, its collision and art change only through `chromatic_tilemap_edit`.

## `chromatic_collision_inspect`

Decodes a rectangle of a scene's collision grid into one byte per tile (`0` open, `15` blocked on all four sides).

- **Inputs:** `sceneId`. `x`, `y`, `width`, `height`: the region; left out, the whole scene from `x, y`.
  `maxCells`: at most 4,096 cells per call.
- **Use it:** before `chromatic_collision_edit`, for the `revision` it takes, and after it to check the result. The
  result lists `cells` row by row and a `solidCount` (cells that are not `0`).
- **Refusals:** `COLLISION_REGION_TOO_LARGE`: ask for a smaller region. `COLLISION_OUT_OF_BOUNDS`: the region leaves
  the scene. `INVALID_COLLISIONS`: the scene's stored grid cannot be decoded (see `resetInvalid` below).
  `SCENE_NOT_FOUND`: check the ID with `chromatic_project_inventory`.
- **Example:** `chromatic_collision_inspect {"sceneId": "<scene id>", "x": 0, "y": 0, "width": 20, "height": 18}`
- **More:** [which route for a grid-based room](../tilemaps.md#grid-based-games-which-route).

## `chromatic_collision_edit`

Sets collision bytes on single tiles or rectangles of a scene that has no tilemap recipe. Cells the edits leave out
keep their bytes.

- **Inputs:** `sceneId`. `edits` (1 to 1,024, applied in order): `shape` `tile` or `rectangle`, `x`, `y`, `width`
  and `height` for a rectangle, `value` 0 to 255, and `operation`: `replace` (default), `or` (adds the bits) or
  `andNot` (clears the bits). `expectedRevision`: the scene's `revision` from `chromatic_collision_inspect`.
  `resetInvalid: true` replaces an undecodable grid with zeros before editing.
- **Use it:** after the scene's background and size are set. Check with `chromatic_collision_inspect` and, for how
  the scene plays, a build and an emulator frame. On a recipe room use `set_collision_cells` in
  `chromatic_tilemap_edit` instead: this tool writes only the scene, and the next tilemap change is then refused
  with `STALE_TILEMAP_OUTPUT`.
- **Refusals:** `STALE_RESOURCE`: the scene changed since the inspect; inspect again and resend.
  `COLLISION_OUT_OF_BOUNDS`: an edit leaves the scene. `INVALID_COLLISIONS`: the stored grid is malformed; resend
  with `resetInvalid: true` only if losing the old grid is intended.
- **Example:** `chromatic_collision_edit {"sceneId": "<scene id>", "edits": [{"shape": "rectangle", "x": 0, "y": 17, "width": 20, "height": 1, "value": 15}, {"shape": "tile", "x": 9, "y": 17, "value": 0}], "expectedRevision": "<revision from chromatic_collision_inspect>"}`
- **More:** [native tilemaps](../tilemaps.md).

## `chromatic_tilemap_atlas_create`

Registers a project PNG of 8 × 8 tiles as a new atlas: names each tile and defines primitives (motifs of one or more
cells, with optional palette slots and collision). It changes no scene or background.

- **Inputs:** `atlasPath` (a new `project/tilemaps/**/*.atlas.json`) and `sourcePath` (the PNG under
  `project/tilemaps/`, drawn beforehand in the four background shades, every pixel opaque). `name`. `tiles`: `id`
  and the tile's `x`, `y` in the PNG. `primitives`: `id`, `role` (`decoration` never changes collision; `surface`
  sets it with `collision: {mask, value}` on at least one cell), `width`, `height`, `anchor` and `cells` row by row
  (`null` leaves a room cell untouched). `expectedRevision`: the project revision. `dryRun: true` checks without
  writing.
- **Use it:** first, before `chromatic_tilemap_create`. To add tiles later, register a new atlas version that keeps
  every existing tile's pixels and every primitive's behavioral fields. Its optional display `name` may be omitted
  or replaced with another valid name.
- **Refusals:** `TILEMAP_ALREADY_EXISTS`: an atlas never overwrites; choose a new `atlasPath`.
  `INVALID_TILEMAP_ATLAS`: the PNG is not whole 8 × 8 tiles or uses other colours than the four opaque shades.
  `INVALID_TILEMAP_PATH`: the path is not a normalized one under `project/tilemaps/`. `STALE_PROJECT_REVISION`: read
  the revision again (`chromatic_project_inspect`).
- **Example:** `chromatic_tilemap_atlas_create {"atlasPath": "project/tilemaps/materials-v1.atlas.json", "sourcePath": "project/tilemaps/materials-v1.png", "name": "Materials v1", "tiles": [{"id": "floor", "x": 0, "y": 0}, {"id": "wall", "x": 1, "y": 0}], "primitives": [{"id": "floor", "role": "decoration", "width": 1, "height": 1, "anchor": {"x": 0, "y": 0}, "cells": [{"tileId": "floor"}]}, {"id": "wall", "role": "surface", "width": 1, "height": 1, "anchor": {"x": 0, "y": 0}, "cells": [{"tileId": "wall", "collision": {"mask": 15, "value": 15}}]}], "expectedRevision": "<project revision>"}`
- **More:** [make an atlas](../tilemaps.md#make-an-atlas), [background source shades](../../../pixel-art/references/hardware-and-imports.md#native-source-images).

## `chromatic_tilemap_create`

Creates a room recipe and a new native background from an atlas, and binds it to one scene. The scene's old
background stays in the project; no other scene changes.

- **Inputs:** `recipePath` (a new `*.room.json` under `project/tilemaps/`), `atlasPath`, `sceneId`, `backgroundPath`
  (a new PNG under `assets/backgrounds/`), `name`. `base`: `{"type": "fill", "tileId", "paletteSlot"}` starts from
  one tile and keeps the scene's collision; `{"type": "existing"}` captures the scene's current background exactly.
  Capture only: `protectedRegions` (cells later edits may not touch). `reservedPaletteSlots`, `maxUniqueTiles`,
  `expectedRevision`, `dryRun`.
- **Use it:** after `chromatic_tilemap_atlas_create`, on a scene whose size already matches its background. Then
  `chromatic_tilemap_edit` to lay out the room.
- **Refusals:** `TILEMAP_CAPTURE_TILE_MISSING`: a captured tile matches no atlas tile; add it to a new atlas version
  and retry. `TILEMAP_DIMENSION_MISMATCH`: scene, PNG and sidecar differ in size. `TILEMAP_TILE_BUDGET`: more unique
  tiles than `maxUniqueTiles` or the scene allows. `UNASSIGNED_PALETTE_SLOT` or `UI_PALETTE_SLOT_RESERVED`: the fill
  slot has no palette in the scene, or is the UI slot. `UNSUPPORTED_TILEMAP_SCENE` or
  `UNSUPPORTED_TILEMAP_BACKGROUND`: a scene with a `tilesetId`, or a background with a `.mono.png` companion.
  `TILEMAP_ALREADY_EXISTS`, `STALE_PROJECT_REVISION`.
- **Example:** `chromatic_tilemap_create {"recipePath": "project/tilemaps/room-v1.room.json", "atlasPath": "project/tilemaps/materials-v1.atlas.json", "sceneId": "<scene id>", "backgroundPath": "assets/backgrounds/room-v1.png", "name": "Room v1", "base": {"type": "fill", "tileId": "floor", "paletteSlot": 0}, "maxUniqueTiles": 128, "expectedRevision": "<project revision>"}`
- **More:** [create a room](../tilemaps.md#create-a-room).

## `chromatic_tilemap_inspect`

Reads a room region or an atlas with the current project revision and each tile's `pixelsSha256`, the hashes the
exact edits name. It verifies the recipe against its native files on the way.

- **Inputs:** `recipePath` for a room: `x`, `y`, `width`, `height` pick the region (default up to 20 × 18, at most
  1,024 cells); each cell has its `tileId`, `paletteByte` and `collisionByte`. `atlasPath` alone for an atlas, with
  `offset` and `limit` (default 32) paging its tiles and primitives. Both for the atlas a room is bound to.
- **Use it:** before every `chromatic_tilemap_edit`, for the revision, the cells' current bytes and hashes and the
  target atlas's `atlasSha256`; again after it.
- **Refusals:** `TILEMAP_INSPECTION_LIMIT`: the region leaves the room or exceeds 1,024 cells. `STALE_TILEMAP_ATLAS`:
  the atlas given with a recipe is not its bound atlas. `STALE_TILEMAP_OUTPUT` or `TILEMAP_RECIPE_DIVERGED`: the
  native background, sidecar or collision was changed outside the recipe; capture a new room version
  (`chromatic_tilemap_create` with `base: existing`).
- **Example:** `chromatic_tilemap_inspect {"recipePath": "project/tilemaps/room-v1.room.json", "x": 8, "y": 6, "width": 4, "height": 4}`
- **More:** [native tilemaps](../tilemaps.md).

## `chromatic_tilemap_edit`

Changes a room recipe and rewrites its background PNG, sidecar and scene collision to match. Four kinds of change,
the last three each alone in its call:

- **Inputs:** `recipePath`, `expectedRevision`, `dryRun`, and `operations` (up to 100, in order):
  `place` or `fill` (`x`, `y`, `width`, `height`) with a 1 × 1 primitive, `stamp` with any primitive at its anchor;
  `replace_cells` (new tiles or palette bytes on selected cells, collision kept), with `atlasPath`, `atlasSha256`
  and each cell's `before` and `after`; `set_collision_cells` (collision bytes only, written to the recipe and the
  scene together); `adopt_binding` (registers a recipe made elsewhere, from six file hashes).
- **Use it:** after `chromatic_tilemap_inspect`. Run with `dryRun: true` first, then again without it on the same
  revision. To change both art and collision, run `replace_cells`, inspect again, then `set_collision_cells`.
- **Refusals:** `STALE_PROJECT_REVISION`: inspect and resend. `TILEMAP_PREIMAGE_MISMATCH`: a cell's `before` is not
  its current state; copy it from a fresh inspect. `TILEMAP_PROTECTED_REGION`: a placement touches a protected cell.
  `TILEMAP_OUT_OF_BOUNDS`: a primitive does not fit the room (nothing is clipped). `INVALID_TILEMAP_OPERATION`: an
  exclusive operation shares its call, or `place`/`fill` was given a larger primitive. `TILEMAP_RESERVED_PALETTE`,
  `UI_PALETTE_SLOT_RESERVED`, `UNASSIGNED_PALETTE_SLOT`: the cell's palette slot is not one the room may use.
  `TILEMAP_ATLAS_REBIND`: a replacement atlas changes an existing tile or a primitive's behavioral fields (its
  optional display `name` may differ). `TILEMAP_SHARED_BACKGROUND`:
  another scene uses this background; create a new room version. `TRANSACTION_RECOVERY_CONFLICT`: a concurrent edit
  was kept; inspect the paths it names before retrying.
- **Example:** `chromatic_tilemap_edit {"recipePath": "project/tilemaps/room-v1.room.json", "operations": [{"type": "fill", "primitiveId": "wall", "x": 0, "y": 0, "width": 20, "height": 1}, {"type": "stamp", "primitiveId": "wall-block", "x": 8, "y": 6}], "dryRun": true, "expectedRevision": "<revision from chromatic_tilemap_inspect>"}`
- **More:** [edit a room](../tilemaps.md#edit-a-room), [replace selected cells](../tilemaps.md#replace-selected-cells),
  [set selected collision bytes](../tilemaps.md#set-selected-collision-bytes),
  [adopt an existing recipe](../tilemaps.md#adopt-an-existing-recipe),
  [bound backgrounds](../../../pixel-art/references/native-pixel-tools.md#existing-bound-background).

## `chromatic_tilemap_compile`

Checks that an unchanged recipe still regenerates its native files byte for byte, keeping their IDs; identical files
are not rewritten.

- **Inputs:** `recipePath`, `expectedRevision`, `dryRun`.
- **Use it:** to confirm a room and its native files agree, for example after the project changed outside these
  tools. It never overwrites an external edit.
- **Refusals:** `STALE_TILEMAP_OUTPUT` or `TILEMAP_RECIPE_DIVERGED`: the background, sidecar or collision changed
  outside the recipe; keep that edit and capture a new room version. `STALE_TILEMAP_ATLAS`: the atlas manifest
  changed. `TILEMAP_SHARED_BACKGROUND`: another scene now uses the background. `TILEMAP_DEPENDENCY_UNCERTAIN`: the
  project's dependency coverage is incomplete; `chromatic_world_dependencies` with its `coverageCursor` says why.
  `STALE_PROJECT_REVISION`.
- **Example:** `chromatic_tilemap_compile {"recipePath": "project/tilemaps/room-v1.room.json", "expectedRevision": "<project revision>", "dryRun": true}`
- **More:** [limits and failures](../tilemaps.md#limits-and-failures).
