#ifndef PICTURE_H
#define PICTURE_H

#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

/* Shows a background graphics_to_c made, from whichever ROM bank holds it, at the map's top-left corner: its tiles
   from tile 0 of VRAM bank 0, its palettes from palette 0, its map and colour attributes. A map larger than the
   hardware's 32 x 32 shows its top-left 32 x 32 (the scroll piece shows the rest). Call it with the display off, or
   expect to see the picture drawn in. */
void picture_show(uint8_t bank, const uint8_t *tiles, uint16_t tile_count, const palette_color_t *palettes,
                  uint8_t palette_count, const uint8_t *map, const uint8_t *attributes, uint8_t width, uint8_t height);

/* PICTURE_SHOW(title) for the files graphics_to_c made from title.png, banked or not. */
#define PICTURE_SHOW(name)                                                                                           \
    picture_show(BANK(name), name##_tiles, name##_TILE_COUNT, name##_palettes, name##_PALETTE_COUNT, name##_map,     \
                 name##_map_attributes, name##_WIDTH / name##_TILE_W, name##_HEIGHT / name##_TILE_H)

#endif
