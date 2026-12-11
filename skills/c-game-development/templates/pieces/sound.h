#ifndef SOUND_H
#define SOUND_H

#include <stdint.h>

/* A frame-driven player for the four sound channels: 0 and 1 the pulse channels, 2 the wave channel, 3 noise.
   A sound is a list of bytes: first the channel's instrument (for a pulse or noise channel its NRx2 volume envelope:
   bits 7-4 the starting volume, bit 3 up or down, bits 2-0 the speed, 0 for none; for the wave channel its NR32
   output level, 0x20 full, 0x40 half, 0x60 quarter), then pairs of a note and the frames it lasts, then SOUND_LOOP
   to start again or SOUND_END to stop, which silences the channel. Note 0 is a rest; on the noise channel a note is
   one of the NOISE_ kinds. */
#define SOUND_REST 0
#define SOUND_LOOP 0xFE
#define SOUND_END 0xFF

#define NOISE_LOW 1
#define NOISE_MID 2
#define NOISE_HIGH 3

#define NOTE_C3 1
#define NOTE_CS3 2
#define NOTE_D3 3
#define NOTE_DS3 4
#define NOTE_E3 5
#define NOTE_F3 6
#define NOTE_FS3 7
#define NOTE_G3 8
#define NOTE_GS3 9
#define NOTE_A3 10
#define NOTE_AS3 11
#define NOTE_B3 12
#define NOTE_C4 13
#define NOTE_CS4 14
#define NOTE_D4 15
#define NOTE_DS4 16
#define NOTE_E4 17
#define NOTE_F4 18
#define NOTE_FS4 19
#define NOTE_G4 20
#define NOTE_GS4 21
#define NOTE_A4 22
#define NOTE_AS4 23
#define NOTE_B4 24
#define NOTE_C5 25
#define NOTE_CS5 26
#define NOTE_D5 27
#define NOTE_DS5 28
#define NOTE_E5 29
#define NOTE_F5 30
#define NOTE_FS5 31
#define NOTE_G5 32
#define NOTE_GS5 33
#define NOTE_A5 34
#define NOTE_AS5 35
#define NOTE_B5 36
#define NOTE_C6 37
#define NOTE_CS6 38
#define NOTE_D6 39
#define NOTE_DS6 40
#define NOTE_E6 41
#define NOTE_F6 42
#define NOTE_FS6 43
#define NOTE_G6 44
#define NOTE_GS6 45
#define NOTE_A6 46
#define NOTE_AS6 47
#define NOTE_B6 48
#define NOTE_C7 49
#define NOTE_CS7 50
#define NOTE_D7 51
#define NOTE_DS7 52
#define NOTE_E7 53
#define NOTE_F7 54
#define NOTE_FS7 55
#define NOTE_G7 56
#define NOTE_GS7 57
#define NOTE_A7 58
#define NOTE_AS7 59
#define NOTE_B7 60

/* Powers the sound hardware on, every channel to both speakers at full volume. */
void sound_init(void);

/* Plays a tune: one sound a channel, 0 for a channel left silent. */
void music_play(const uint8_t *const tracks[4]);
void music_stop(void);

/* Plays an effect on one channel; the tune's part on that channel is silent until the effect ends, then sounds again
   from where it is, partway through a note or not. */
void sfx_play(uint8_t channel, const uint8_t *effect);

/* Once a frame: starts each note when its time comes. */
void sound_update(void);

#endif
