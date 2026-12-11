#include <stdint.h>
#include "body.h"

static solid_fn solid_at;

/* Whether any tile in column tx, rows first to last, is solid. */
static uint8_t column_blocked(uint8_t tx, uint8_t first, uint8_t last) {
    for (;;) {
        if (solid_at(tx, first)) return 1;
        if (first == last) return 0;
        first++;
    }
}

static uint8_t row_blocked(uint8_t ty, uint8_t first, uint8_t last) {
    for (;;) {
        if (solid_at(first, ty)) return 1;
        if (first == last) return 0;
        first++;
    }
}

static uint8_t move_x(body_t *body) {
    uint16_t left, right;
    uint8_t top, bottom;
    body->x += body->vx;
    if (body->x < 0) {
        body->x = 0;
        body->vx = 0;
        return BODY_HIT_LEFT;
    }
    left = BODY_LEFT(body);
    right = left + body->w - 1;
    top = (uint8_t)(BODY_TOP(body) >> 3);
    bottom = (uint8_t)((BODY_TOP(body) + body->h - 1) >> 3);
    if (body->vx > 0 && column_blocked((uint8_t)(right >> 3), top, bottom)) {
        body->x = BODY_PX((right & ~7u) - body->w);
        body->vx = 0;
        return BODY_HIT_RIGHT;
    }
    if (body->vx < 0 && column_blocked((uint8_t)(left >> 3), top, bottom)) {
        body->x = BODY_PX((left | 7u) + 1);
        body->vx = 0;
        return BODY_HIT_LEFT;
    }
    return 0;
}

static uint8_t move_y(body_t *body) {
    uint16_t top, bottom;
    uint8_t left, right;
    body->y += body->vy;
    if (body->y < 0) {
        body->y = 0;
        body->vy = 0;
        return BODY_HIT_UP;
    }
    top = BODY_TOP(body);
    bottom = top + body->h - 1;
    left = (uint8_t)(BODY_LEFT(body) >> 3);
    right = (uint8_t)((BODY_LEFT(body) + body->w - 1) >> 3);
    if (body->vy > 0 && row_blocked((uint8_t)(bottom >> 3), left, right)) {
        body->y = BODY_PX((bottom & ~7u) - body->h);
        body->vy = 0;
        return BODY_HIT_DOWN;
    }
    if (body->vy < 0 && row_blocked((uint8_t)(top >> 3), left, right)) {
        body->y = BODY_PX((top | 7u) + 1);
        body->vy = 0;
        return BODY_HIT_UP;
    }
    return 0;
}

uint8_t body_move(body_t *body, solid_fn solid) {
    uint8_t hits = 0;
    solid_at = solid;
    if (body->vx) hits |= move_x(body);
    if (body->vy) hits |= move_y(body);
    return hits;
}

int16_t approach(int16_t value, int16_t target, int16_t step) {
    if (value < target) return value + step < target ? value + step : target;
    if (value > target) return value - step > target ? value - step : target;
    return value;
}
