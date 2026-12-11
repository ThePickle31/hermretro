#ifndef TUNE_H
#define TUNE_H

#include <stdint.h>

/* An example tune for sound.c, four bars in A minor that loop, and two effects: replace them with the game's own. */
extern const uint8_t *const tune[4];
extern const uint8_t sfx_chime[];   /* for channel 0 */
extern const uint8_t sfx_thud[];    /* for channel 3 */

#endif
