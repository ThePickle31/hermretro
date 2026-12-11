#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>
#include "picture.h"

/* This file has no #pragma bank, so it stays in bank 0, which is always mapped: from here it can switch the upper
   half of the ROM (0x4000-0x7FFF) to the picture's bank, and back to its caller's. */
void picture_show(uint8_t bank, const uint8_t *tiles, uint16_t tile_count, const palette_color_t *palettes,
                  uint8_t palette_count, const uint8_t *map, const uint8_t *attributes, uint8_t width, uint8_t height) {
    uint8_t caller = CURRENT_BANK;
    uint8_t shown_width = width < 32 ? width : 32;
    uint8_t shown_height = height < 32 ? height : 32;
    SWITCH_ROM(bank);
    set_bkg_palette(0, palette_count, palettes);
    /* set_bkg_data counts tiles in a byte: a full 256 goes in two halves. */
    if (tile_count > 128) {
        set_bkg_data(0, 128, tiles);
        set_bkg_data(128, (uint8_t)(tile_count - 128), tiles + 128 * 16);
    } else {
        set_bkg_data(0, (uint8_t)tile_count, tiles);
    }
    set_bkg_submap_attributes(0, 0, shown_width, shown_height, attributes, width);
    set_bkg_submap(0, 0, shown_width, shown_height, map, width);
    SWITCH_ROM(caller);
}
