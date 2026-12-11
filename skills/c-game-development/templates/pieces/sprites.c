#include <gb/gb.h>
#include <gb/metasprites.h>
#include <stdint.h>
#include "sprites.h"

/* How far past the screen's edge a pivot may be and its frame still show: how far a frame reaches from its pivot. */
#define MARGIN 16

uint8_t sprites_used;

void sprites_begin(uint8_t first) {
    sprites_used = first;
}

/* Whether a frame with its pivot at x, y shows and still fits in the sprites left this frame. */
static uint8_t fits(const metasprite_t *frame, int16_t x, int16_t y) {
    uint8_t count = 0;
    if (x <= -MARGIN || x >= DEVICE_SCREEN_PX_WIDTH + MARGIN || y <= -MARGIN || y >= DEVICE_SCREEN_PX_HEIGHT + MARGIN) {
        return 0;
    }
    while (frame[count].dy != metasprite_end) count++;
    return sprites_used + count <= MAX_HARDWARE_SPRITES;
}

/* move_metasprite_ex takes the hardware's sprite coordinates: the screen's top-left pixel is (8, 16). */
void sprites_draw(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y) {
    if (!fits(frame, x, y)) return;
    sprites_used += move_metasprite_ex(frame, base_tile, prop, sprites_used, (uint8_t)(x + DEVICE_SPRITE_PX_OFFSET_X),
                                       (uint8_t)(y + DEVICE_SPRITE_PX_OFFSET_Y));
}

void sprites_draw_flipped(const metasprite_t *frame, uint8_t base_tile, uint8_t prop, int16_t x, int16_t y) {
    if (!fits(frame, x, y)) return;
    sprites_used += move_metasprite_flipx(frame, base_tile, prop, sprites_used,
                                          (uint8_t)(x + DEVICE_SPRITE_PX_OFFSET_X),
                                          (uint8_t)(y + DEVICE_SPRITE_PX_OFFSET_Y));
}

void sprites_draw_banked(uint8_t bank, const metasprite_t *const *frames, uint16_t frame, uint8_t base_tile,
                         uint8_t prop, int16_t x, int16_t y, uint8_t flipped) {
    uint8_t caller = CURRENT_BANK;
    SWITCH_ROM(bank);
    if (flipped) {
        sprites_draw_flipped(frames[frame], base_tile, prop, x, y);
    } else {
        sprites_draw(frames[frame], base_tile, prop, x, y);
    }
    SWITCH_ROM(caller);
}

/* A hidden sprite is moved off every line (y = 0), not just off the side, where it would still count on its lines. */
void sprites_end(void) {
    hide_sprites_range(sprites_used, MAX_HARDWARE_SPRITES);
}

/* A sprite is at most 64 pixels from its pivot (graphics_to_c's frames are at most 128 x 128), so the byte between its
   hardware position and its pivot's is its true offset. */
void sprites_clip(uint8_t first, uint8_t objects, int16_t x, int16_t y) {
    volatile OAM_item_t *item = &shadow_OAM[first];
    uint8_t pivot_x = (uint8_t)(x + DEVICE_SPRITE_PX_OFFSET_X), pivot_y = (uint8_t)(y + DEVICE_SPRITE_PX_OFFSET_Y);
    int16_t sprite_x, sprite_y;
    if (first + objects > MAX_HARDWARE_SPRITES) return;
    for (; objects; objects--, item++) {
        sprite_x = x + (int8_t)(item->x - pivot_x);
        sprite_y = y + (int8_t)(item->y - pivot_y);
        if (sprite_x <= -8 || sprite_x >= DEVICE_SCREEN_PX_WIDTH || sprite_y <= -16 ||
            sprite_y >= DEVICE_SCREEN_PX_HEIGHT) {
            item->y = 0;
        }
    }
}
