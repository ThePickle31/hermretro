# Check PNGs, import assets and preview scenes

Draw the PNG first. Use the [source colours](../../../pixel-art/references/hardware-and-imports.md#native-source-images)
for a background or sprite. See [reduction and conversion](conversion.md) for finished pictures and
[C art](../../../c-game-development/references/art.md) for runtime tiles and drawing.
GB Studio also has cards for [asset metadata](assets.md), [sprites](sprites.md) and [palettes](palettes.md).

## `chromatic_graphics_analyze`

Checks a project PNG as GB Studio would compile it: size, distinct and flipped 8 × 8 tiles, colours per tile in
15-bit GBC colour, palette families, the tile budget and each violation with its tile.

- **Use it:** on a drawn PNG before `chromatic_asset_import` (which returns the same analysis), and on an existing
  asset when a scene's tiles overflow. Fix every violation in the source and analyze again. `kind` defaults to
  `background` and `colorMode` to `mixed`: pass the project's mode. `allowFlipDeduplication` only when the project
  enables it.
- **In a game written in C:** the limits are the hardware's: 256 tiles (what one tile map names; a sprite sheet
  counted in 8 × 8 tiles), flips allowed, raw 15-bit colours. Leave out `colorMode`.
- **Refusals:** "must stay within the project root" or "must be PNG files": analyze only a PNG inside the project
  (copy a drawing into it first). `PROJECT_SELECTION_REQUIRED`: create or select the project first.
  `INVALID_INPUT`: `colorMode` on a game written in C.
- **Example:** `chromatic_graphics_analyze {"assetPath": "art/backgrounds/town.png", "kind": "background", "colorMode": "color"}`
- **More:** [diagnosis order](../../../pixel-art/references/hardware-and-imports.md#diagnosis-order),
  [engine budgets](../../../pixel-art/references/hardware-and-imports.md#native-engine-budgets).

## `chromatic_asset_import`

Registers project-local PNGs, songs and sound effects as native assets: copies each to its destination, writes its
`.gbsres` sidecar with an ID that stays the same, and returns its graphics analysis (images) or `playEvent` (audio).
One asset, or up to 32 in `assets`, all checked before any is written.

- **Use it:** after drawing the PNG (and `chromatic_graphics_analyze`). A new asset is used by nothing: set it with
  `chromatic_scene_update` `backgroundId` or `chromatic_actor_update` `spriteSheetId`. Do not replay an import
  whose outcome is unclear; `chromatic_asset_inspect` the destination first. Without `sourcePath`, the file already
  at `assetPath` is registered. `background.autoColor` makes automatic palettes from the PNG's colours.
  `sprite.profile` `template` takes `templateAssetId`; `native_metadata` keeps a sprite's existing GB Studio
  `.gbsres` (its animations and metasprites), with `assetPath`, `sourcePath` and `sprite.metadataPath` as normalized
  paths relative to the project, such as `assets/sprites/cat.png`, `art/sprites/cat.png` and
  `art/sprites/cat.png.gbsres` (an absolute path or one starting `./` is refused with `INVALID_RESOURCE_PATH`).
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

## `chromatic_graphics_preview_scene`

Writes a scene's background in its assigned palette colours as a PNG, or a labelled sheet of up to 16 scenes.
A background with automatic colours is drawn in its own colours as the hardware holds them (`confidence:
"automatic-color-projection"`), or marked `limited` with the reason when its tiles do not fit the palettes, since
GB Studio then substitutes the closest colours. Actors, UI, camera and gameplay are not shown.

- **Use it:** after `chromatic_palette_assign` and `chromatic_palette_paint`, to check the colours before building.
- **Refusals:** `PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_PREVIEW_PATH`: not a `.png`, or the
  background's own source PNG. `INVALID_PREVIEW_OPTIONS`: `magnification` too large for the scene, or `sceneIds` not
  1 to 16 distinct scenes.
- For a sheet pass ordered `sceneIds` and `columns` (1–8) instead of `sceneId`. Both forms default to 2×
  magnification. Set `magnification` from 1 to 4.
- **Example:** `chromatic_graphics_preview_scene {"sceneIds": ["<scene id>", "<scene id>"], "columns": 2, "outputPath": "artifacts/previews/overworld.png", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).
