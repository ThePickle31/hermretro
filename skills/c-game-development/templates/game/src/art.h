#ifndef ART_H
#define ART_H

#include <gb/gb.h>
#include <gb/cgb.h>
#include <gb/metasprites.h>
#include <stdint.h>

/* The garden's background tiles, in VRAM bank 0 from tile 0, and the palette each uses. */
#define TILE_GRASS 0
#define TILE_HEDGE 1
#define TILE_LANTERN 2
#define TILE_LIT 3
#define TILE_COUNT 4
#define PALETTE_GARDEN 0
#define PALETTE_LANTERN 1
#define PALETTE_LIT 2

extern const uint8_t garden_tiles_data[];
extern const uint8_t creature_tiles[];
extern const palette_color_t background_colors[];
extern const palette_color_t creature_colors[];
extern const metasprite_t *const spark_frames[2];
extern const metasprite_t *const moth_frames[2];

#endif
