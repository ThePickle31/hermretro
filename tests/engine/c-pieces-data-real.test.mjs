// The C skill's pieces for banks, saves, sound and randomness, each copied into a game as the agent copies it, built by
// the real GBDK and played in the engine's emulator (PyBoy). A save is carried across two power-ons
// by PyBoy itself (tests/engine/pyboy-save-sessions.py): the engine's emulator boots every session without one.
// Skipped, saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { cStudio, harness, MISSING, pieces, tools } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's data pieces: skipped, ${MISSING}`, { skip: MISSING }, () => {});

test("banks: autobanked data and a BANKED function, read from bank 0, the ROM past 32 KiB", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const filler = ["one", "two", "three"].map(
    (name) => `#pragma bank 255\n#include <gb/gb.h>\n#include <stdint.h>\nBANKREF(filler_${name})\nconst uint8_t filler_${name}[12000] = {1};\n`,
  );
  await studio.writeAll({
    ...(await pieces("far", "levels")),
    "src/filler_one.c": filler[0],
    "src/filler_two.c": filler[1],
    "src/filler_three.c": filler[2],
    "src/main.c": harness({
      includes: ["far.h", "levels.h"],
      top: "uint16_t walls0, walls1, floor0, floor1;\nuint8_t tile_a, far_value, bank_after, levels_bank;\nuint8_t copied[20];",
      setup: [
        "levels_bank = BANK(levels);",
        "walls0 = level_count_tiles(0, 1);",
        "walls1 = level_count_tiles(1, 1);",
        "floor0 = level_count_tiles(0, 0);",
        "floor1 = level_count_tiles(1, 0);",
        "tile_a = level_tile(1, 10, 5);",
        "far_copy(copied, BANK(levels), &level_maps[0][20], 20);",
        "far_value = far_byte(BANK(levels), &level_maps[1][9 * LEVEL_WIDTH + 2]);",
        "bank_after = CURRENT_BANK;",
      ].join("\n"),
    }),
  });
  const build = await studio.build();
  assert.ok(build.rom.sizeBytes > 32768, `the ROM grew: ${build.rom.sizeBytes}`);
  await studio.run(build);
  const counts = await Promise.all(["walls0", "walls1", "floor0", "floor1"].map((name) => studio.value(name, 2)));
  assert.deepEqual(counts, [76, 82, 360 - 76, 360 - 82]);
  const values = await Promise.all(["tile_a", "far_value", "bank_after"].map((name) => studio.value(name)));
  assert.deepEqual(values, [1, 0, 1]);
  assert.ok((await studio.value("levels_bank")) >= 1);
  assert.deepEqual([...(await studio.bytes("copied", 20))], [1, ...Array(18).fill(0), 1]);
});

const SAVE_GAME = harness({
  includes: ["input.h", "save.h"],
  top: "typedef struct { uint16_t best; uint8_t plays; } progress_t;\nprogress_t progress;\nuint8_t loaded;",
  setup: "loaded = save_load(&progress, sizeof progress);\nif (!loaded) { progress.best = 0; progress.plays = 0; }",
  loop: [
    "input_update();",
    "if (input_pressed & J_A) { progress.best += 5; progress.plays++; save_store(&progress, sizeof progress); }",
    "if (input_pressed & J_B) loaded = save_load(&progress, sizeof progress);",
  ].join("\n"),
});
const SESSIONS = fileURLToPath(new URL("./pyboy-save-sessions.py", import.meta.url));

/** The ROM played in PyBoy with its save beside it, in `folder`: what `progress` and `loaded` hold each power-on. */
function powerOns(rom, folder, symbols, presses) {
  const done = spawnSync(tools.emulatorPython, ["-I", SESSIONS, rom, folder, symbols.progress, symbols.loaded, ...presses], {
    encoding: "utf8",
    timeout: 120000,
  });
  assert.equal(done.status, 0, done.stderr);
  return JSON.parse(done.stdout.trim().split("\n").at(-1));
}

for (const [saveKiB, ramSizeCode] of [
  [8, 0x02],
  [32, 0x03],
  [128, 0x04],
]) {
  test(`save: with saveKiB ${saveKiB}, nothing on a new cartridge, kept across a power-off, refused after the version changes, checked by name`, { skip: MISSING }, async (t) => {
    const studio = await cStudio(t, { saveKiB });
    await studio.writeAll({ ...(await pieces("input", "save")), "src/main.c": SAVE_GAME });
    const build = await studio.build();
    assert.deepEqual([build.rom.cartridgeType, build.rom.ramSizeCode], [0x1b, ramSizeCode]);
    await studio.run(build);
    const progress = async () => [...(await studio.bytes("progress", 3))];
    assert.deepEqual([await studio.value("loaded"), await progress()], [0, [0, 0, 0]]);
    for (let n = 0; n < 2; n += 1) {
      await studio.step(["a"], 2);
      await studio.step([], 2);
    }
    await studio.step(["b"], 2);
    await studio.step([], 2);
    assert.deepEqual([await studio.value("loaded"), await progress()], [1, [10, 0, 2]]);
    await studio.call("emulator_close");

    const symbols = Object.fromEntries(
      [...(await readFile(path.join(studio.root, "build/game.gbc.debug/game.noi"), "utf8")).matchAll(/^DEF _(progress|loaded) (0x[0-9A-F]+)$/gim)].map(
        ([, name, address]) => [name, address],
      ),
    );
    const folder = path.join(studio.root, "scratch");
    await studio.write("scratch/.keep", "");
    const rom = path.join(folder, "game.gbc");
    await copyFile(build.rom.path, rom);
    assert.deepEqual(powerOns(rom, folder, symbols, ["a", "a", "a"]), [
      { loaded: 0, progress: [15, 0, 3] },
      { loaded: 1, progress: [15, 0, 3] },
    ]);
    await studio.write("src/save.h", (await readFile(path.join(studio.root, "src/save.h"), "utf8")).replace("#define SAVE_VERSION 1", "#define SAVE_VERSION 2"));
    await copyFile((await studio.build()).rom.path, rom);
    assert.deepEqual(powerOns(rom, folder, symbols, []), [
      { loaded: 0, progress: [0, 0, 0] },
      { loaded: 0, progress: [0, 0, 0] },
    ]);
  });
}

/** The sound registers NR10 to NR52 as the emulator read them, and which channels it called active. */
async function heard(studio) {
  const audio = await studio.call("emulator_audio");
  return { registers: Buffer.from(audio.registers, "hex"), active: audio.channels.filter((c) => c.active).map((c) => c.channel), audio };
}

test("sound: a tune on all four channels, effects that take a channel and give it back, and silence", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "sound", "tune")),
    "src/main.c": harness({
      includes: ["input.h", "sound.h", "tune.h"],
      setup: "sound_init();",
      loop: [
        "input_update();",
        "if (input_pressed & J_START) music_play(tune);",
        "if (input_pressed & J_A) sfx_play(0, sfx_chime);",
        "if (input_pressed & J_B) sfx_play(3, sfx_thud);",
        "if (input_pressed & J_SELECT) music_stop();",
        "sound_update();",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const silent = await heard(studio);
  assert.deepEqual([silent.audio.power, silent.active], [true, []]);
  await studio.step(["start"], 2);
  const seen = new Set();
  const envelopes = { pulse1: new Set(), pulse2: new Set(), noise: new Set() };
  for (let frame = 0; frame < 96; frame += 4) {
    await studio.step([], 4);
    const { registers, active } = await heard(studio);
    active.forEach((channel) => seen.add(channel));
    envelopes.pulse1.add(registers[0x02]);
    envelopes.pulse2.add(registers[0x07]);
    envelopes.noise.add(registers[0x11]);
  }
  assert.deepEqual([...seen].sort(), ["noise", "pulse1", "pulse2", "wave"]);
  assert.deepEqual([[...envelopes.pulse1], [...envelopes.pulse2], [...envelopes.noise]], [[0x62], [0x93], [0xa1]]);
  await studio.step(["a", "b"], 2);
  const effects = (await heard(studio)).registers;
  assert.deepEqual([effects[0x02], effects[0x11]], [0xf1, 0xf3]);
  await studio.step([], 40);
  const after = (await heard(studio)).registers;
  assert.deepEqual([after[0x02], after[0x11]], [0x62, 0xa1], "the tune has its channels back");
  await studio.step(["select"], 2);
  await studio.step([], 4);
  assert.deepEqual((await heard(studio)).active, []);
});

test("sound: a tune that ends falls silent, and an effect inside a long note gives the channel back to that note", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "sound")),
    "src/main.c": harness({
      includes: ["input.h", "sound.h"],
      top: [
        "static const uint8_t pulse_once[] = {0xF0, NOTE_E4, 12, SOUND_END};",
        "static const uint8_t wave_once[] = {0x20, NOTE_C4, 12, SOUND_END};",
        "static const uint8_t held[] = {0xF0, NOTE_C4, 200, SOUND_LOOP};",
        "static const uint8_t blip[] = {0xF1, NOTE_C6, 6, SOUND_END};",
        "static const uint8_t *const once[4] = {0, pulse_once, wave_once, 0};",
        "static const uint8_t *const long_note[4] = {held, 0, 0, 0};",
      ].join("\n"),
      setup: "sound_init();",
      loop: [
        "input_update();",
        "if (input_pressed & J_START) music_play(once);",
        "if (input_pressed & J_SELECT) music_play(long_note);",
        "if (input_pressed & J_A) sfx_play(0, blip);",
        "sound_update();",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step(["start"], 2);
  await studio.step([], 4);
  assert.deepEqual((await heard(studio)).active, ["pulse2", "wave"]);
  await studio.step([], 20);
  const ended = await heard(studio);
  assert.deepEqual([ended.active, ended.registers[0x07], ended.registers[0x0a] & 0x80], [[], 0x00, 0]);

  await studio.step(["select"], 2);
  await studio.step([], 10);
  await studio.step(["a"], 2);
  assert.equal((await heard(studio)).registers[0x02], 0xf1);
  await studio.step([], 20);
  const back = await heard(studio);
  assert.deepEqual([back.active, back.registers[0x02]], [["pulse1"], 0xf0], "the long note sounds again");
});

test("random: seeded by when start is pressed, the same press the same numbers, all within range", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "random")),
    "src/main.c": harness({
      includes: ["input.h", "random.h"],
      top: "uint8_t seeded, i;\nuint8_t rolls[16];",
      loop: [
        "input_update();",
        "if (!seeded) {",
        "    random_tick();",
        "    if (input_pressed & J_START) {",
        "        random_seed();",
        "        for (i = 0; i < 16; i++) rolls[i] = random_below(6);",
        "        seeded = 1;",
        "    }",
        "}",
      ].join("\n"),
    }),
  });
  const build = await studio.build();
  const rollsAfter = async (frames) => {
    await studio.run(build);
    await studio.step([], frames);
    await studio.step(["start"], 2);
    await studio.step([], 2);
    return [...(await studio.bytes("rolls", 16))];
  };
  const early = await rollsAfter(30);
  const again = await rollsAfter(30);
  const later = await rollsAfter(47);
  assert.deepEqual(again, early);
  assert.notDeepEqual(later, early);
  for (const rolls of [early, later]) {
    assert.ok(rolls.every((roll) => roll < 6), JSON.stringify(rolls));
    assert.ok(new Set(rolls).size >= 3, JSON.stringify(rolls));
  }
});
