#ifndef RANDOM_H
#define RANDOM_H

#include <stdint.h>

/* The console starts the same way every time, so randomness comes from the player: how many frames passed before
   they pressed a button. Call random_tick() every frame of a screen that waits for them (the title), and
   random_seed() when they press. GBDK's rand() and randw() then give numbers. */
void random_tick(void);
void random_seed(void);

/* A number from 0 to below - 1, every value as likely as rand() allows. */
uint8_t random_below(uint8_t below);

#endif
