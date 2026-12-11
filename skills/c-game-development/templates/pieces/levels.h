#ifndef LEVELS_H
#define LEVELS_H

#include <gb/gb.h>
#include <stdint.h>

#define LEVEL_COUNT 2
#define LEVEL_WIDTH 20
#define LEVEL_HEIGHT 18

/* BANKREF_EXTERN lets any file ask BANK(levels) for the bank the linker put levels.c in. */
BANKREF_EXTERN(levels)
extern const uint8_t level_maps[LEVEL_COUNT][LEVEL_WIDTH * LEVEL_HEIGHT];

/* BANKED: a call switches to this function's bank and back, from any bank. */
uint8_t level_tile(uint8_t level, uint8_t x, uint8_t y) BANKED;
uint16_t level_count_tiles(uint8_t level, uint8_t tile) BANKED;

#endif
