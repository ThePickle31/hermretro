# Sound

The Game Boy has four sound channels, written through registers `NR10_REG` to `NR52_REG` and the wave RAM
`AUD3WAVE` (`gb/hardware.h`):

| Channel | Registers | What it plays |
| --- | --- | --- |
| 0, pulse 1 | `NR10`–`NR14` | a square wave of 12.5, 25, 50 or 75% duty, with a pitch sweep |
| 1, pulse 2 | `NR21`–`NR24` | the same, no sweep |
| 2, wave | `NR30`–`NR34` | 32 four-bit samples of your own, at full, half or quarter volume |
| 3, noise | `NR41`–`NR44` | noise from high hiss to low rumble: drums, hits, explosions |

- `NR52_REG = 0x80` powers the sound on, and comes before every other sound register. `NR50_REG` is the
  master volume, `NR51_REG` which channel goes to which speaker.
- A pulse channel's tone is 131072 / (2048 − period) hertz, the period's low 8 bits in `NRx3` and high 3 in `NRx4`;
  the wave channel's is half that. Writing bit 7 of `NRx4` starts the note.
- `NRx2` is a pulse or noise channel's volume envelope: bits 7–4 the start volume, bit 3 up or down, bits 2–0 the
  speed (0 holds it). A value whose top five bits are 0 turns the channel off.

## The sound piece

[sound.c](../templates/pieces/sound.c) is a small player driven by the frame loop: `sound_update()` once a frame
starts each note when its time comes. A sound is a list of bytes: the channel's instrument (its `NRx2` envelope, or
for the wave channel its `NR32` level), then pairs of a note and how many frames it lasts, then `SOUND_LOOP` or
`SOUND_END`, which silences the channel. A tune is one sound a channel; an effect takes one channel over until it
ends, and the tune's part there comes back at once, partway through its note. From
[tune.c](../templates/pieces/tune.c), the example tune's drums and two effects:

```c
static const uint8_t drums[] = {
    0xA1,
    NOISE_LOW, 24, NOISE_HIGH, 12, NOISE_HIGH, 12, NOISE_MID, 24, NOISE_HIGH, 12, NOISE_HIGH, 12,
    SOUND_LOOP,
};
```

```c
const uint8_t sfx_chime[] = {0xF1, NOTE_C6, 3, NOTE_E6, 3, NOTE_G6, 3, NOTE_C7, 8, SOUND_END};
const uint8_t sfx_thud[] = {0xF3, NOISE_LOW, 20, SOUND_END};
```

Notes run from `NOTE_C3` to `NOTE_B7` (`NOTE_CS4` is C sharp); at 12 frames an eighth note a bar is 96 frames,
about 150 beats a minute. Write the game's own tunes and effects: a short sound for an accepted press, a different
one for a hit or a win, music that fits the game. Change the duty (`NR11_REG`, `NR21_REG`), the wave's shape or the
noise kinds in `sound.c` for other timbres.

`music_play(tune)` starts a tune, `music_stop()` silences it, `sfx_play(channel, effect)` plays an effect. The
player reads its sounds every frame, so keep them in bank 0, or give the player banked sounds through `far_copy`
into RAM.

## Checking it

`chromatic_emulator_audio {}` reads the registers on the current frame: whether sound is on and, for each channel,
whether it is playing, panned and at what volume. Step a few frames after a sound should start, read it, and step
past its end to see it stop. The registers that hold a note's period cannot be read back (they read `0xFF`), so
what the reading proves is that a channel started, with which envelope, not its pitch.
