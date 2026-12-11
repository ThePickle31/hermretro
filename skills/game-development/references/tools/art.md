# Art: assets, sprites and palettes

These tools check PNGs against the hardware, register them as native backgrounds and sprites, set sprite metadata,
manage the project's colour palettes and which scene slots and tiles use them, and write static previews of the
authored art. Only `chromatic_graphics_reduce` draws pixels, and only to fit a finished picture to the hardware:
the PNG is drawn first, then brought in (into a game written in C, made C with `chromatic_graphics_to_c`). Backgrounds and sprites use
different source colours ([native source images](../../../pixel-art/references/hardware-and-imports.md#native-source-images)).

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

## `chromatic_graphics_reduce`

Redraws a finished picture as a PNG the Game Boy Color can show as a background: cropped about its centre to the
shape asked for and scaled to it, every 8 × 8 tile in at most four colours, in palettes as GB Studio groups them,
within the tile budget. Returns the result's graphics analysis. The same picture always gives the same result.

- **Use it:** on a painted or generated picture for a title screen, an ending or a story still, then
  `chromatic_asset_import` the output with `background.autoColor: true` and set it on the scene. `sourcePath` is a
  PNG, JPEG or WebP file in the game or anywhere on this machine, at most 4096 pixels a side; one outside the
  game, not a PNG, or not named `.png`, is kept in the game as `<outputPath without .png>.source.png`. Default 160 × 144 and 7
  palettes, which leaves the scene's eighth to text; `width` and `height` in multiples of 8 for a wider scene.
  `mergedTiles` above 0 means detail was lost to the tile budget: ask for a smaller size or a plainer picture.
  Flat areas of colour come out cleaner than smooth gradients. Look at the output before importing it, and reduce
  again after changing the picture rather than editing the output. A PNG from outside the game above 20 MB is too
  large to publish as the kept copy: give that call an `outputPath` under `scratch/`.
- **In a game written in C:** raw 15-bit colours (no colour correction), 8 palettes by default, at most 256 tiles,
  and the output outside `src/` and `build/` (such as `assets/title.png`); then `chromatic_graphics_to_c` makes its C.
- **Refusals:** `ASSET_ALREADY_EXISTS`: nothing is written over, the output or the `.source.png` beside it; choose
  another `outputPath`. `INVALID_REDUCE_PATH`: `outputPath` is a `.png` in the game outside `assets/`, `project/`
  and `build/`. `INVALID_REDUCE_SIZE`: multiples of 8, at most 512 × 256 pixels in all, and `maxTiles` within the
  project's budget. `REDUCE_NEEDS_COLOR`: a monochrome project has no automatic palettes. `PICTURE_IS_A_LINK`:
  download it first, as `hermretro:pixel-art`'s painted-art page says. `PICTURE_FORMAT`, `PICTURE_TOO_LARGE`,
  `PICTURE_NOT_FOUND`: pass a PNG, JPEG or WebP file of at most 24 MB, 4096 pixels a side and 4194304 pixels.
- **Example:** `chromatic_graphics_reduce {"sourcePath": "scratch/title-painting.png", "outputPath": "art/backgrounds/title.png"}`
- **More:** [native source images](../../../pixel-art/references/hardware-and-imports.md#native-source-images).

## `chromatic_graphics_to_c`

Makes a PNG in a game written in C into C source with GBDK's `png2asset`: `<name>.c` and `<name>.h` under `src/`,
named after the file. A background becomes tiles, a tile map, its colour attributes and palettes; a sprite sheet
becomes tiles, metasprites (one a frame) and palettes. Returns the files, `tiles`, `palettes`, the map's size or the
frames and `objects` (the most OAM slots a frame takes), the `symbols`, the `include` line and `use`, the GBDK calls
that load it (for a banked background, a function `show_<name>` to define once in a file without `#pragma bank` and
call from anywhere). A sprite sheet's `use` is two functions to define once: `load_<name>(first_tile, first_palette)`
puts its `tiles` tiles and `palettes` palettes there and sets the sprite size (call it once, not every frame), and
`show_<name>(frame, first, x, y)` draws the frame from OAM slot `first` with them and hides the rest of the sheet's
slots, `first` to `first + objects - 1`, so a frame of fewer objects leaves nothing of the last one; it draws nothing
when `first + objects` passes 40. For several sheets on screen, give each its own tiles, palettes and slots: the next
sheet's first tile is this one's plus its `tiles` (an even one for 8×16 sprites), its first palette this one's plus its `palettes` (eight in all), its
first slot this one's plus its `objects` (40 in all). The sprite size is one setting for the whole screen: convert
every sheet on screen with the same `spriteMode`.

- **Use it:** after drawing a picture (or fitting one with `chromatic_graphics_reduce`) and before writing the code
  that shows it; then `chromatic_rom_build`. Convert again after changing the picture: it replaces its own earlier
  output of that name. `frameWidth`, `frameHeight` and `spriteMode` are for a sprite sheet (frames in reading order;
  default one frame of the whole sheet, `8x8` sprites). `banked: true` puts the data in a switchable bank for a game
  with many pictures; its `show_<name>` (and a sheet's `load_<name>`) sits in the fixed bank (`NONBANKED`), switches
  to the picture's bank and back to the caller's, so banked code can call it through a declaration (`void show_<name>(void);`, a sheet's
  `void load_<name>(uint16_t first_tile, uint16_t first_palette);` and
  `void show_<name>(uint16_t frame, uint8_t first, uint8_t x, uint8_t y);`), the same as the definition in the `use` it pasted: after converting again, update every such declaration to match. Define it in a file
  without `#pragma bank`: in a banked file GBDK may move that file's `const` data into the fixed bank. A background wider or taller than the hardware's 32 by 32 map
  (`mapWidth`, `mapHeight`) has its first 32 by 32 drawn; draw the rest in strips with `set_bkg_submap` as the camera
  moves. A picture's tables (a background's take 2 bytes a map tile and 16 a distinct tile) all go in one bank when
  banked, in the fixed bank beside the game's other unbanked files when not; past 16 KiB its build fails with
  `BANKED_FILE_TOO_LARGE` or `ROM_BANK_OVERFLOW`: convert it in pieces.
- **Refusals:** `PICTURE_DOES_NOT_FIT`: tiles in more than four colours (a sprite's three and transparency), more than
  eight palettes, transparency in a background, more than 256 tiles, or a background over 255 tiles (2040 pixels) a
  side, as far as `set_bkg_submap` reaches (split it), or a sprite frame of more than 40 objects, one for each 8×8
  or 8×16 piece with anything drawn (draw smaller frames); it names the tiles or the count and what to do.
  `PICTURE_EMPTY`: a sheet with nothing drawn.
  An 8×16 sprite's two tiles share one palette, so together they hold three colours and transparency. A sprite's
  transparent pixels are fully transparent ones or GB Studio's transparent green, `#65ff00`.
  `OUTPUT_EXISTS`: the `.c` or `.h` is a file this tool did not make; choose another `outputPath`.
  `OUTPUT_NAME_TAKEN`: another picture made C under `src/` has that name, even renamed since, and both would define
  its symbols; name this one differently. `EARLIER_SOURCE_KEPT`: the new pair could not be moved in nor the earlier
  `.c` put back; it names where the earlier one is kept, to move back. `INVALID_OUTPUT`: `outputPath` is a `.c` under `src/`, outside a folder the build skips (a
  leading `.` or `__pycache__`), named in letters, digits and `_`. `NOT_C_GAME`: a GB Studio project brings
  pictures in with `chromatic_asset_import`. `CONVERTER_FAILED`: nothing was written; `chromatic_graphics_analyze`
  the picture. `CONVERSION_CANCELLED`, `CONVERSION_TIMEOUT`: png2asset was stopped and nothing was written; run it
  again.
- **Example:** `chromatic_graphics_to_c {"sourcePath": "assets/hero.png", "outputPath": "src/art/hero.c", "kind": "sprite", "frameWidth": 16, "frameHeight": 16}`
- **More:** [art in a game written in C](../../../c-game-development/references/art.md).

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

## `chromatic_asset_inspect`

Reads one native background, sprite, song or sound with its sidecar metadata (and format details for audio).

- **Use it:** to get an asset's ID after an import, to check an import whose outcome is unclear, and before
  `chromatic_asset_update` or `chromatic_asset_delete`.
- **Refusals:** `ASSET_NOT_FOUND`: no asset has that ID or path. `ASSET_NOT_REGISTERED`: the file has no sidecar;
  register it with `chromatic_asset_import`.
- **Example:** `chromatic_asset_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_asset_update`

Changes a background's or sprite's sidecar (`name`, a background's `autoColor`), or gives a replacement background
the palette assignments of an existing one. The PNG is never changed.

- **Use it:** `copyTileColorsFrom` right after importing redrawn art of the same size at a new path, before setting
  it on the scene (`chromatic_asset_import` with `replace: true` keeps the assignments without it). It takes the ID
  of the background to copy from and the project revision, and cannot be combined with `name` or `autoColor`.
  `autoColor` is for backgrounds only; turning it off checks the PNG uses only the four manual shades.
- **Refusals:** `TILE_COLORS_ALREADY_SET`: the target already has palette assignments; the copy only fills empty
  ones. `INVALID_TILE_COLOR_GRID`: the two backgrounds differ in size. `UNSUPPORTED_ASSET_KIND`: songs and sounds
  have no updatable sidecar. `STALE_PROJECT_REVISION`: read the revision again.
- **Example:** `chromatic_asset_update {"assetPath": "assets/backgrounds/town-v2.png", "copyTileColorsFrom": "<town background id>", "expectedRevision": "<project revision>", "dryRun": true}`

## `chromatic_asset_delete`

Deletes one background or sprite PNG and its sidecar when nothing uses it.

- **Use it:** after `chromatic_world_dependencies` shows no scene, actor or player setting uses it, and after moving
  those that did to another asset.
- **Refusals:** `ASSET_IN_USE`: a scene, actor or player setting still names it, or the project's dependency coverage
  is incomplete. `UNSUPPORTED_ASSET_KIND`: songs and sounds are not deleted with this tool.
- **Example:** `chromatic_asset_delete {"assetId": "<background id>"}`

## `chromatic_sprite_inspect`

Reads a sprite's states, their animations and frame counts, its canvas and collision bounds, and its animation speed.

- **Use it:** before `chromatic_sprite_edit`, and to find the state, animation and frame indices the previews take.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite. `ASSET_NOT_FOUND`.
- **Example:** `chromatic_sprite_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_sprite_edit`

Changes a sprite's metadata: name, animation speed, collision bounds, and a state's animation type and left flip.
Pixels and frame layouts stay as they are.

- **Use it:** after `chromatic_sprite_inspect`; check with it again, then in the emulator. The `bounds` fields are the
  collision box in pixels.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite, or `stateIndex` names no state.
- **Example:** `chromatic_sprite_edit {"assetPath": "assets/sprites/cat.png", "boundsX": 2, "boundsY": 0, "boundsWidth": 12, "boundsHeight": 8}`

## `chromatic_sprite_preview`

Writes one authored sprite frame as an enlarged, labelled PNG, optionally in a palette's colours. It is the source
art, not an emulator frame.

- **Use it:** after an import or a palette change, to look at the result before building. `stateIndex`,
  `animationIndex` and `frameIndex` default to 0; without `outputPath` it writes under `artifacts/sprite-previews/`.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_SPRITE_RESOURCE`: not a sprite,
  or an index names no frame. `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_sprite_preview {"assetPath": "assets/sprites/cat.png", "stateIndex": 0, "animationIndex": 1, "frameIndex": 0, "paletteId": "<palette id>", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).

## `chromatic_sprite_contact_sheet`

Writes every frame of one sprite state (up to 32) as a labelled sheet, enlarged, optionally in a palette's colours.

- **Use it:** to review an animation's frames side by side; the emulator shows how it moves. `columns` defaults to 4.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `SPRITE_PREVIEW_EMPTY`: the state has no
  visible frames. `SPRITE_PREVIEW_LIMIT`: more than 32 frames.
- **Example:** `chromatic_sprite_contact_sheet {"assetPath": "assets/sprites/cat.png", "outputPath": "artifacts/previews/cat-walk.png", "stateIndex": 0, "paletteId": "<palette id>"}`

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

## `chromatic_graphics_preview_scene`

Writes a scene's background in its assigned palette colours as a PNG, or a labelled sheet of up to 16 scenes.
A background with automatic colours is drawn in its own colours as the hardware holds them (`confidence:
"automatic-color-projection"`), or marked `limited` with the reason when its tiles do not fit the palettes, since
GB Studio then substitutes the closest colours. Actors, UI, camera and gameplay are not shown.

- **Use it:** after `chromatic_palette_assign` and `chromatic_palette_paint`, to check the colours before building.
- **Refusals:** `PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_PREVIEW_PATH`: not a `.png`, or the
  background's own source PNG. `INVALID_PREVIEW_OPTIONS`: `magnification` too large for the scene, or `sceneIds` not
  1 to 16 distinct scenes.
- **Example:** `chromatic_graphics_preview_scene {"sceneIds": ["<scene id>", "<scene id>"], "columns": 2, "outputPath": "artifacts/previews/overworld.png", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).
