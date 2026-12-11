#include <gb/gb.h>
#include <stdint.h>
#include <string.h>
#include "far.h"

/* No #pragma bank: bank 0 is always mapped, so these can switch the upper half of the ROM and come back. */
void far_copy(void *destination, uint8_t bank, const void *source, uint16_t length) {
    uint8_t caller = CURRENT_BANK;
    SWITCH_ROM(bank);
    memcpy(destination, source, length);
    SWITCH_ROM(caller);
}

uint8_t far_byte(uint8_t bank, const uint8_t *source) {
    uint8_t caller = CURRENT_BANK;
    uint8_t value;
    SWITCH_ROM(bank);
    value = *source;
    SWITCH_ROM(caller);
    return value;
}
