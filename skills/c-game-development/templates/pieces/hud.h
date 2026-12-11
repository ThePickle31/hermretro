#ifndef HUD_H
#define HUD_H

#include <gb/cgb.h>
#include <stdint.h>

/* Text on the window layer, a second tile map drawn over the background and left still when it scrolls.
   The font is 43 tiles in VRAM bank 1, so the background keeps all 256 tiles of bank 0. */
#define HUD_FONT_TILE 0 /* the font's first tile in VRAM bank 1 */
#define HUD_PALETTE 7   /* the background palette the text uses: colour 0 the paper, colour 3 the ink */

/* Paper, two greys, ink: set_bkg_palette(HUD_PALETTE, 1, hud_colors), or put them in the fade's palettes. */
extern const palette_color_t hud_colors[4];

/* Loads the font and shows the window over the bottom rows of the screen, cleared (18 rows: the whole screen). */
void hud_init(uint8_t rows);

/* Writes text at column x, row y of the window: A to Z (lower case too), 0 to 9, space and ! ? : - . / */
void hud_text(uint8_t x, uint8_t y, const char *text);

/* Writes value with exactly digits digits (1 to 5), zero-padded: 120 in 5 digits is 00120. */
void hud_number(uint8_t x, uint8_t y, uint16_t value, uint8_t digits);

#endif
