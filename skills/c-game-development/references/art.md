# Art in a game written in C

Draw the art as PNG files (its sources in `art/`, as [pixel art](../../pixel-art/SKILL.md) says), check them
against the hardware, and make them into C; or write small tiles by hand. Any style the game wants works, inside
the [cartridge's limits](cartridge.md).

## From a picture to the screen

1. `chromatic_graphics_analyze {"assetPath": "assets/title.png", "kind": "background"}` checks a PNG against the
   hardware: at most 256 distinct tiles (flips count as the same), four colours a tile, eight palettes, colours in
   15 bits (each channel's top five bits: two colours that differ only below them are one). It names each tile
   that breaks a limit. Leave out `colorMode` on a game written in C.
2. `chromatic_graphics_reduce {"sourcePath": "scratch/title-painting.png", "outputPath": "assets/title.png"}`
   redraws a painted or generated picture to fit: 160 × 144 by default (`width` and `height` in multiples of 8 for
   larger), within the tile and palette limits, written outside `src/` and `build/`.
3. `chromatic_graphics_to_c {"sourcePath": "assets/title.png", "outputPath": "src/title.c", "kind": "background"}`
   runs GBDK's `png2asset` and writes `src/title.c` and `src/title.h`. Convert again after changing the picture:
   it replaces a pair it made itself, and nothing else.

A background becomes `title_tiles` (`title_TILE_COUNT` of them), `title_palettes` (`title_PALETTE_COUNT`),
`title_map` and `title_map_attributes`, one byte a cell each, `mapWidth` by `mapHeight` cells. A sprite sheet
(`"kind": "sprite"`, `frameWidth`, `frameHeight`, `spriteMode` `8x8` or `8x16`) becomes `<name>_tiles`,
`<name>_palettes` and `<name>_metasprites[]`, one metasprite a frame in reading order, its pivot at the frame's
centre. A sprite's transparent pixels are the fully transparent ones and GB Studio's transparent green, `#65ff00`.

The result's `use` is C to paste into the game, and its `tiles`, `palettes` and `objects` say what it takes:

- **A background:** the calls that load its palettes from palette 0 and its tiles from tile 0, and draw its map at
  the top-left. A map wider or taller than the hardware's 32 × 32 draws its first 32 × 32; [the scroll
  piece](pieces.md#a-map-larger-than-the-screen) draws the rest as the camera moves.
- **A banked background** (`banked: true`, for a game with many pictures): one function, `show_title()`, to define
  once in a file without `#pragma bank` and call from anywhere. It sits in the fixed bank (`NONBANKED`), switches to
  the picture's bank and back to its caller's, so banked code calls it through a declaration,
  `void show_title(void);`.
- **A sprite sheet:** two functions to define once in one file. `load_hero(first_tile, first_palette)` loads its
  `tiles` tiles and `palettes` palettes there and sets the sprite size: call it once, not every frame.
  It loads nothing when they would pass the 256 tiles or the 8 palettes.
  `show_hero(frame, first, x, y)` draws a frame from OAM slot `first` at hardware coordinates (screen x + 8,
  y + 16) and hides the rest of the sheet's slots, `first` to `first + objects - 1`, so a smaller frame after a
  larger one leaves nothing behind; it draws nothing when `first + objects` passes 40. Banked, both are
  `NONBANKED` like `show_title()`. `x` and `y` are a byte each and wrap at 256 (an actor at screen x 256 lands on
  0): for one that can leave the screen, keep its screen position signed (`int16_t`) and call the
  [sprites piece](pieces.md#sprites)'s `sprites_clip()` after it, which hides what wrapped. A sheet not shown this
  frame keeps its last frame in its slots: `hide_sprites_range(first, first + objects)` hides it.

Several sheets share the screen at their own tiles, palettes and slots: the next sheet's first tile is this one's
plus its `tiles` (an even one for 8 × 16 sprites), its first palette this one's plus its `palettes` (eight in
all), its first slot this one's plus its `objects` (40 in all). The sprite size is one setting for the whole
screen: convert every sheet on it with the same `spriteMode`. The [sprites piece](pieces.md#sprites) draws a sheet
loaded this way at its first tile and palette, for things that come and go, flip or leave the screen: frames up to
32 × 32, a banked sheet with `sprites_draw_banked()`.

`chromatic_graphics_to_c` refuses, saying why: more than 256 tiles, a background over 255 tiles on a side, a
sprite frame of more than 40 objects, a sheet with nothing drawn, a name another picture made C under `src/`
already has (`OUTPUT_NAME_TAKEN`), a file there it did not make (`OUTPUT_EXISTS`), and an `outputPath` in a folder
the build skips. A banked picture's tables all go in one bank of 16 KiB (an unbanked one's in bank 0, with the
code): a map and its attributes take two bytes a cell, so a banked picture past about 8,000 cells converts but fails
the build with `BANKED_FILE_TOO_LARGE` (an unbanked one with `ROM_BANK_OVERFLOW`; [building](building.md#reading-the-result)).
Split a world that large into several pictures.

## Tiles written by hand

Small art (a font, a few blocks, a 16 × 16 actor) can be bytes in C. Each 8 × 8 tile is 16 bytes, two a row: the
low bit of every pixel's colour number in the first byte, the high bit in the second, the leftmost pixel in bit 7.
A comment with the row's colour numbers keeps it editable. From the sample game's
[art.c](../templates/game/src/art.c):

```c
    /* hedge */
    0x18, 0x7E, /* 02233220 */
    0x66, 0xFF, /* 23322332 */
    0x99, 0xFF, /* 32233223 */
    0x66, 0xFF, /* 23322332 */
    0x3C, 0xFF, /* 22333322 */
    0x99, 0xFF, /* 32233223 */
    0x66, 0xFF, /* 23322332 */
    0x00, 0x7E, /* 02222220 */
```

A metasprite written by hand is a list of `METASPR_ITEM(dy, dx, tile, attributes)`, each offset from the one
before (the first from the pivot), ended by `METASPR_TERM`:

```c
const metasprite_t spark_still[] = {
    METASPR_ITEM(-8, -8, 0, 0), METASPR_ITEM(0, 8, 1, 0), METASPR_ITEM(8, -8, 2, 0), METASPR_ITEM(0, 8, 3, 0),
    METASPR_TERM,
};
```

A font is the same: one tile a character, drawn by writing the character's tile number into the map. The HUD
piece's font is one bit a pixel (`set_bkg_1bpp_data`), eight bytes a character.
