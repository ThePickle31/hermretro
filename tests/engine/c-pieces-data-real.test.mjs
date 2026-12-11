// The C skill's pieces for pictures, scrolling, banks, saves, sound and randomness, each copied into a game as the agent
// copies it, built by the real GBDK and played in the engine's emulator (PyBoy). A save is carried across two power-ons
// by PyBoy itself (tests/engine/pyboy-save-sessions.py): the engine's emulator boots every session without one.
// Skipped, saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { PNG } from "pngjs";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, harness, MISSING, pieces, pixel, tools } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's data pieces: skipped, ${MISSING}`, { skip: MISSING }, () => {});

/** Where the picture's pixels and the screen's differ: how many, and the first few. */
function differences(png, expected) {
  const found = [];
  for (let y = 0; y < 144; y += 1) {
    for (let x = 0; x < 160; x += 1) {
      const want = expected(x, y).join(",");
      const got = pixel(png, x, y).join(",");
      if (want !== got) found.push(`(${x}, ${y}) ${got} not ${want}`);
    }
  }
  return { count: found.length, first: found.slice(0, 5) };
}
const fivebit = (colour) => colour.slice(0, 3).map((channel) => channel >> 3);

const PALETTES = Array.from({ length: 6 }, (_, p) => [
  [255, 255, 255, 255],
  [255 - p * 30, 40 * p, 0, 255],
  [0, 100 + p * 20, 255 - p * 25, 255],
  [p * 10, 0, 40, 255],
]);
const PAINTED = (x, y) => PALETTES[((x >> 3) + (y >> 3) * 3) % 6][(x * (1 + ((x >> 3) % 3)) + y) % 4];
/** 256 different tiles, none a mirror of another (a corner mark only one way up), then repeats. */
const MANY = (x, y) => {
  const tile = ((y >> 3) * 20 + (x >> 3)) % 256;
  const [px, py] = [x & 7, y & 7];
  if (py === 0) return PALETTES[0][(tile >> px) & 1];
  return PALETTES[0][py === 7 && px === 0 ? 3 : 2];
};

for (const [name, draw, expectTiles] of [
  ["a picture in six palettes, banked", PAINTED, undefined],
  ["a picture of all 256 tiles", MANY, 256],
]) {
  test(`picture: ${name}, shown as drawn, the caller's bank put back`, { skip: MISSING }, async (t) => {
    const studio = await cStudio(t);
    await studio.write("assets/title.png", pngOf(160, 144, draw));
    const title = await studio.call("graphics_to_c", {
      sourcePath: "assets/title.png",
      outputPath: "src/title.c",
      kind: "background",
      banked: true,
    });
    if (expectTiles) assert.equal(title.tiles, expectTiles);
    await studio.writeAll({
      ...(await pieces("picture")),
      "src/main.c": harness({
        includes: ["picture.h", "title.h"],
        top: "uint8_t bank_after, title_bank;",
        setup: "title_bank = BANK(title); PICTURE_SHOW(title); bank_after = CURRENT_BANK;",
      }),
    });
    await studio.run(await studio.build());
    assert.deepEqual(differences(await studio.screen(), (x, y) => fivebit(draw(x, y))), { count: 0, first: [] });
    assert.equal(await studio.value("bank_after"), 1);
    assert.ok((await studio.value("title_bank")) >= 1, "the picture is in a switchable bank");
  });
}

const WORLD = { width: 64, height: 24 };
const COLOURS = [
  [31, 31, 31],
  [24, 8, 4],
  [4, 20, 8],
  [2, 4, 18],
  [30, 26, 4],
  [10, 2, 22],
  [2, 26, 28],
  [0, 0, 0],
];
const cell = (x, y) => (x * 3 + y * 5 + ((x * y) >> 2)) % 8;

test("scroll: a map larger than the screen follows the camera in every direction and stops at its edges", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const cells = Array.from({ length: WORLD.width * WORLD.height }, (_, i) => cell(i % WORLD.width, Math.floor(i / WORLD.width)));
  const rgb = ([r, g, b]) => `RGB(${r}, ${g}, ${b})`;
  await studio.writeAll({
    ...(await pieces("input", "scroll")),
    "src/world.c": [
      "#pragma bank 255",
      "#include <gb/gb.h>",
      "#include <stdint.h>",
      "BANKREF(world)",
      `const uint8_t world_map[] = {${cells.map((v) => v % 4).join(",")}};`,
      `const uint8_t world_attributes[] = {${cells.map((v) => v >> 2).join(",")}};`,
      "",
    ].join("\n"),
    "src/main.c": harness({
      includes: ["input.h", "scroll.h"],
      top: [
        "BANKREF_EXTERN(world)",
        "extern const uint8_t world_map[], world_attributes[];",
        "static const uint8_t solid[64] = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0, 0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,",
        "  0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF,0,0xFF, 0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF};",
        `static const palette_color_t colors[8] = {${COLOURS.map(rgb).join(", ")}};`,
        "int16_t camera_x, camera_y;",
        "uint16_t shown_x, shown_y;",
      ].join("\n"),
      setup: `set_bkg_data(0, 4, solid); set_bkg_palette(0, 2, colors); scroll_map(BANK(world), world_map, world_attributes, ${WORLD.width}, ${WORLD.height});`,
      loop: [
        "input_update();",
        "if (input_held & J_RIGHT) camera_x += 3;",
        "if (input_held & J_LEFT) camera_x -= 3;",
        "if (input_held & J_DOWN) camera_y += 2;",
        "if (input_held & J_UP) camera_y -= 2;",
        "scroll_to(camera_x, camera_y);",
        "camera_x = (int16_t)scroll_x; camera_y = (int16_t)scroll_y;",
        "shown_x = scroll_x; shown_y = scroll_y;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const shows = async (expected) => {
    await studio.step([], 2);
    const camera = [await studio.value("shown_x", 2), await studio.value("shown_y", 2)];
    assert.deepEqual(camera, expected);
    const result = differences(await studio.screen(), (x, y) => {
      const [wx, wy] = [camera[0] + x, camera[1] + y];
      return COLOURS[cell(wx >> 3, wy >> 3)];
    });
    assert.deepEqual(result, { count: 0, first: [] }, `the camera at ${camera}`);
  };
  await shows([0, 0]);
  await studio.step(["right"], 40);
  await shows([120, 0]);
  await studio.step(["down", "right"], 13);
  await shows([159, 26]);
  await studio.step(["down"], 40);
  await shows([159, 48]);
  await studio.step(["right"], 100);
  await shows([352, 48]);
  await studio.step(["left", "up"], 20);
  await shows([292, 8]);
  await studio.step(["left"], 200);
  await shows([0, 8]);
});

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
      top: "uint8_t walls0, walls1, tile_a, far_value, bank_after, levels_bank;\nuint8_t copied[20];",
      setup: [
        "levels_bank = BANK(levels);",
        "walls0 = level_count_tiles(0, 1);",
        "walls1 = level_count_tiles(1, 1);",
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
  const values = await Promise.all(
    ["walls0", "walls1", "tile_a", "far_value", "bank_after"].map((name) => studio.value(name)),
  );
  assert.deepEqual(values, [76, 82, 1, 0, 1]);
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

test("save: nothing on a new cartridge, kept across a power-off, refused after the version changes", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, { saveKiB: 8 });
  await studio.writeAll({ ...(await pieces("input", "save")), "src/main.c": SAVE_GAME });
  const build = await studio.build();
  assert.deepEqual([build.rom.cartridgeType, build.rom.ramSizeCode], [0x1b, 0x02]);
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

test("random: seeded by when start is pressed, the same press the same numbers, all within range", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "random")),
    "src/main.c": harness({
      includes: ["input.h", "random.h"],
      top: "uint8_t seeded;\nuint8_t rolls[16];",
      loop: [
        "uint8_t i;",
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
