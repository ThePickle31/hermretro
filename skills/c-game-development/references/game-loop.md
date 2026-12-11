# The game loop: frames, input, states, movement

## One frame at a time

The screen is drawn about 59.7 times a second. A game is a loop that waits for the end of a frame with `vsync()`,
then reads the buttons once, updates the world, and changes what the next frame shows. Keep each frame's work
inside the frame: no waiting loops, no `delay()` in play. Timers and animations are counters the loop moves on.
Do whole-screen loading with the display off; while playing, write only what changed. On the colour hardware
`cpu_fast()` doubles the processor's speed for a game whose frames do not fit.

The sample game's loop, from [templates/game/src/main.c](../templates/game/src/main.c):

```c
    for (;;) {
        vsync();
        scroll_to(camera_x, 0);
        input_update();
        sound_update();
        frame_count++;
        if (fade_update() && pending != STATE_NONE) continue;
        if (pending != STATE_NONE) {
            enter(pending);
            pending = STATE_NONE;
            fade_in();
            continue;
        }
        update();
    }
```

## Input

`joypad()` returns the buttons held now (`J_A`, `J_B`, `J_START`, `J_SELECT`, `J_UP`, `J_DOWN`, `J_LEFT`,
`J_RIGHT`). Hold for movement and braking; a press, the edge from up to down, for anything that should happen once
(confirm, jump, pause, fire). Several buttons can be down at once: test each. From
[input.c](../templates/pieces/input.c):

```c
void input_update(void) {
    uint8_t now = joypad();
    input_pressed = (uint8_t)(now & (uint8_t)~input_held);
    input_released = (uint8_t)(input_held & (uint8_t)~now);
    input_held = now;
}
```

A button still down when the screen changes is not a new press on the next screen: `input_clear()` on every change.

## States

Name each screen or mode (a title, play, pause, a level's end, a loss, an ending) and give each an entry function
that sets up everything it shows. Starting a run resets everything a run owns: positions, speeds, timers, enemies,
counters, effects. Only what should carry over does (a high score, unlocked levels). From the frame loop piece,
[main.c](../templates/pieces/main.c):

```c
/* Everything a new run starts from. Anything a retry must not carry over is set here. */
static void new_round(void) {
    score = 0;
    round_frames = 0;
}

static void enter(uint8_t next) {
    if (next == STATE_PLAY && state != STATE_PAUSE) new_round();
    state = next;
    input_clear();
    /* draw what the new state shows here: a title, a pause sign, the result */
}
```

## Movement and collision

There is no floating point worth using: keep positions and speeds as integers in fractions of a pixel. The body
piece uses sixteenths (`BODY_SHIFT 4`), so a speed of 20 is 1.25 pixels a frame, and acceleration, drag and
braking are small steps of the speed (`approach`). Use signed 16-bit numbers for positions and speeds, work out the
largest value each can reach before choosing its type. Shift rather than divide by a power of two (`w >> 1`, not
`w / 2`): a byte is divided as a signed `int`, in more code, and SDCC warned (warning 110) on such a division in
the sample game.

Collision is against the world's tiles, not its pictures: a function says whether a tile column and row are solid,
and the body moves along x, stops flush with a wall, then along y. A body faster than a tile a frame could pass a
wall: the body piece moves a body by the speed it is given, so keep that within `BODY_MAX_SPEED` (8 pixels). The
sample game steers its spark this way:

```c
static uint8_t solid(uint8_t tx, uint8_t ty) {
    if (tx >= GARDEN_WIDTH || ty >= GARDEN_HEIGHT) return 1;
    return garden[ty * GARDEN_WIDTH + tx] != TILE_GRASS;
}
```

```c
    spark.vx = approach(spark.vx, target_x, target_x ? ACCELERATION : DRAG);
    spark.vy = approach(spark.vy, target_y, target_y ? ACCELERATION : DRAG);
    if (target_x) facing_left = target_x < 0;
    body_move(&spark, solid);
```

`body_move` returns the sides that hit a wall: `BODY_HIT_DOWN` is standing on the ground, for a game with gravity.
Things that touch without walls (a pickup, an enemy) are box overlaps: compare the edges.

## Randomness

The console starts the same way every time, so a game that calls `rand()` without a seed plays the same every
time. Seed it from the player: count frames while the title waits, and seed when they press. From
[random.c](../templates/pieces/random.c):

```c
/* DIV_REG counts 16384 times a second, so it adds the moment within the frame. */
void random_seed(void) {
    random_seed_value = (uint16_t)(waited ^ ((uint16_t)DIV_REG << 8));
    initrand(random_seed_value);
}
```

`rand()` gives 0 to 255 and `randw()` 0 to 65535 (`rand.h`); `random_below(n)` gives 0 to n - 1.
