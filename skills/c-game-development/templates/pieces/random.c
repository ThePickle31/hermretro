#include <gb/gb.h>
#include <rand.h>
#include <stdint.h>
#include "random.h"

static uint16_t waited;
uint16_t random_seed_value;

void random_tick(void) {
    waited++;
}

/* DIV_REG counts 16384 times a second, so it adds the moment within the frame. */
void random_seed(void) {
    random_seed_value = (uint16_t)(waited ^ ((uint16_t)DIV_REG << 8));
    initrand(random_seed_value);
}

uint8_t random_below(uint8_t below) {
    return (uint8_t)(((uint16_t)rand() * below) >> 8);
}
