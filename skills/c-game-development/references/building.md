# Building a game written in C

`chromatic_rom_build {}` is the whole build. It copies `gbdk.json` (by the name it has), `src/` and `assets/` into
a folder under `build/`, compiles each `.c` and `.s` under the copy's `src/` with GBDK 4.5.0's `lcc` (`-Isrc`, so
`#include "body.h"` finds `src/body.h`), links them once, checks the ROM as a cartridge, and only then replaces
`build/game.gbc` and `build/game.gbc.debug/`. A failed build replaces nothing: the last good ROM stays.

## What the build sets

The flags are the build's own; `gbdk.json` is how you choose.

| `gbdk.json` | The cartridge |
| --- | --- |
| `name` | its header title: upper-case letters, digits and spaces, at most 15 (`"Glimmer Hedge"` is `GLIMMER HEDGE`) |
| `colorMode: "gbc-only"` | header `0x143` = `0xC0`: runs only on a Game Boy Color, as a Chromatic is |
| `colorMode: "gbc"` | `0x80`: the original Game Boy starts it too, without colour hardware: the game must draw in its four shades there (`chromatic_emulator_run` with `"cgb": false` plays it so) |
| `saveKiB: 0` | cartridge type `0x147` = `0x19`, MBC5 without RAM; RAM size `0x149` = `0x00` |
| `saveKiB: 8`, `32`, `128` | type `0x1B`, MBC5 with battery-backed RAM; RAM size `0x02`, `0x03`, `0x04` (1, 4 or 16 banks of 8 KiB) |

The ROM's size is whatever the linker placed: 32 KiB while everything fits in banks 0 and 1, then doubling as
autobanking fills more banks of 16 KiB (MBC5 reaches 8 MiB). Each source is compiled on its own, then all are
linked with `-autobank`: a file starting `#pragma bank 255` goes in whichever switchable bank has room
([banks](banks-and-saves.md)). There is no Makefile, no `GBDK_HOME`, no `-Wm-yo4` and no header to fix by hand.

## Reading the result

- `success` and `rom` (`path`, `sizeBytes`, `sha256`, the header read back). `chromatic_rom_inspect
  {"romPath": "build/game.gbc"}` reads the same header later.
- `diagnostics`: errors first, then warnings, each with `code`, `message` and `suggestedAction`, saying what to do.
  A compile error has `resourcePath` and `line` (`src/main.c`, 9), in any of the game's files; every source is
  compiled even after one fails.
  `diagnostics` holds at most 16 (`diagnosticsTruncated` then true); the rest, and warnings from GBDK's own headers,
  are in the log at `logPath`.
- `COMPILER_WARNING`: a warning in any of the game's files, with its file and line
  (`src/main.c:2: warning 158: overflow in implicit constant conversion`). It never fails the build, but most
  warnings are a bug.
- A link that fails says why: `UNDEFINED_SYMBOL` (a declared function with no body, or a `.c` file left out of
  `src/`) or `SYMBOL_DEFINED_TWICE`, each with its `symbol` as the linker spells it (`_later` for C's `later`);
  `BANKED_FILE_TOO_LARGE`, the banked file that holds more than one bank's 16 KiB (split its data across files);
  `ROM_OUT_OF_BANKS`.
- `ROM_BANK_OVERFLOW` (its `bank`; 0 is the fixed bank, which holds every file without `#pragma bank`) and
  `WORK_RAM_OVERFLOW` (the game's variables past `0xDFEE`: the stack starts at `0xE000` and grows down) fail the
  build, saying by how many bytes. A variable placed by address (`__at`) in work RAM must have its last byte at `0xDFED` or below: one that
  reaches the stack's room fails with `WORK_RAM_OVERFLOW`, naming it and the bytes it takes. How deep the game's own calls take the stack below that is not
  checked: keep `_DATA` in [the map](#the-map-and-the-symbols) clear of it.
- `BUILD_FAILED`: a failure none of these explains; the line that matters is in `stdout` or `stderr`.
- `stdout` and `stderr`: the compiler's and the linker's output, only `stdout`'s last lines when the build succeeded
  (both whole at `logPath`).

## What it refuses

Each refusal says what to do; none limits what the game may be.

| Refusal | Why | What to do |
| --- | --- | --- |
| `C_SOURCE_OUTSIDE_GAME` | a source `#include`s or `INCBIN`s a file outside the game (by an absolute path, say) | copy the file into `src/` or `assets/` and include it from there |
| `INVALID_C_SOURCES` "… is a link", "… is not a regular file or folder" | the build reads regular files only | replace the link or the pipe with the file itself |
| `INVALID_C_SOURCES`, no `.c` or `.s` | `src/` holds no source | write `src/main.c` |
| `INVALID_C_SOURCES`, a limit | more than 5000 files, one above 20 MB, or 50 MB in all | big data belongs in fewer, smaller files |
| `INVALID_C_SETTINGS` | `gbdk.json` is not JSON, or a key has a value it cannot take | the four keys above, with those values |
| `INVALID_INPUT` | `colorMode` or `captureDebugArtifacts` passed to the build | set the colour in `gbdk.json`; call `chromatic_rom_build {}` |
| `ROM_PATH` | an `outputPath` other than `build/game.gbc`, or a `projectPath` other than the game's own: every build writes the game's one ROM | call `chromatic_rom_build {}` |
| `CARTRIDGE_CHECK_FAILED` | the linked ROM's header or checksums are wrong | nothing was replaced; read the log at `logPath` |
| `TOOLCHAIN_UNAVAILABLE` | GBDK is not installed | `chromatic_toolchain_prepare`, as the [setup skill](../../setup/SKILL.md) says |

Hidden files, `__pycache__`, `.bak` and `.new` files are left out of the copy without a word. The compilers'
output is kept up to 8 MiB; past that the build stops and says `outputTruncated`.

## The map and the symbols

`build/game.gbc.debug/` belongs to the last good build: `game.map` (where the linker put every area and symbol),
`game.noi` and `game.sym` (every symbol's address) and `build.json` (the ROM's SHA-256 they belong to). Read them
with `read_file`. In `game.map`:

- `_CODE   00000200 000023C0 = 9152. bytes` is bank 0's code and constant data; `_HOME`, `_INITIALIZER`,
  `_GSINIT` and `_GSFINAL` follow it. Where the last of them ends is how much of bank 0, up to `0x4000`, is used.
- `_CODE_1  00014000 000003BF = 959. bytes` is bank 1: an address's bank is the digits above its low 16 bits.
- `00000001  ___bank_garden` is the bank `BANK(garden)` gives.
- `_DATA   0000C0A0 0000073F = 1855. bytes` is the game's variables in work RAM (`0xC000`–`0xDFFF`, 8 KiB).
