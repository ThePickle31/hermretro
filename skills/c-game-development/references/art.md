# Art in a game written in C

Draw the art as PNG files (its sources in `art/`, as [pixel art](../../pixel-art/SKILL.md) says), check them
against the hardware, and make them into C; or write small tiles by hand. Any style the game wants works, inside
the [cartridge's limits](cartridge.md).

## From a picture to the screen

1. `chromatic_graphics_analyze {"assetPath": "assets/title.png", "kind": "background"}` checks a PNG against the
   hardware: at most 256 distinct tiles (flips count as the same), four colours a tile, eight palettes, colours in
   15 bits. It names each tile that breaks a limit. Leave out `colorMode` on a game written in C.
2. `chromatic_graphics_reduce {"sourcePath": "scratch/title-painting.png", "outputPath": "assets/title.png"}`
   redraws a painted or generated picture to fit: 160 × 144 by default (`width` and `height` in multiples of 8 for
   larger), within the tile and palette limits.
3. `chromatic_graphics_to_c {"sourcePath": "assets/title.png", "outputPath": "src/title.c", "kind": "background"}`
   runs GBDK's `png2asset` and writes `src/title.c` and `src/title.h`. Convert again after changing the picture; it
   replaces its own earlier output.

A background becomes `title_tiles` (`title_TILE_COUNT` of them), `title_palettes` (`title_PALETTE_COUNT`),
`title_map` and `title_map_attributes` (one byte a cell each, `title_WIDTH / title_TILE_W` cells across). A sprite
sheet (`"kind": "sprite"`, `frameWidth`, `frameHeight`, `spriteMode` `8x8` or `8x16`) becomes `<name>_tiles`,
`<name>_palettes` and `<name>_metasprites[]`, one metasprite a frame in reading order, its pivot at the frame's
centre.

The result's `use` is the shortest way to show it:

- For a background: `set_bkg_palette`, `set_bkg_data` from tile 0, `set_bkg_attributes` and `set_bkg_tiles` at the
  map's top-left. It writes the whole map in one call, so it suits a map of at most 32 × 32 tiles; a larger one
  goes through [the scroll piece](pieces.md#a-map-larger-than-the-screen).
- For a sprite sheet: `set_sprite_palette`, `set_sprite_data` from tile 0, `SPRITES_8x8` and one
  `move_metasprite_ex` at hardware coordinates (screen x + 8, y + 16).
- With `banked: true` it starts with `SWITCH_ROM(BANK(name))` and leaves that bank mapped: call it from code in
  bank 0, or use `PICTURE_SHOW(title)` from [the picture piece](pieces.md#a-picture), which works from anywhere and
  puts the bank back.

Every picture's `use` loads from tile 0 and palette 0. When several share the screen, load each at its own first
tile and palette (and add those to the tile numbers and palette bits), or give each screen its own.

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
