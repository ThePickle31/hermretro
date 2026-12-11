#ifndef FADE_H
#define FADE_H

#include <gb/cgb.h>
#include <stdint.h>

#define FADE_FULL 8   /* fade_level of the colours as given; 0 is black */
#define FADE_FRAMES 2 /* frames each level holds while fading: a whole fade takes 16 */

extern uint8_t fade_level;

/* The colours at full brightness: four a palette, background palettes from 0, sprite palettes from 0. Kept here,
   because the colour hardware's palettes are written, not read back. */
void fade_colors(const palette_color_t *background, uint8_t background_palettes, const palette_color_t *sprites,
                 uint8_t sprite_palettes);

/* Sets every palette to a level at once: fade_set(0) before showing a screen that fades in. */
void fade_set(uint8_t level);

void fade_in(void);
void fade_out(void);

/* Once a frame, right after vsync(): moves the fade on. 1 while it is still fading. */
uint8_t fade_update(void);

#endif
