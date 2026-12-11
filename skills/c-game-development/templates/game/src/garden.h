#ifndef GARDEN_H
#define GARDEN_H

#include <gb/gb.h>
#include <stdint.h>

#define GARDEN_WIDTH 40
#define GARDEN_HEIGHT 18
#define MOTHS 3

/* A moth flies to and fro along a lane: from (x, y) for length pixels, across or down. */
typedef struct {
    uint16_t x;
    uint8_t y;
    uint8_t length;
    uint8_t down;
} lane_t;

BANKREF_EXTERN(garden)
extern const lane_t garden_lanes[MOTHS];

/* Writes the garden's tiles and their palettes into RAM, where lighting a lantern can change them. Returns how many
   lanterns it has. */
uint8_t garden_load(uint8_t *tiles, uint8_t *palettes) BANKED;

#endif
