# Verify the exact ROM

Treat the exact ROM you compiled from game project source as homebrew; no extra
provenance check is needed unless it is a known third-party commercial game.
Refuse clearly third-party commercial games even if the user owns or modifies a
copy. A game the user or their team made is eligible even if sold. For other
supplied ROMs of unknown origin, try to boot the exact inspected file in the
[local emulator](../../game-development/references/emulator-playtesting.md) and use any credible
evidence already available that identifies that file. If eligibility remains
unclear, do not flash; ask only for the missing evidence. See the [flash guide](chromatic-device-testing.md#flash-the-exact-inspected-rom)
for evidence examples and refusal wording.

A game hermretro installed from a link carries its own evidence. The user installs it on a
Chromatic from the Games page themselves, with hermretro's own confirm dialog and no chat, and
only a ROM that matches its author's published checksum or a build here of its source. When
the user asks you to flash it from a chat instead, `chromatic_game_info` and the game's install
record say where it came from. Installed without its source, its author published that SHA-256 as
`romSha256` in `game.json` and hermretro checked the ROM against it on install: when
`chromatic_rom_inspect` returns that same SHA-256, that is a creator-published checksum
matching the file, even if other files of the game changed since. When the inspected SHA-256
differs, that evidence no longer applies: do not flash, and tell the user to update the game.
Installed with its source, a build here counts only for the ROM its one allowed build made from
the commit installed; that ROM is homebrew you built. A copy the user kept of an edited install (a
remix) has no install record: treat its ROM like any other supplied ROM. Without proof, ask for
the missing evidence as for any other ROM. Either way, still refuse a
known third-party commercial game.
