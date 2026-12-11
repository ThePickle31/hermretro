#include <gb/gb.h>
#include <stdint.h>
#include <string.h>
#include "save.h"

/* Cartridge RAM is mapped at 0xA000-0xBFFF, 8 KiB a bank. A save here: the header, the data, a check sum. */
#define SRAM ((uint8_t *)0xA000)
#define HEADER 5

static const uint8_t magic[3] = {'S', 'A', 'V'};

static uint16_t check_sum(const uint8_t *bytes, uint8_t size) {
    uint16_t sum = 0x5A5A;
    while (size--) sum = (uint16_t)((sum << 1) | (sum >> 15)) ^ *bytes++;
    return sum;
}

static uint8_t valid(uint8_t size) {
    uint16_t stored;
    if (memcmp(SRAM, magic, 3) || SRAM[3] != SAVE_VERSION || SRAM[4] != size) return 0;
    stored = SRAM[HEADER + size] | (uint16_t)(SRAM[HEADER + size + 1] << 8);
    return stored == check_sum(SRAM + HEADER, size);
}

/* RAM is enabled only while it is read or written: a cartridge losing power with it enabled can lose the save. */
uint8_t save_load(void *data, uint8_t size) {
    uint8_t found;
    ENABLE_RAM;
    SWITCH_RAM(0);
    found = valid(size);
    if (found) memcpy(data, SRAM + HEADER, size);
    DISABLE_RAM;
    return found;
}

void save_store(const void *data, uint8_t size) {
    uint16_t sum = check_sum((const uint8_t *)data, size);
    ENABLE_RAM;
    SWITCH_RAM(0);
    SRAM[3] = 0; /* a save cut off from here on does not read as valid */
    memcpy(SRAM + HEADER, data, size);
    SRAM[HEADER + size] = (uint8_t)sum;
    SRAM[HEADER + size + 1] = (uint8_t)(sum >> 8);
    memcpy(SRAM, magic, 3);
    SRAM[4] = size;
    SRAM[3] = SAVE_VERSION;
    DISABLE_RAM;
}
