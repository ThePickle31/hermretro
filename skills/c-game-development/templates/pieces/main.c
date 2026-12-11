/* A game's frame loop and its states: a title, play, a pause and an ending, with a fresh run on every retry.
   The play state here only counts presses of A until time runs out: put the game in its place. */
#include <gb/gb.h>
#include <stdint.h>
#include "input.h"

#define ROUND_FRAMES 600 /* ten seconds: the hardware draws about 59.7 frames a second */

enum { STATE_TITLE, STATE_PLAY, STATE_PAUSE, STATE_OVER };

uint8_t state;
uint16_t score;
uint16_t round_frames;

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

static void play(void) {
    if (input_pressed & J_START) {
        enter(STATE_PAUSE);
        return;
    }
    if (input_pressed & J_A) score++;
    if (++round_frames == ROUND_FRAMES) enter(STATE_OVER);
}

void main(void) {
    DISPLAY_OFF;
    /* load tiles, palettes and the first screen here, while the display is off */
    SHOW_BKG;
    SHOW_SPRITES;
    DISPLAY_ON;
    enter(STATE_TITLE);
    for (;;) {
        vsync();
        input_update();
        switch (state) {
        case STATE_TITLE:
            if (input_pressed & J_START) enter(STATE_PLAY);
            break;
        case STATE_PLAY:
            play();
            break;
        case STATE_PAUSE:
            if (input_pressed & J_START) enter(STATE_PLAY);
            break;
        case STATE_OVER:
            if (input_pressed & (J_A | J_START)) enter(STATE_PLAY);
            break;
        }
    }
}
