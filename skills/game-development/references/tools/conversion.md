# Reduce a finished picture or convert a PNG to C

For a native PNG, [check the source colours and tile count](art.md) before import or conversion.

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
