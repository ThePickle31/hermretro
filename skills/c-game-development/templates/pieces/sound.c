#include <gb/gb.h>
#include <stdint.h>
#include "sound.h"

/* A pulse channel's period for each note from C3 to B7: the tone is 131072 / (2048 - period) hertz. */
static const uint16_t note_periods[60] = {
    1046, 1102, 1155, 1205, 1253, 1297, 1339, 1379, 1417, 1452, 1486, 1517,
    1547, 1575, 1602, 1627, 1650, 1673, 1694, 1714, 1732, 1750, 1767, 1783,
    1798, 1812, 1825, 1837, 1849, 1860, 1871, 1881, 1890, 1899, 1907, 1915,
    1923, 1930, 1936, 1943, 1949, 1954, 1959, 1964, 1969, 1974, 1978, 1982,
    1985, 1989, 1992, 1995, 1998, 2001, 2004, 2006, 2009, 2011, 2013, 2015,
};

/* The noise channel's NR43 for each kind: bits 7-4 the clock shift (higher is lower), bits 2-0 the divider. */
static const uint8_t noise_kinds[3] = {0x71, 0x45, 0x11};

/* The wave channel plays 32 four-bit samples: here a soft triangle. */
static const uint8_t wave_shape[16] = {
    0x01, 0x23, 0x45, 0x67, 0x89, 0xAB, 0xCD, 0xEF, 0xFE, 0xDC, 0xBA, 0x98, 0x76, 0x54, 0x32, 0x10,
};

typedef struct {
    const uint8_t *start; /* the sound's first byte, its instrument */
    const uint8_t *at;    /* the next note, or 0 when nothing plays */
    uint8_t note;         /* the note sounding now */
    uint8_t left;         /* frames left of it */
} voice_t;

static voice_t music[4];
static voice_t effects[4];

static void silence(uint8_t channel) {
    switch (channel) {
    case 0: NR12_REG = 0; break; /* a volume envelope of 0 turns the channel off */
    case 1: NR22_REG = 0; break;
    case 2: NR30_REG = 0; break;
    case 3: NR42_REG = 0; break;
    }
}

/* Writing bit 7 of a channel's last register (NRx4) starts its note. */
static void play_note(uint8_t channel, uint8_t instrument, uint8_t note) {
    uint16_t period;
    if (note == SOUND_REST) {
        silence(channel);
        return;
    }
    period = note_periods[note - 1];
    switch (channel) {
    case 0:
        NR10_REG = 0x00;
        NR11_REG = 0x80; /* a square wave: 50% duty */
        NR12_REG = instrument;
        NR13_REG = (uint8_t)period;
        NR14_REG = 0x80 | (uint8_t)(period >> 8);
        break;
    case 1:
        NR21_REG = 0x40; /* a thinner tone: 25% duty */
        NR22_REG = instrument;
        NR23_REG = (uint8_t)period;
        NR24_REG = 0x80 | (uint8_t)(period >> 8);
        break;
    case 2:
        period = 2048 - ((2048 - period) >> 1); /* the wave channel runs at half the pulse channels' rate */
        NR30_REG = 0x80;
        NR32_REG = instrument;
        NR33_REG = (uint8_t)period;
        NR34_REG = 0x80 | (uint8_t)(period >> 8);
        break;
    case 3:
        NR42_REG = instrument;
        NR43_REG = noise_kinds[note - 1];
        NR44_REG = 0x80;
        break;
    }
}

static void begin(voice_t *voice, const uint8_t *sound) {
    voice->start = sound;
    voice->at = sound ? sound + 1 : 0;
    voice->left = 0;
}

/* Advances a voice a frame: 1 while it plays. heard is 0 while an effect holds its channel. A note started here has
   no length of its own and sounds until it is stopped, so a sound's end silences its channel. */
static uint8_t advance(voice_t *voice, uint8_t channel, uint8_t heard) {
    if (!voice->at) return 0;
    if (voice->left && --voice->left) return 1;
    if (*voice->at == SOUND_LOOP) voice->at = voice->start + 1;
    if (*voice->at == SOUND_END) {
        voice->at = 0;
        if (heard) silence(channel);
        return 0;
    }
    voice->note = voice->at[0];
    if (heard) play_note(channel, *voice->start, voice->note);
    voice->left = voice->at[1];
    voice->at += 2;
    return 1;
}

void sound_init(void) {
    uint8_t i;
    NR52_REG = 0x80; /* power first: the other registers ignore writes while it is off */
    NR50_REG = 0x77;
    NR51_REG = 0xFF;
    NR30_REG = 0x00; /* wave memory is written with the wave channel off */
    for (i = 0; i < 16; i++) AUD3WAVE[i] = wave_shape[i];
    for (i = 0; i < 4; i++) {
        begin(&music[i], 0);
        begin(&effects[i], 0);
    }
}

void music_play(const uint8_t *const tracks[4]) {
    uint8_t i;
    for (i = 0; i < 4; i++) {
        begin(&music[i], tracks[i]);
        if (!effects[i].at) silence(i);
    }
}

void music_stop(void) {
    uint8_t i;
    for (i = 0; i < 4; i++) {
        begin(&music[i], 0);
        if (!effects[i].at) silence(i);
    }
}

void sfx_play(uint8_t channel, const uint8_t *effect) {
    begin(&effects[channel], effect);
}

void sound_update(void) {
    uint8_t i;
    for (i = 0; i < 4; i++) {
        /* An effect that ends gives its channel back to the tune's note, partway through as it is. */
        if (effects[i].at && !advance(&effects[i], i, 1) && music[i].left) {
            play_note(i, *music[i].start, music[i].note);
        }
        advance(&music[i], i, !effects[i].at);
    }
}
