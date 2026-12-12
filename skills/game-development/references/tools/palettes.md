# Manage palettes and check scene colours

## `chromatic_palette_inspect`

Reads one project palette or lists them, with the reserved UI palette and how many scenes use each.

- **Use it:** before `chromatic_palette_update` or `chromatic_palette_assign`, to find an existing palette's ID and
  colours.
- **Refusals:** `STALE_CURSOR`: the project changed; list again without `cursor`. `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_palette_inspect {"limit": 50}`

## `chromatic_palette_create`

Creates one project-wide Game Boy Color palette.

- **Use it:** then `chromatic_palette_assign` to put it in a scene's background or sprite slot. Left out, `id` is
  made from the name.
- **Refusals:** `DUPLICATE_PALETTE_ID`: a palette has that ID. `INVALID_PALETTE_COLOR`: a colour is not six hex digits.
- **Example:** `chromatic_palette_create {"name": "Meadow sprites", "colors": ["#F8F8E0", "#D07838", "#302010"]}`

## `chromatic_palette_update`

Changes an existing palette's name or colours. Every scene slot that uses it changes with it.

- **Use it:** after `chromatic_palette_inspect`; the result's `affectedSceneCount` says how many scenes changed.
- **Refusals:** `PALETTE_NOT_FOUND`. `INVALID_PALETTE_COLORS`: `updateDefaultColors` without `colors`.
- **Example:** `chromatic_palette_update {"paletteId": "<palette id>", "colors": ["#E8F0D0", "#90B860", "#406838", "#102018"]}`

## `chromatic_palette_assign`

Puts a palette in one of a scene's eight background or eight sprite slots.

- **Use it:** after creating the palette; a sprite's tiles use the slot named by its `paletteIndex`, a background's
  tiles the slots `chromatic_palette_paint` sets.
- **Refusals:** `UI_PALETTE_SLOT_RESERVED`: that background slot is the UI palette's. `SCENE_NOT_FOUND`,
  `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_palette_assign {"sceneId": "<scene id>", "target": "sprite", "slot": 1, "paletteId": "<palette id>"}`

## `chromatic_palette_paint`

Sets which background palette slot tiles of a background use, in its sidecar; the PNG's pixels are unchanged. For a
background with no tilemap recipe.

- **Use it:** after `chromatic_palette_assign` has filled the slots, with that scene's `sceneId` so each slot is
  checked to have a palette there. Edits are in tiles; `width` and `height` default to 1. On a recipe room use
  `chromatic_tilemap_inspect` and `chromatic_tilemap_edit` `replace_cells` with the pixel hashes unchanged: this tool
  does not update the recipe, and the next tilemap change is then refused with `STALE_TILEMAP_OUTPUT`.
- **Refusals:** `UI_PALETTE_SLOT_RESERVED`: the UI slot cannot be painted. `UNASSIGNED_PALETTE_SLOT`: the scene has no
  palette in that slot; assign one first. `PALETTE_EDIT_OUT_OF_BOUNDS`: an edit leaves the background.
  `SCENE_BACKGROUND_MISMATCH`: the scene uses another background. `BACKGROUND_NOT_FOUND`.
- **Example:** `chromatic_palette_paint {"backgroundId": "<background id>", "sceneId": "<scene id>", "edits": [{"x": 0, "y": 12, "width": 20, "height": 6, "slot": 2}]}`
- **More:** [manual pixel work](../../../pixel-art/references/native-pixel-tools.md).

## `chromatic_graphics_analyze_scene`

Analyzes a scene's authored graphics: its background's tiles and palette slots, its sprites, and the engine and
hardware budgets they use. These are estimates from the files, not what the compiled game allocates.

- **Use it:** after setting a scene's background, sprites and palettes, before building; follow its warnings, then
  check the running game in the emulator. `detail` defaults to `summary`; `tiles` lists the tiles, paged by
  `tileOffset` and `tileLimit`.
- **Refusals:** `INVALID_TILE_PAGE`: `tileOffset` or `tileLimit` is out of range. `BACKGROUND_NOT_FOUND`: the scene
  has no readable background. `SCENE_NOT_FOUND`.
- **Example:** `chromatic_graphics_analyze_scene {"sceneId": "<scene id>", "includeStaticOam": true}`
- **More:** [engine budgets](../../../pixel-art/references/hardware-and-imports.md#native-engine-budgets).
