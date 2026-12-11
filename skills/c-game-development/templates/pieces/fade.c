#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>
#include "fade.h"

uint8_t fade_level = FADE_FULL;

static palette_color_t full[64];
static palette_color_t shown[64];
static uint8_t background_count, sprite_count;
static uint8_t target = FADE_FULL;
static uint8_t timer;
static uint8_t pending;

void fade_colors(const palette_color_t *background, uint8_t background_palettes, const palette_color_t *sprites,
                 uint8_t sprite_palettes) {
    uint8_t i;
    background_count = background_palettes;
    sprite_count = sprite_palettes;
    for (i = 0; i < background_palettes * 4; i++) full[i] = background[i];
    for (i = 0; i < sprite_palettes * 4; i++) full[32 + i] = sprites[i];
}

/* A colour is three 5-bit channels, red in the low bits: each is scaled alone. */
static palette_color_t dimmed(palette_color_t color, uint8_t level) {
    uint8_t red = (uint8_t)(color & 0x1F);
    uint8_t green = (uint8_t)((color >> 5) & 0x1F);
    uint8_t blue = (uint8_t)((color >> 10) & 0x1F);
    red = (uint8_t)((red * level) >> 3);
    green = (uint8_t)((green * level) >> 3);
    blue = (uint8_t)((blue * level) >> 3);
    return RGB(red, green, blue);
}

static void prepare(void) {
    uint8_t i;
    for (i = 0; i < background_count * 4; i++) shown[i] = dimmed(full[i], fade_level);
    for (i = 0; i < sprite_count * 4; i++) shown[32 + i] = dimmed(full[32 + i], fade_level);
    pending = 1;
}

/* Palette memory can be written only while the screen is not drawing a line: right after vsync() is safe. */
static void upload(void) {
    if (background_count) set_bkg_palette(0, background_count, shown);
    if (sprite_count) set_sprite_palette(0, sprite_count, shown + 32);
    pending = 0;
}

void fade_set(uint8_t level) {
    fade_level = target = level;
    prepare();
    upload();
}

void fade_in(void) {
    target = FADE_FULL;
    timer = 0;
}

void fade_out(void) {
    target = 0;
    timer = 0;
}

uint8_t fade_update(void) {
    if (pending) upload();
    if (fade_level == target) return 0;
    if (++timer < FADE_FRAMES) return 1;
    timer = 0;
    if (fade_level < target) fade_level++;
    else fade_level--;
    prepare();
    return 1;
}
