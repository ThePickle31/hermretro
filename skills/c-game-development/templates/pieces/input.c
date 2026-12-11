#include <gb/gb.h>
#include "input.h"

uint8_t input_held;
uint8_t input_pressed;
uint8_t input_released;

void input_update(void) {
    uint8_t now = joypad();
    input_pressed = (uint8_t)(now & (uint8_t)~input_held);
    input_released = (uint8_t)(input_held & (uint8_t)~now);
    input_held = now;
}

void input_clear(void) {
    input_held = joypad();
    input_pressed = 0;
    input_released = 0;
}
