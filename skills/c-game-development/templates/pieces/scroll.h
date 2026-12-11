#ifndef SCROLL_H
#define SCROLL_H

#include <stdint.h>

/* A tile map larger than the screen, each side up to 255 tiles, shown through a camera. The hardware's background is a
   32 x 32 ring of tiles: as the camera moves, the column or row coming into view is written over the one that left. */
extern uint16_t scroll_x, scroll_y; /* the camera's top-left pixel in the map */

/* The map: one tile index a cell, row after row, and its colour attributes in the same shape, both in ROM bank bank
   (both in RAM: any bank). Attributes 0 draws every cell with palette 0 and its tile from VRAM bank 0. Draws the view
   at the map's top-left corner. The map's tiles and palettes must already be loaded:
   for a background graphics_to_c made from world.png, its use (show_world() when banked) loads them, then
   scroll_map(BANK(world), world_map, world_map_attributes, world_WIDTH / world_TILE_W, world_HEIGHT / world_TILE_H); */
void scroll_map(uint8_t bank, const uint8_t *map, const uint8_t *attributes, uint8_t width, uint8_t height);

/* Moves the camera, kept inside the map, and draws what came into view. Once a frame, right after vsync(). */
void scroll_to(int16_t x, int16_t y);

#endif
