# Banks and saves

## ROM banks

The processor sees 32 KiB of cartridge ROM at once: bank 0 at `0x0000`–`0x3FFF`, always there, and one switchable
bank at `0x4000`–`0x7FFF`. MBC5 chooses which of up to 512 banks of 16 KiB fills the second half.

- Every file without `#pragma bank 255`, with GBDK's own library, goes in bank 0: 16 KiB for the code and constants
  everything needs (the main loop, interrupt handlers, helpers that switch banks, data any bank reads).
- A file that starts with `#pragma bank 255` goes in a switchable bank the linker chooses (autobanking): big data
  (maps, pictures, text, tunes) and code used in one place. One such file holds at most 16 KiB.
- Start with everything in bank 0. When `_CODE` in the map grows towards 16 KiB, move data into banked files
  ([the map](building.md#the-map-and-the-symbols)); past it the build fails with `ROM_BANK_OVERFLOW`, `bank` 0.

`BANKREF(name)` in a banked file records which bank it went in; `BANKREF_EXTERN(name)` in its header lets any file
ask `BANK(name)` for that number. From [levels.c](../templates/pieces/levels.c):

```c
#pragma bank 255
/* Data and code in a switchable bank: the linker picks the bank (#pragma bank 255, autobanking). */
#include <gb/gb.h>
#include <stdint.h>
#include "levels.h"

BANKREF(levels)
```

## Reaching another bank

- **A `BANKED` function** can be called from anywhere: the call switches to its bank and back. Code in a banked
  file reads that file's own data directly, because while it runs its bank is the one mapped:

```c
/* Code in this bank reads its own data directly: while it runs, its bank is the one mapped. */
uint8_t level_tile(uint8_t level, uint8_t x, uint8_t y) BANKED {
    if (x >= LEVEL_WIDTH || y >= LEVEL_HEIGHT) return 1;
    return level_maps[level][y * LEVEL_WIDTH + x];
}
```

- **Data in another bank** is read by code in bank 0 that switches, reads and switches back. `SWITCH_ROM(bank)`
  maps a bank; `CURRENT_BANK` is the one mapped now. From [far.c](../templates/pieces/far.c):

```c
uint8_t far_byte(uint8_t bank, const uint8_t *source) {
    uint8_t caller = CURRENT_BANK;
    uint8_t value;
    SWITCH_ROM(bank);
    value = *source;
    SWITCH_ROM(caller);
    return value;
}
```

- Never call `SWITCH_ROM` from code in a switchable bank: it unmaps the code that is running. Call a bank 0 helper
  (`far_copy`, `far_byte`, a picture's `show_<name>`) instead.
- A pointer is an address, not a bank: a pointer to banked data, or to a `BANKED` function, means nothing unless
  that bank is mapped when it is used. Pass the bank beside it.
- `chromatic_graphics_to_c` with `banked: true` writes a `#pragma bank 255` file, and its `use` is such a helper:
  `show_<name>` (a sheet's `load_<name>` too), `NONBANKED`, which switches to the picture's bank and back to the
  caller's. Define it in a file without `#pragma bank`: in a banked file GBDK may move that file's `const` data
  into bank 0 ([art](art.md#from-a-picture-to-the-screen)).

## Saves

`gbdk.json`'s `saveKiB` gives the cartridge 8, 32 or 128 KiB of battery-backed RAM, at `0xA000`–`0xBFFF` 8 KiB at
a time (`SWITCH_RAM(n)` picks the bank). It is off until `ENABLE_RAM` and should be off again (`DISABLE_RAM`) as
soon as the save is written: a cartridge losing power with it on can lose the save.

A new cartridge's RAM holds anything, so a save needs a way to tell a real one: the save piece writes a mark, a
version, the size and a check sum, and `save_load` answers 0 unless all agree. Change `SAVE_VERSION` when what the
game saves changes shape. From [save.c](../templates/pieces/save.c):

```c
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
```

Save when something worth keeping happens (a level cleared, a record), not every frame. In the emulator,
every `chromatic_emulator_run` boot starts with no save on the cartridge: a save written and loaded again in one session can
be checked there, but not one surviving the power going off. Say so when reporting a save. The player beside the
chat keeps the game's save between sessions, as a Chromatic does: that is where the person can try one surviving.

Check a save through the game's own copy of it in work RAM: the variables `save_load` filled and `save_store` was
given, and the answer `save_load` gave, kept in a variable, each read by name (`chromatic_emulator_inspect` with
`symbol`). That works with any `saveKiB`. The save piece writes cartridge RAM by address, so nothing there has a
name. A variable a game places in cartridge RAM itself (`__at (0xA010) uint8_t kept;`) is read by name only with
`saveKiB: 8` and on a frame while the game has the RAM enabled: otherwise `SYMBOL_NOT_READABLE` (with 32 or 128
KiB, the name does not say which bank holds it).
