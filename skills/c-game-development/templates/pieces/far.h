#ifndef FAR_H
#define FAR_H

#include <stdint.h>

/* Reading data that sits in another ROM bank, from anywhere, the caller's bank put back after. */
void far_copy(void *destination, uint8_t bank, const void *source, uint16_t length);
uint8_t far_byte(uint8_t bank, const uint8_t *source);

#endif
