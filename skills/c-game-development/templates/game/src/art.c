#include <gb/gb.h>
#include <gb/cgb.h>
#include <gb/metasprites.h>
#include <stdint.h>
#include "art.h"

/* Tiles written by hand: each row of 8 pixels is two bytes, the low bit of every pixel's colour number (0-3) in the
   first byte and the high bit in the second, the left pixel in bit 7. The comment shows the row's colour numbers. */
const uint8_t garden_tiles_data[TILE_COUNT * 16] = {
    /* grass */
    0x00, 0x00, /* 00000000 */
    0x10, 0x00, /* 00010000 */
    0x00, 0x00, /* 00000000 */
    0x01, 0x00, /* 00000001 */
    0x40, 0x00, /* 01000000 */
    0x00, 0x00, /* 00000000 */
    0x04, 0x00, /* 00000100 */
    0x00, 0x00, /* 00000000 */
    /* hedge */
    0x18, 0x7E, /* 02233220 */
    0x66, 0xFF, /* 23322332 */
    0x99, 0xFF, /* 32233223 */
    0x66, 0xFF, /* 23322332 */
    0x3C, 0xFF, /* 22333322 */
    0x99, 0xFF, /* 32233223 */
    0x66, 0xFF, /* 23322332 */
    0x00, 0x7E, /* 02222220 */
    /* lantern */
    0x18, 0x18, /* 00033000 */
    0x3C, 0x24, /* 00311300 */
    0x66, 0x5A, /* 03122130 */
    0x66, 0x5A, /* 03122130 */
    0x66, 0x5A, /* 03122130 */
    0x3C, 0x24, /* 00311300 */
    0x18, 0x18, /* 00033000 */
    0x10, 0x10, /* 00030000 */
    /* lantern_lit */
    0x3C, 0x18, /* 00133100 */
    0x66, 0x3C, /* 01322310 */
    0xC3, 0x7E, /* 13222231 */
    0xC3, 0x7E, /* 13222231 */
    0xC3, 0x7E, /* 13222231 */
    0x66, 0x3C, /* 01322310 */
    0x3C, 0x18, /* 00133100 */
    0x10, 0x00, /* 00010000 */
};

const uint8_t creature_tiles[8 * 16] = {
    /* spark_tl */
    0x00, 0x00, /* 00000000 */
    0x01, 0x01, /* 00000003 */
    0x03, 0x02, /* 00000031 */
    0x06, 0x05, /* 00000312 */
    0x0C, 0x0B, /* 00003122 */
    0x18, 0x17, /* 00031222 */
    0x30, 0x2F, /* 00312222 */
    0x60, 0x5F, /* 03122222 */
    /* spark_tr */
    0x00, 0x00, /* 00000000 */
    0x80, 0x80, /* 30000000 */
    0xC0, 0x40, /* 13000000 */
    0x60, 0xA0, /* 21300000 */
    0x30, 0xD0, /* 22130000 */
    0x18, 0xE8, /* 22213000 */
    0x0C, 0xF4, /* 22221300 */
    0x06, 0xFA, /* 22222130 */
    /* spark_bl */
    0x60, 0x5F, /* 03122222 */
    0x30, 0x2F, /* 00312222 */
    0x18, 0x17, /* 00031222 */
    0x0C, 0x0B, /* 00003122 */
    0x06, 0x05, /* 00000312 */
    0x03, 0x02, /* 00000031 */
    0x01, 0x01, /* 00000003 */
    0x00, 0x00, /* 00000000 */
    /* spark_br */
    0x06, 0xFA, /* 22222130 */
    0x0C, 0xF4, /* 22221300 */
    0x18, 0xE8, /* 22213000 */
    0x30, 0xD0, /* 22130000 */
    0x60, 0xA0, /* 21300000 */
    0xC0, 0x40, /* 13000000 */
    0x80, 0x80, /* 30000000 */
    0x00, 0x00, /* 00000000 */
    /* spark2_tl */
    0x00, 0x00, /* 00000000 */
    0x00, 0x00, /* 00000000 */
    0x01, 0x01, /* 00000003 */
    0x03, 0x02, /* 00000031 */
    0x06, 0x05, /* 00000312 */
    0x0C, 0x0B, /* 00003122 */
    0x18, 0x17, /* 00031222 */
    0x30, 0x2F, /* 00312222 */
    /* spark2_tr */
    0x00, 0x00, /* 00000000 */
    0x00, 0x00, /* 00000000 */
    0x80, 0x80, /* 30000000 */
    0xC0, 0x40, /* 13000000 */
    0x60, 0xA0, /* 21300000 */
    0x30, 0xD0, /* 22130000 */
    0x18, 0xE8, /* 22213000 */
    0x0C, 0xF4, /* 22221300 */
    /* moth_up */
    0x81, 0x81, /* 30000003 */
    0xC3, 0x42, /* 13000031 */
    0xA5, 0x66, /* 12300321 */
    0x5A, 0x3C, /* 01233210 */
    0x24, 0x18, /* 00122100 */
    0x3C, 0x18, /* 00133100 */
    0x18, 0x00, /* 00011000 */
    0x00, 0x00, /* 00000000 */
    /* moth_down */
    0x00, 0x00, /* 00000000 */
    0x00, 0x00, /* 00000000 */
    0x18, 0x00, /* 00011000 */
    0xFF, 0xDB, /* 33133133 */
    0xA5, 0x7E, /* 12322321 */
    0x42, 0x3C, /* 01222210 */
    0x3C, 0x18, /* 00133100 */
    0x18, 0x00, /* 00011000 */
};

/* Background palettes 0-2 for the garden, 7 for the HUD (hud.h's HUD_PALETTE); the rest unused. */
const palette_color_t background_colors[8 * 4] = {
    RGB(3, 9, 5), RGB(6, 14, 7), RGB(2, 7, 3), RGB(9, 19, 8),
    RGB(3, 9, 5), RGB(10, 10, 12), RGB(16, 16, 18), RGB(4, 4, 6),
    RGB(6, 11, 5), RGB(31, 24, 6), RGB(31, 31, 18), RGB(16, 9, 2),
    0, 0, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
    RGB(2, 3, 6), RGB(10, 12, 16), RGB(20, 22, 25), RGB(31, 31, 29),
};

/* Sprite palettes: colour 0 is transparent in every one. */
const palette_color_t creature_colors[2 * 4] = {
    0, RGB(31, 20, 4), RGB(31, 31, 20), RGB(12, 4, 2),
    0, RGB(20, 18, 26), RGB(28, 26, 31), RGB(6, 4, 10),
};

/* A metasprite lists its hardware sprites: the first offset (dy, dx) from the pivot, each next one from the one
   before, the tile, and its attributes. These are 16 x 16 frames of four 8 x 8 sprites about their centre. */
const metasprite_t spark_still[] = {
    METASPR_ITEM(-8, -8, 0, 0), METASPR_ITEM(0, 8, 1, 0), METASPR_ITEM(8, -8, 2, 0), METASPR_ITEM(0, 8, 3, 0),
    METASPR_TERM,
};
const metasprite_t spark_flicker[] = {
    METASPR_ITEM(-8, -8, 4, 0), METASPR_ITEM(0, 8, 5, 0), METASPR_ITEM(8, -8, 2, 0), METASPR_ITEM(0, 8, 3, 0),
    METASPR_TERM,
};
const metasprite_t *const spark_frames[2] = {spark_still, spark_flicker};

const metasprite_t moth_up[] = {METASPR_ITEM(-4, -4, 6, 0), METASPR_TERM};
const metasprite_t moth_down[] = {METASPR_ITEM(-4, -4, 7, 0), METASPR_TERM};
const metasprite_t *const moth_frames[2] = {moth_up, moth_down};
