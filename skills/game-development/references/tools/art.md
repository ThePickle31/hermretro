# Art: assets, sprites and palettes

These tools check PNGs against the hardware, register them as native backgrounds and sprites, set sprite metadata,
manage the project's colour palettes and which scene slots and tiles use them, and write static previews of the
authored art. None of them draws pixels: the PNG is drawn first, then brought in. Backgrounds and sprites use
different source colours ([native source images](../../../pixel-art/references/hardware-and-imports.md#native-source-images)).

## `chromatic_graphics_analyze`

Checks a project PNG as GB Studio would compile it: size, distinct and flipped 8 × 8 tiles, colours per tile in
15-bit GBC colour, palette families, the tile budget and each violation with its tile.

- **Inputs:** `assetPath` (any PNG inside the project). `kind`: `background` (default), `sprite` or `tileset`.
  `colorMode`: `mono`, `mixed` (default) or `color`, the project's mode. `allowFlipDeduplication` only when the
  project enables it.
- **Use it:** on a drawn PNG before `chromatic_asset_import` (which returns the same analysis), and on an existing
  asset when a scene's tiles overflow. Fix every violation in the source and analyze again.
- **Refusals:** "must stay within the project root" or "must be PNG files": analyze only a PNG inside the project
  (copy a drawing into it first). `PROJECT_SELECTION_REQUIRED`: create or select the project first.
- **Example:** `chromatic_graphics_analyze {"assetPath": "art/backgrounds/town.png", "kind": "background", "colorMode": "color"}`
- **More:** [diagnosis order](../../../pixel-art/references/hardware-and-imports.md#diagnosis-order),
  [engine budgets](../../../pixel-art/references/hardware-and-imports.md#native-engine-budgets).

## `chromatic_asset_import`

Registers project-local PNGs, songs and sound effects as native assets: copies each to its destination, writes its
`.gbsres` sidecar with an ID that stays the same, and returns its graphics analysis (images) or `playEvent` (audio).
One asset, or up to 32 in `assets`, all checked before any is written.

- **Inputs:** `assetPath`: the destination, under `assets/backgrounds/`, `assets/sprites/`, `assets/music/` or
  `assets/sounds/`. `kind`: `background`, `sprite`, `music` or `sound`. `sourcePath`: the file to copy; left out, the
  file already at `assetPath` is registered. `replace: true` (backgrounds and sprites, with `sourcePath`): overwrites
  the PNG already at `assetPath` with one of the same size and keeps its sidecar (ID, name, palette assignments, a
  sprite's states and frames), so nothing is repointed; leave `name` and `sprite` out. A sprite's redraw stays
  inside the tiles its frames already use.
  `background.autoColor`: automatic palettes from the PNG's colours.
  `sprite.profile`: `static` (16 × 16), `directional` (48 × 16), `directional_animated` (96 × 16), `metasprite` (one
  row of `frameWidth` × `frameHeight` frames) or `template` (with `templateAssetId`); `sprite.paletteIndex`: the
  scene sprite palette slot every tile uses. To keep a sprite's existing GB Studio `.gbsres` (its animations and
  metasprites) instead, use `sprite.profile` `native_metadata` with `sourcePath`, `sprite.metadataPath`, both files'
  `sprite.sourceSha256` and `sprite.metadataSha256`, and `expectedRevision` from `chromatic_project_inspect`; it
  imports one sprite alone (never in `assets`), its `assetPath`, `sourcePath` and `sprite.metadataPath` must be
  normalized paths relative to the project, such as `assets/sprites/cat.png`, `art/sprites/cat.png` and
  `art/sprites/cat.png.gbsres` (an absolute path or one starting `./` is refused with `INVALID_RESOURCE_PATH`), and `dryRun:true`
  checks it without writing.
- **Use it:** after drawing the PNG (and `chromatic_graphics_analyze`). A new asset is used by nothing: set it with
  `chromatic_scene_update` `backgroundId` or `chromatic_actor_update` `spriteSheetId`. Redrawn art of the same size
  goes over the old with `replace: true`; art of another size is a new asset at a new path. Do not replay an import
  whose outcome is unclear; `chromatic_asset_inspect` the destination first.
- **Refusals:** `ASSET_ALREADY_EXISTS`: the sidecar exists, or the destination PNG does while you pass `sourcePath`;
  pass `replace: true` for art of the same size, or choose a new path. With `replace`: `INVALID_ASSET_DIMENSIONS`:
  the new PNG is another size; import it at a new path and set it on the scene or actor. `ASSET_NOT_FOUND`: nothing
  is imported at `assetPath`. `ASSET_BOUND_TO_TILEMAP`: the background belongs to a tilemap room; change it with
  `chromatic_tilemap_edit`. `INVALID_INPUT`: `sourcePath` is missing or is `assetPath` itself, or `name`, `sprite`,
  another `id` or another `background.autoColor` was given (rename and recolour with `chromatic_asset_update`), or
  a sprite's redraw adds or changes pixels outside the tiles its frames use (art already there may stay; for a
  new layout import it at a new path).
  `INVALID_ASSET_PATH`: wrong folder or extension.
  `INVALID_BACKGROUND_DIMENSIONS`, `BACKGROUND_TRANSPARENCY`, `INVALID_BACKGROUND_COLOR`, `INVALID_SPRITE_COLOR`, `SPRITE_PARTIAL_TRANSPARENCY`,
  `INVALID_SPRITE_DIMENSIONS`: the PNG breaks a source rule the message names; fix the drawing. `SPRITE_PROFILE_REQUIRED`:
  give `sprite.profile`. `SPRITE_MODE_UNSUPPORTED`: the project's sprite mode is 8 × 8; generated profiles need
  8 × 16. `SPRITE_TILE_LIMIT`, `METASPRITE_OBJECT_LIMIT`: the sprite needs more tiles or objects than a scene holds.
  `INVALID_AUDIO`, `DUPLICATE_RESOURCE_ID`: see [music and sound](../music-and-sound.md#import-music-and-sound-files).
- **Example:** `chromatic_asset_import {"assets": [{"assetPath": "assets/backgrounds/town.png", "kind": "background", "sourcePath": "art/backgrounds/town.png"}, {"assetPath": "assets/sprites/cat.png", "kind": "sprite", "sourcePath": "art/sprites/cat.png", "sprite": {"profile": "directional_animated", "paletteIndex": 1}}]}`
- **More:** [hardware and import rules](../../../pixel-art/references/hardware-and-imports.md),
  [generated images to native assets](../../../pixel-art/references/authoring-and-interchange.md#generated-images-to-native-assets),
  [sound](sound.md).

## `chromatic_asset_inspect`

Reads one native background, sprite, song or sound with its sidecar metadata (and format details for audio).

- **Inputs:** `assetId` or `assetPath`; both must name the same asset.
- **Use it:** to get an asset's ID after an import, to check an import whose outcome is unclear, and before
  `chromatic_asset_update` or `chromatic_asset_delete`.
- **Refusals:** `ASSET_NOT_FOUND`: no asset has that ID or path. `ASSET_NOT_REGISTERED`: the file has no sidecar;
  register it with `chromatic_asset_import`.
- **Example:** `chromatic_asset_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_asset_update`

Changes a background's or sprite's sidecar (`name`, a background's `autoColor`), or gives a replacement background
the palette assignments of an existing one. The PNG is never changed.

- **Inputs:** `assetId` or `assetPath`. `name`. `autoColor` (backgrounds only; turning it off checks the PNG uses only
  the four manual shades). `copyTileColorsFrom`: the ID of the background whose per-tile palette slots to copy into
  this one, with `expectedRevision` (the project revision) and `dryRun`; it cannot be combined with `name` or
  `autoColor`.
- **Use it:** `copyTileColorsFrom` right after importing redrawn art of the same size at a new path, before setting
  it on the scene (`chromatic_asset_import` with `replace: true` keeps the assignments without it).
- **Refusals:** `TILE_COLORS_ALREADY_SET`: the target already has palette assignments; the copy only fills empty
  ones. `INVALID_TILE_COLOR_GRID`: the two backgrounds differ in size. `UNSUPPORTED_ASSET_KIND`: songs and sounds
  have no updatable sidecar. `STALE_PROJECT_REVISION`: read the revision again.
- **Example:** `chromatic_asset_update {"assetPath": "assets/backgrounds/town-v2.png", "copyTileColorsFrom": "<town background id>", "expectedRevision": "<project revision>", "dryRun": true}`

## `chromatic_asset_delete`

Deletes one background or sprite PNG and its sidecar when nothing uses it.

- **Inputs:** `assetId` or `assetPath`.
- **Use it:** after `chromatic_world_dependencies` shows no scene, actor or player setting uses it, and after moving
  those that did to another asset.
- **Refusals:** `ASSET_IN_USE`: a scene, actor or player setting still names it, or the project's dependency coverage
  is incomplete. `UNSUPPORTED_ASSET_KIND`: songs and sounds are not deleted with this tool.
- **Example:** `chromatic_asset_delete {"assetId": "<background id>"}`

## `chromatic_sprite_inspect`

Reads a sprite's states, their animations and frame counts, its canvas and collision bounds, and its animation speed.

- **Inputs:** `assetId` (or `spriteId`) or `assetPath`. `includeFrames: true` adds each frame's tiles.
- **Use it:** before `chromatic_sprite_edit`, and to find the state, animation and frame indices the previews take.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite. `ASSET_NOT_FOUND`.
- **Example:** `chromatic_sprite_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_sprite_edit`

Changes a sprite's metadata: name, animation speed, collision bounds, and a state's animation type and left flip.
Pixels and frame layouts stay as they are.

- **Inputs:** `assetId` or `assetPath`. `animSpeed` 0 to 255. `boundsX`, `boundsY`, `boundsWidth`, `boundsHeight`:
  the collision box in pixels. `stateIndex` (default 0) with `animationType` (`fixed`, `multi` or
  `multi_movement`) and `flipLeft`.
- **Use it:** after `chromatic_sprite_inspect`; check with it again, then in the emulator.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite, or `stateIndex` names no state.
- **Example:** `chromatic_sprite_edit {"assetPath": "assets/sprites/cat.png", "boundsX": 2, "boundsY": 0, "boundsWidth": 12, "boundsHeight": 8}`

## `chromatic_sprite_preview`

Writes one authored sprite frame as an enlarged, labelled PNG, optionally in a palette's colours. It is the source
art, not an emulator frame.

- **Inputs:** `assetId` or `assetPath`. `stateIndex`, `animationIndex`, `frameIndex` (default 0 each). `paletteId`:
  draw it in that palette's sprite colours (entries 0, 1 and 3). `colorCorrection: "chromatic"`: as the player shows
  it. `scale` 1 to 8. `outputPath`: a new project PNG; left out, a unique file under `artifacts/sprite-previews/`.
- **Use it:** after an import or a palette change, to look at the result before building.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_SPRITE_RESOURCE`: not a sprite,
  or an index names no frame. `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_sprite_preview {"assetPath": "assets/sprites/cat.png", "stateIndex": 0, "animationIndex": 1, "frameIndex": 0, "paletteId": "<palette id>", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).

## `chromatic_sprite_contact_sheet`

Writes every frame of one sprite state (up to 32) as a labelled sheet, enlarged, optionally in a palette's colours.

- **Inputs:** `assetId` or `assetPath`, `outputPath` (required, a new project PNG), `stateIndex`, `columns` (default
  4), `scale`, `paletteId`, `colorCorrection`.
- **Use it:** to review an animation's frames side by side; the emulator shows how it moves.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `SPRITE_PREVIEW_EMPTY`: the state has no
  visible frames. `SPRITE_PREVIEW_LIMIT`: more than 32 frames.
- **Example:** `chromatic_sprite_contact_sheet {"assetPath": "assets/sprites/cat.png", "outputPath": "artifacts/previews/cat-walk.png", "stateIndex": 0, "paletteId": "<palette id>"}`

## `chromatic_palette_inspect`

Reads one project palette or lists them, with the reserved UI palette and how many scenes use each.

- **Inputs:** `paletteId` for one; or `limit` and `cursor` to page the list.
- **Use it:** before `chromatic_palette_update` or `chromatic_palette_assign`, to find an existing palette's ID and
  colours.
- **Refusals:** `STALE_CURSOR`: the project changed; list again without `cursor`. `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_palette_inspect {"limit": 50}`

## `chromatic_palette_create`

Creates one project-wide Game Boy Color palette.

- **Inputs:** `name`. `colors`: four hex colours, lightest to darkest; or three for a sprite palette (stored as
  entries 0, 1 and 3, since sprites never show entry 2). `id`: optional; by default made from the name.
- **Use it:** then `chromatic_palette_assign` to put it in a scene's background or sprite slot.
- **Refusals:** `DUPLICATE_PALETTE_ID`: a palette has that ID. `INVALID_PALETTE_COLOR`: a colour is not six hex digits.
- **Example:** `chromatic_palette_create {"name": "Meadow sprites", "colors": ["#F8F8E0", "#D07838", "#302010"]}`

## `chromatic_palette_update`

Changes an existing palette's name or colours. Every scene slot that uses it changes with it.

- **Inputs:** `paletteId`. `name`. `colors`: four, or three to keep entry 2. `updateDefaultColors: true` also makes the
  new colours the palette's defaults (requires `colors`).
- **Use it:** after `chromatic_palette_inspect`; the result's `affectedSceneCount` says how many scenes changed.
- **Refusals:** `PALETTE_NOT_FOUND`. `INVALID_PALETTE_COLORS`: `updateDefaultColors` without `colors`.
- **Example:** `chromatic_palette_update {"paletteId": "<palette id>", "colors": ["#E8F0D0", "#90B860", "#406838", "#102018"]}`

## `chromatic_palette_assign`

Puts a palette in one of a scene's eight background or eight sprite slots.

- **Inputs:** `sceneId`, `target` (`background` or `sprite`), `slot` 0 to 7, `paletteId`. `allowUiSlot: true` only to
  replace the background slot reserved for the UI and font palette.
- **Use it:** after creating the palette; a sprite's tiles use the slot named by its `paletteIndex`, a background's
  tiles the slots `chromatic_palette_paint` sets. A sprite slot returns the three colours sprites show and warns when
  entry 2 holds a colour they never draw.
- **Refusals:** `UI_PALETTE_SLOT_RESERVED`: that background slot is the UI palette's. `SCENE_NOT_FOUND`,
  `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_palette_assign {"sceneId": "<scene id>", "target": "sprite", "slot": 1, "paletteId": "<palette id>"}`

## `chromatic_palette_paint`

Sets which background palette slot tiles of a background use, in its sidecar; the PNG's pixels are unchanged. For a
background with no tilemap recipe.

- **Inputs:** `backgroundId`. `sceneId`: optional; given, each slot must have a palette in that scene. `edits` (1 to
  1,024): `x`, `y`, `width`, `height` (default 1) in tiles, and `slot` 0 to 7.
- **Use it:** after `chromatic_palette_assign` has filled the slots. On a recipe room use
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

- **Inputs:** `sceneId`. `detail`: `summary` (default) or `tiles`, with `tileOffset` and `tileLimit` paging the tile
  list. `includeStaticOam: true` adds per-scanline object estimates for the scene's actors (the player not included).
- **Use it:** after setting a scene's background, sprites and palettes, before building; follow its warnings, then
  check the running game in the emulator.
- **Refusals:** `INVALID_TILE_PAGE`: `tileOffset` or `tileLimit` is out of range. `BACKGROUND_NOT_FOUND`: the scene
  has no readable background. `SCENE_NOT_FOUND`.
- **Example:** `chromatic_graphics_analyze_scene {"sceneId": "<scene id>", "includeStaticOam": true}`
- **More:** [engine budgets](../../../pixel-art/references/hardware-and-imports.md#native-engine-budgets).

## `chromatic_graphics_preview_scene`

Writes a scene's background in its assigned palette colours as a PNG, or a labelled sheet of up to 16 scenes.
A background with automatic colours is drawn in its own colours as the hardware holds them (`confidence:
"automatic-color-projection"`), or marked `limited` with the reason when its tiles do not fit the palettes, since
GB Studio then substitutes the closest colours. Actors, UI, camera and gameplay are not shown.

- **Inputs:** `sceneId`, or `sceneIds` (1 to 16 distinct) with `columns` 1 to 8. `outputPath`: a new project PNG.
  `displayMode`: `color` or `mono`. `colorCorrection: "chromatic"`: as the player shows it. `magnification` 1 to 4
  (default 2).
- **Use it:** after `chromatic_palette_assign` and `chromatic_palette_paint`, to check the colours before building.
- **Refusals:** `PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_PREVIEW_PATH`: not a `.png`, or the
  background's own source PNG. `INVALID_PREVIEW_OPTIONS`: `magnification` too large for the scene, or `sceneIds` not
  1 to 16 distinct scenes.
- **Example:** `chromatic_graphics_preview_scene {"sceneIds": ["<scene id>", "<scene id>"], "columns": 2, "outputPath": "artifacts/previews/overworld.png", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).
