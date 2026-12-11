#ifndef SAVE_H
#define SAVE_H

#include <stdint.h>

/* The cartridge's battery-backed RAM, which gbdk.json's saveKiB asks for (8, 32 or 128; 0 has none).
   Change SAVE_VERSION whenever what the game saves changes shape: an older save then reads as no save. */
#define SAVE_VERSION 1

/* 1, with data filled from the last save_store; 0 when there is none to trust (a new cartridge, another version or
   a save cut off half written), data untouched: start from your defaults. */
uint8_t save_load(void *data, uint8_t size);

void save_store(const void *data, uint8_t size);

#endif
