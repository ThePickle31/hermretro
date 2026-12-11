#ifndef SPRITES_H
#define SPRITES_H

#include <gb/gb.h>
#include <gb/metasprites.h>
#include <stdint.h>

/* The hardware has 40 sprites and shows at most 10 on one line. Each frame: sprites_begin(first), one sprites_draw()
   for each thing on screen, then sprites_end(), which hides the sprites from first to 39 that the frame did not use.
   The sprites below first are left alone: 0 gives the piece all 40, and a sheet drawn by graphics_to_c's own
   show_<name> in slots below first keeps them. */
extern uint8_t sprites_used;

void sprites_begin(uint8_t first);

/* Draws one frame of a metasprite (graphics_to_c's <name>_metasprites[frame]) with its pivot at screen pixel x, y.
   base_tile is where its tiles were loaded and prop is added to every sprite's attributes: for a sheet loaded with
   load_<name>(first_tile, first_palette), pass those two. One off the screen, or one that would need more than the
   40, uses none. */
void sprites_draw(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y);

/* The same, mirrored left to right: an actor facing the other way needs no second set of frames. */
void sprites_draw_flipped(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y);

void sprites_end(void);

#endif
