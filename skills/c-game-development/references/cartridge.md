# The cartridge: screen, tiles, palettes and sprites

What the Game Boy Color draws with, and how GBDK 4.5.0 reaches it (`gb/gb.h`, `gb/cgb.h`, `gb/hardware.h`,
`gb/metasprites.h`). Numbers are the hardware's, as Pan Docs gives them.

## The screen

- 160 × 144 pixels: 20 × 18 tiles of 8 × 8. Design and look at it at that size.
- The background is a map of 32 × 32 tiles (256 × 256 pixels) that wraps; the screen is a 160 × 144 view of it,
  moved with `move_bkg(x, y)` or `scroll_bkg`. A world larger than 32 × 32 is drawn into the map as the view moves
  (the scroll piece).
- The window is a second 32 × 32 map drawn over the background from its top-left corner to the screen's
  bottom-right, opaque and never scrolled: a HUD, a dialogue box, a menu. `move_win(7, y)` puts its left edge on
  the screen's (`DEVICE_WINDOW_PX_OFFSET_X` is 7), `SHOW_WIN` shows it.
- Sprites (objects) are drawn over both, or behind the background's colours 1 to 3 with `S_PRIORITY`.
- Load a whole screen with the display off (`DISPLAY_OFF`, then `DISPLAY_ON`), never once a frame. While playing,
  write only the cells and tiles that change.

## Tiles

A tile is 8 × 8 pixels in four colour indexes, 16 bytes: each row is two bytes, the first holding every pixel's
low bit and the second its high bit, the leftmost pixel in bit 7. VRAM holds 384 tiles in each of its two banks.

- `set_sprite_data(first, count, data)` loads sprite tiles 0 to 255; `set_bkg_data` and `set_win_data` load
  background and window tiles 0 to 255. **Background tiles 128 to 255 are the same memory as sprite tiles 128 to
  255**: give the background and the sprites ranges that do not overlap (sprites in 0 to 127 always do).
- On the colour hardware VRAM has a second bank of 384 tiles, numbered and shared the same way: `VBK_REG =
  VBK_BANK_1` before loading puts tiles there, and a cell's or sprite's bank bit (below) draws from it. Put
  `VBK_REG = VBK_BANK_0` back after.
- `count` is a byte: load 256 tiles as two calls of 128.

## Palettes and attributes

Eight background palettes and eight sprite palettes, four colours each, every colour `RGB(r, g, b)` with each
channel 0 to 31 (`RGB8` takes 0 to 255). Load them with `set_bkg_palette(first, count, colors)` and
`set_sprite_palette`. A sprite's colour 0 is transparent, so a sprite has three colours; every background tile has
four.

Each background or window cell has an attribute byte, written through the same calls with VRAM bank 1 selected:
bits 0 to 2 the palette (`BKGF_CGB_PAL0` to `7`), bit 3 the tile's VRAM bank (`BKGF_BANK1`), bit 5 and 6 flips
(`BKGF_XFLIP`, `BKGF_YFLIP`), bit 7 over sprites (`BKGF_PRI`). `set_bkg_attributes(x, y, w, h, attributes)` and
`set_bkg_submap_attributes` do the switching for you. From [hud.c](../templates/pieces/hud.c):

```c
    VBK_REG = VBK_BANK_1;
    set_1bpp_colors(3, 0);
    set_bkg_1bpp_data(HUD_FONT_TILE, GLYPHS, font);
    /* In VRAM bank 1 a map holds each cell's attributes: bit 3 takes the tile from bank 1, bits 0-2 the palette. */
    fill_win_rect(0, 0, DEVICE_SCREEN_WIDTH, rows, 0x08 | HUD_PALETTE);
    VBK_REG = VBK_BANK_0;
```

The colour hardware's palettes can be written but not read back: keep the colours in your own arrays (the fade
piece does).

## Sprites

- 40 hardware sprites, at most 10 on one line; more on a line and the extra ones are not drawn. An actor made of
  several tiles uses one sprite a tile (a 16 × 16 actor in `8x8` mode is four).
- `SPRITES_8x8` or `SPRITES_8x16` for all of them (in 8 × 16 a sprite is two tiles, the first even).
- A sprite's attributes: bits 0 to 2 its palette (`OAMF_CGB_PAL0` to `7`), bit 3 its VRAM bank (`OAMF_BANK1`),
  bits 5 and 6 flips (`OAMF_XFLIP`, `OAMF_YFLIP`), bit 7 behind the background (`OAMF_PRI`).
- Hide a sprite by moving it off every line (`hide_sprite`, `hide_sprites_range` put it at y 0), not just off the
  side, where it still counts towards its lines' ten.
- A metasprite (`gb/metasprites.h`) is an actor of several sprites drawn by one call: `move_metasprite_ex(frame,
  base_tile, prop, first_sprite, x, y)` returns how many sprites it used, so the next actor starts after it.
  `move_metasprite_flipx` mirrors it.

## Coordinates

Sprites take the hardware's coordinates, where the screen's top-left pixel is (8, 16)
(`DEVICE_SPRITE_PX_OFFSET_X`, `DEVICE_SPRITE_PX_OFFSET_Y`): add them once, when drawing, and keep the game's own
positions in the world's pixels. From [sprites.c](../templates/pieces/sprites.c):

```c
/* move_metasprite_ex takes the hardware's sprite coordinates: the screen's top-left pixel is (8, 16). */
void sprites_draw(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y) {
    if (!fits(frame, x, y)) return;
    sprites_used += move_metasprite_ex(frame, base_tile, prop, sprites_used, (uint8_t)(x + DEVICE_SPRITE_PX_OFFSET_X),
                                       (uint8_t)(y + DEVICE_SPRITE_PX_OFFSET_Y));
}
```

A metasprite's position is its pivot: for the frames `chromatic_graphics_to_c` makes, the centre of the frame.
On a scrolling map, a thing's screen position is its world position minus the camera's. A hardware coordinate is a
byte, so a thing at screen x 256 would show at 0: decide what is on the screen from the signed screen position, as
`sprites_draw()` does and, after a sheet's `show_<name>`, `sprites_clip()`.
