#include <stdint.h>
#include "sound.h"
#include "tune.h"

/* 12 frames an eighth note, so 96 a bar: about 150 beats a minute. */
static const uint8_t arpeggio[] = {
    0x62,
    NOTE_A4, 12, NOTE_C5, 12, NOTE_E5, 12, NOTE_C5, 12, NOTE_A4, 12, NOTE_C5, 12, NOTE_E5, 12, NOTE_C5, 12,
    NOTE_F4, 12, NOTE_A4, 12, NOTE_C5, 12, NOTE_A4, 12, NOTE_F4, 12, NOTE_A4, 12, NOTE_C5, 12, NOTE_A4, 12,
    NOTE_D4, 12, NOTE_F4, 12, NOTE_A4, 12, NOTE_F4, 12, NOTE_E4, 12, NOTE_GS4, 12, NOTE_B4, 12, NOTE_GS4, 12,
    NOTE_A4, 12, NOTE_C5, 12, NOTE_E5, 12, NOTE_C5, 12, NOTE_A4, 12, NOTE_C5, 12, NOTE_E5, 12, NOTE_C5, 12,
    SOUND_LOOP,
};

static const uint8_t lead[] = {
    0x93,
    NOTE_E5, 12, NOTE_A5, 12, NOTE_G5, 12, NOTE_E5, 12, NOTE_D5, 24, NOTE_C5, 12, NOTE_D5, 12,
    NOTE_E5, 12, NOTE_G5, 12, NOTE_A5, 24, SOUND_REST, 24, NOTE_G5, 12, NOTE_E5, 12,
    NOTE_D5, 12, NOTE_C5, 12, NOTE_A4, 24, NOTE_C5, 12, NOTE_D5, 12, NOTE_E5, 24,
    NOTE_C5, 12, NOTE_B4, 12, NOTE_A4, 48, SOUND_REST, 24,
    SOUND_LOOP,
};

static const uint8_t bass[] = {
    0x20,
    NOTE_A3, 24, NOTE_A3, 24, NOTE_A3, 24, NOTE_A3, 24,
    NOTE_F3, 24, NOTE_F3, 24, NOTE_F3, 24, NOTE_F3, 24,
    NOTE_D3, 24, NOTE_D3, 24, NOTE_E3, 24, NOTE_E3, 24,
    NOTE_A3, 24, NOTE_A3, 24, NOTE_E3, 24, NOTE_A3, 24,
    SOUND_LOOP,
};

static const uint8_t drums[] = {
    0xA1,
    NOISE_LOW, 24, NOISE_HIGH, 12, NOISE_HIGH, 12, NOISE_MID, 24, NOISE_HIGH, 12, NOISE_HIGH, 12,
    SOUND_LOOP,
};

const uint8_t *const tune[4] = {arpeggio, lead, bass, drums};

const uint8_t sfx_chime[] = {0xF1, NOTE_C6, 3, NOTE_E6, 3, NOTE_G6, 3, NOTE_C7, 8, SOUND_END};
const uint8_t sfx_thud[] = {0xF3, NOISE_LOW, 20, SOUND_END};
