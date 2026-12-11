#ifndef SPRITES_H
#define SPRITES_H

#include <gb/gb.h>
#include <gb/metasprites.h>
#include <stdint.h>

/* The hardware has 40 sprites and shows at most 10 on one line. Each frame: sprites_begin(first), one sprites_draw()
   for each thing on screen, then sprites_end(), which hides the sprites from first to 39 that the frame did not use.
   The sprites below first are left alone: 0 gives the piece all 40, and a sheet drawn by graphics_to_c's own
   show_<name> in slots below first keeps them (with sprites_clip() when it can leave the screen). */
extern uint8_t sprites_used;

void sprites_begin(uint8_t first);

/* Draws one frame of a metasprite (graphics_to_c's <name>_metasprites[frame]) with its pivot at screen pixel x, y.
   base_tile is where its tiles were loaded and prop is added to every sprite's attributes: for a sheet loaded with
   load_<name>(first_tile, first_palette), pass those two. The frame reaches at most 16 pixels from its pivot each way
   (graphics_to_c's frames up to 32 x 32): one whose pivot is 16 pixels or more off the screen, or one that would need
   more than the 40, uses none. A larger frame is drawn by its sheet's own show_<name>. The frame is read from the ROM
   bank mapped at the call: a sheet in the fixed bank (graphics_to_c's default) from anywhere. */
void sprites_draw(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y);

/* The same, mirrored left to right: an actor facing the other way needs no second set of frames. */
void sprites_draw_flipped(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y);

/* The same for a sheet graphics_to_c made with "banked": true, from code in any bank: frames is <name>_metasprites
   and bank BANK(<name>). It maps that bank to read and draw the frame, mirrored when flipped is 1, then the caller's
   bank again; this file stays in the fixed bank (no #pragma bank) for it. */
void sprites_draw_banked(uint8_t bank, const metasprite_t *const *frames, uint16_t frame, uint8_t base_tile,
                         uint8_t prop, int16_t x, int16_t y, uint8_t flipped);

void sprites_end(void);

/* After a sheet's show_<name>(frame, first, x + 8, y + 16), with x, y its pivot's signed screen position: show_<name>
   takes the hardware position in a byte, which wraps at 256 (a pivot at screen x 256 lands on x 0), so this hides each
   sprite in its slots, first to first + objects - 1, whose true place is off the screen. Call it the same frame for
   anything that can leave the screen, a frame of any size graphics_to_c makes. Like show_<name>, it does nothing when
   first + objects passes 40. */
void sprites_clip(uint8_t first, uint8_t objects, int16_t x, int16_t y);

#endif
