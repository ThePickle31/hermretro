#ifndef BODY_H
#define BODY_H

#include <stdint.h>

/* Positions and speeds in sixteenths of a pixel: fine enough for gentle acceleration, no floating point. */
#define BODY_SHIFT 4
#define BODY_PX(pixels) ((int16_t)((pixels) * (1 << BODY_SHIFT)))
#define BODY_MAX_SPEED BODY_PX(8) /* a tile a frame: any faster and a body can pass through a wall */

#define BODY_HIT_LEFT 1
#define BODY_HIT_RIGHT 2
#define BODY_HIT_UP 4
#define BODY_HIT_DOWN 8

/* The world is at most 255 tiles (2040 pixels) a side, with solid() answering 1 past it: a position there plus a step
   of BODY_MAX_SPEED still fits in an int16_t. */
typedef struct {
    int16_t x, y;   /* the box's top-left corner in the world, never negative */
    int16_t vx, vy; /* movement each frame, kept by the caller within -BODY_MAX_SPEED to BODY_MAX_SPEED */
    uint8_t w, h;   /* the box in pixels */
} body_t;

/* Whether the world's tile at column tx, row ty stops a body. Answer 1 outside the map, so its edge is a wall. */
typedef uint8_t (*solid_fn)(uint8_t tx, uint8_t ty);

/* Moves the body by its speed, along x and then along y, stopping it flush against any solid tile.
   Returns the BODY_HIT_ sides that touched a wall this frame (BODY_HIT_DOWN: standing on the ground). */
uint8_t body_move(body_t *body, solid_fn solid);

/* The pixel the box's top-left corner is on. */
#define BODY_LEFT(body) ((uint16_t)(body)->x >> BODY_SHIFT)
#define BODY_TOP(body) ((uint16_t)(body)->y >> BODY_SHIFT)

/* value moved toward target by at most step: acceleration, drag, braking. */
int16_t approach(int16_t value, int16_t target, int16_t step);

#endif
