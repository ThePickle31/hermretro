// graphics_to_c's `use`, compiled by the real GBDK into a game that runs it from the fixed bank and from a banked
// function, and played in the engine's emulator (PyBoy): the hardware map it draws is read back. Both from the
// toolchain GB_STUDIO_TOOLCHAIN_ROOT names. Skipped, saying so, without one: the fast checks skip it, and the acceptance
// check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-picture-real.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { builtFiles, cMain, cStudio, pngOf, shown } from "./c-game-fixture.mjs";

const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.gbdkAssetConverter) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (MISSING) test(`graphics_to_c's use with the real toolchain: skipped, ${MISSING}`, { skip: MISSING }, () => {});

const PALETTES = [
  [[255, 255, 255, 255], [170, 170, 170, 255], [85, 85, 85, 255], [0, 0, 0, 255]],
  [[255, 255, 200, 255], [255, 0, 0, 255], [0, 0, 255, 255], [0, 40, 0, 255]],
];
/** `width` by `height` tiles, each telling its column and row apart (as far as 256 tiles allow) in one of two
 * palettes by where it is. */
function picture(width, height) {
  const [columns, rows] = width > 32 ? [width, 4] : [4, height];
  return pngOf(width * 8, height * 8, (x, y) => {
    const [column, row, px, py] = [(x >> 3) % columns, (y >> 3) % rows, x & 7, y & 7];
    const palette = PALETTES[((x >> 3) + (y >> 3)) % 2];
    if (px < 3 && py === 0) return palette[(column >> (2 * px)) & 3];
    if (px < 3 && py === 1) return palette[(row >> (2 * px)) & 3];
    return palette[0];
  });
}

const HEADERS = "#include <gb/gb.h>\n#include <gb/cgb.h>\n#include <stdint.h>\n";

/** The game's sources: the picture drawn by `use` from main in the fixed bank, or from a BANKED function in a file of
 * its own whose bank is full enough to hold no picture. Either sets `total` after drawing, from its own bank's data
 * when banked, so a caller left in the wrong bank never sets it. A banked picture's function is defined in main.c,
 * a file without #pragma bank, and declared where banked code calls it. */
function sources(name, made, fromBanked) {
  const call = made.banked ? `show_${name}();` : made.use;
  const defined = made.banked ? `${made.use}\n` : "";
  const declared = made.banked ? `void show_${name}(void);\n` : "";
  const bankOf = made.banked ? `BANK(${name})` : "0";
  if (!fromBanked) {
    return {
      "src/main.c": `${HEADERS}${made.include}\n${defined}volatile uint8_t total, picture_bank;\nvoid main(void) { DISPLAY_OFF; picture_bank = ${bankOf}; ${call} total = 42; SHOW_BKG; DISPLAY_ON; for (;;) vsync(); }\n`,
    };
  }
  return {
    "src/caller.c": `#pragma bank 255\n${HEADERS}${made.include}\nBANKREF(filler)\nconst uint8_t filler[15500] = { 1, 42, 3 };\n${declared}extern volatile uint8_t total;\nvoid draw(void) BANKED { ${call} total = filler[1]; }\n`,
    "src/main.c": `${HEADERS}${made.include}\n${defined}BANKREF_EXTERN(filler)\nvoid draw(void) BANKED;\nvolatile uint8_t total, picture_bank, caller_bank;\nvoid main(void) { DISPLAY_OFF; picture_bank = ${bankOf}; caller_bank = BANK(filler); draw(); SHOW_BKG; DISPLAY_ON; for (;;) vsync(); }\n`,
  };
}

/** The bytes of `symbol`'s array in the C png2asset wrote. */
function array(text, symbol) {
  const body = new RegExp(`\\b${symbol}\\[\\d*\\]\\s*=\\s*\\{([^}]*)\\}`).exec(text)[1];
  return [...body.matchAll(/0x([0-9a-f]+)|\b(\d+)\b/gi)].map((match) => (match[1] ? Number.parseInt(match[1], 16) : Number(match[2])));
}

/** Where the hardware's map (VRAM bank 0) or its attributes (bank 1) differ from the picture's top-left 32 by 32. */
async function mapDifferences(studio, made, name) {
  const text = await readFile(path.join(studio.root, made.files[0]), "utf8");
  const found = [];
  for (const [bank, symbol] of [
    [0, `${name}_map`],
    [1, `${name}_map_attributes`],
  ]) {
    const expected = array(text, symbol);
    const read = await studio.call("emulator_inspect", { view: "vram", region: "vram", bank, offset: 0x1800, length: 1024 });
    const held = Buffer.from(read.hex, "hex");
    for (let row = 0; row < Math.min(made.mapHeight, 32); row += 1) {
      for (let column = 0; column < Math.min(made.mapWidth, 32); column += 1) {
        const [want, got] = [expected[row * made.mapWidth + column], held[row * 32 + column]];
        if (want !== got) found.push(`${symbol} (${column}, ${row}): ${got} not ${want}`);
      }
    }
  }
  return { count: found.length, first: found.slice(0, 4) };
}

for (const [name, width, height, banked] of [
  ["plain", 20, 18, false],
  ["far", 20, 18, true],
  ["edge", 32, 18, true],
  ["wide", 48, 18, true],
  ["tall", 20, 40, false],
  ["widest", 255, 18, true],
  ["tallest", 20, 255, true],
]) {
  for (const fromBanked of [false, true]) {
    const where = fromBanked ? "a banked function" : "the fixed bank";
    test(`a ${width} by ${height} ${banked ? "banked" : "unbanked"} background's use, run from ${where}, draws it and returns to its caller`, { skip: MISSING }, async (t) => {
      const studio = await cStudio(t, "Picture");
      await studio.write(`assets/${name}.png`, picture(width, height));
      const made = await studio.call("graphics_to_c", { sourcePath: `assets/${name}.png`, outputPath: `src/${name}.c`, kind: "background", banked });
      assert.deepEqual([made.mapWidth, made.mapHeight], [width, height]);
      assert.equal(/set_bkg_submap/.test(made.use), width > 32 || height > 32);
      for (const [file, text] of Object.entries(sources(name, made, fromBanked))) await studio.write(file, text);
      const build = await studio.call("rom_build");
      assert.equal(build.success, true, JSON.stringify(build.diagnostics));
      assert.deepEqual(build.diagnostics, []);
      await studio.call("emulator_run", { romPath: build.rom.path });
      await studio.call("emulator_step", { buttons: [], frames: 4 });
      const read = async (symbol) => (await studio.call("emulator_inspect", { view: "memory", symbol, length: 1 })).value;
      assert.equal(await read("total"), 42, "the caller went on after drawing");
      if (banked && fromBanked) assert.notEqual(await read("picture_bank"), await read("caller_bank"));
      assert.deepEqual(await mapDifferences(studio, made, name), { count: 0, first: [] });
      await studio.call("emulator_close");
    });
  }
}

test("a background past 255 tiles a side, which set_bkg_submap cannot reach, is refused with the limit", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Limit");
  await studio.write("assets/long.png", picture(256, 18));
  const refused = await studio.attempt("graphics_to_c", { sourcePath: "assets/long.png", outputPath: "src/long.c", kind: "background" });
  assert.equal(refused.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(refused.structuredContent.error, /at most 255 tiles \(2040 pixels\) wide and tall.*Split it/);
  assert.equal(existsSync(path.join(studio.root, "src/long.c")), false);
});

test("a picture whose tables pass a bank fails its build, banked or not, saying to convert it in pieces, and replaces nothing", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Huge");
  assert.equal((await studio.call("rom_build")).success, true);
  const before = await builtFiles(studio.root);
  await studio.write("assets/huge.png", pngOf(1024, 1024, (x, y) => (x % 8 === y % 8 ? [0, 0, 0, 255] : [255, 255, 255, 255])));
  for (const [banked, expected] of [
    [true, { code: "BANKED_FILE_TOO_LARGE", resourcePath: "src/huge.c" }],
    [false, { code: "ROM_BANK_OVERFLOW", bank: 0 }],
  ]) {
    const made = await studio.call("graphics_to_c", { sourcePath: "assets/huge.png", outputPath: "src/huge.c", kind: "background", banked });
    assert.deepEqual([made.tiles, made.mapWidth, made.mapHeight], [1, 128, 128]);
    const [defined, call] = banked ? [made.use, "show_huge();"] : ["", made.use];
    await studio.write("src/main.c", `${HEADERS}${made.include}\n${defined}\nvoid main(void) { DISPLAY_OFF; ${call} SHOW_BKG; DISPLAY_ON; for (;;) vsync(); }\n`);
    const build = await studio.call("rom_build");
    assert.deepEqual([build.success, build.rom], [false, null]);
    const errors = build.diagnostics.filter((diagnostic) => diagnostic.severity === "error");
    assert.deepEqual(
      errors.map(({ code, bank, resourcePath }) => ({ code, bank, resourcePath })),
      [{ bank: undefined, resourcePath: undefined, ...expected }],
    );
    if (banked) assert.match(errors[0].message, /^src\/huge\.c is banked and holds 32792 bytes/, "a map tile's 2 bytes, a tile's 16");
    assert.match(
      errors[0].suggestedAction,
      /convert a picture again with graphics_to_c.* in pieces whose tables each fit in a bank \(a background's take 2 bytes a map tile and 16 a distinct tile\)/,
    );
    assert.deepEqual(await builtFiles(studio.root), before);
  }
});

const [RED, BLUE, CLEAR] = [
  [255, 0, 0, 255],
  [0, 0, 255, 255],
  [0, 0, 0, 0],
];

/** The visible objects once main has run `body`, with the sheet's `use` defined. */
async function objectsAfter(studio, made, body) {
  await studio.write("src/main.c", `${HEADERS}#include <gb/metasprites.h>\n${made.include}\n${made.use}\nvoid main(void) { DISPLAY_OFF; ${body} SHOW_SPRITES; DISPLAY_ON; for (;;) vsync(); }\n`);
  const build = await studio.call("rom_build");
  assert.deepEqual(build.diagnostics, []);
  await studio.call("emulator_run", { romPath: build.rom.path });
  await studio.call("emulator_step", { buttons: [], frames: 4 });
  const { objects } = await studio.call("emulator_inspect", { view: "oam", visibleOnly: true });
  await studio.call("emulator_close");
  return objects;
}

test("showing a frame of fewer objects hides what the last one left in the sheet's slots, and no slot after them", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Frames");
  await studio.write("assets/walk.png", pngOf(32, 8, (x) => (x >= 24 ? CLEAR : x % 2 ? RED : BLUE)));
  const walk = await studio.call("graphics_to_c", {
    sourcePath: "assets/walk.png",
    outputPath: "src/walk.c",
    kind: "sprite",
    frameWidth: 16,
    frameHeight: 8,
    banked: true,
  });
  assert.deepEqual([walk.frames, walk.objects], [2, 2]);
  const objects = await objectsAfter(studio, walk, "load_walk(0, 0); show_walk(0, 0, 40, 40); show_walk(0, 2, 100, 100); show_walk(1, 0, 40, 40);");
  assert.deepEqual(objects.map((object) => object.index), [0, 2, 3]);
});

test("a sheet of 288 frames shows frame 256 as itself, not frame 0", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Many");
  await studio.write("assets/many.png", pngOf(128, 144, (x, y) => ((y >> 3) * 16 + (x >> 3) >= 256 && (x & 7) < 4 ? BLUE : RED)));
  const many = await studio.call("graphics_to_c", {
    sourcePath: "assets/many.png",
    outputPath: "src/many.c",
    kind: "sprite",
    frameWidth: 8,
    frameHeight: 8,
    banked: true,
  });
  assert.deepEqual([many.frames, many.tiles], [288, 2]);
  const objects = await objectsAfter(studio, many, "load_many(0, 0); show_many(255, 0, 40, 40); show_many(256, 1, 80, 40);");
  assert.deepEqual(objects.map((object) => [object.index, object.tile]), [
    [0, 0],
    [1, 1],
  ]);
});

test("a frame of 40 objects converts and draws all 40; one of 41 is refused, saying how many it takes", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Forty");
  await studio.write("assets/over.png", pngOf(48, 56, (x, y) => (x >= 40 && y >= 48 ? CLEAR : RED)));
  const refused = await studio.attempt("graphics_to_c", { sourcePath: "assets/over.png", outputPath: "src/over.c", kind: "sprite" });
  assert.equal(refused.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(refused.structuredContent.error, /largest frame takes 41 objects, more than the 40 the hardware has.*Draw smaller frames/);
  assert.equal(existsSync(path.join(studio.root, "src/over.c")), false);
  await studio.write("assets/full.png", pngOf(64, 40, () => RED));
  const full = await studio.call("graphics_to_c", { sourcePath: "assets/full.png", outputPath: "src/full.c", kind: "sprite" });
  assert.equal(full.objects, 40);
  const objects = await objectsAfter(studio, full, "load_full(0, 0); show_full(0, 0, 80, 80);");
  assert.deepEqual(objects.map((object) => object.index), Array.from({ length: 40 }, (_, index) => index));
});

test("a first slot that leaves the sheet too few of the 40 draws nothing and changes no object", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Last");
  await studio.write("assets/pair.png", pngOf(16, 8, (x) => (x % 2 ? RED : BLUE)));
  const pair = await studio.call("graphics_to_c", { sourcePath: "assets/pair.png", outputPath: "src/pair.c", kind: "sprite", banked: true });
  assert.equal(pair.objects, 2);
  const objects = await objectsAfter(studio, pair, "load_pair(0, 0); show_pair(0, 38, 40, 40); show_pair(0, 39, 100, 100);");
  const [first, second] = objects;
  assert.deepEqual(objects.map((object) => object.index), [38, 39]);
  assert.deepEqual([second.x - first.x, second.y - first.y], [8, 0], "slot 39 is where the first call put it");
});

/** An 8 × 8 sheet in `color` where `drawn(x, y)`. */
const shape = (color, drawn) => pngOf(8, 8, (x, y) => (drawn(x, y) ? color : CLEAR));
const SHAPES = {
  red: [RED, (x, y) => x === y || x === 7 - y],
  blue: [BLUE, (x, y) => x === 0 || y === 0],
};
const rgb555 = (data, offset) => [0, 1, 2].map((channel) => data[offset + channel] >> 3).join(",");

test("two sheets loaded at their own first tiles, palettes and slots are both on the screen in their own colours and shapes", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Two");
  const made = {};
  for (const [name, [color, drawn]] of Object.entries(SHAPES)) {
    await studio.write(`assets/${name}.png`, shape(color, drawn));
    made[name] = await studio.call("graphics_to_c", { sourcePath: `assets/${name}.png`, outputPath: `src/${name}.c`, kind: "sprite", banked: name === "red" });
  }
  const { red, blue } = made;
  assert.deepEqual([red.tiles, red.palettes, red.objects], [1, 1, 1]);
  const body = `load_red(5, 2); load_blue(${5 + red.tiles}, ${2 + red.palettes}); show_red(0, 3, 40, 40); show_blue(0, ${3 + red.objects}, 80, 40);`;
  await studio.write("src/main.c", cMain([red.include, blue.include, red.use, blue.use], body));
  const png = await shown(studio);
  const objects = (await studio.call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  assert.deepEqual(objects.map((object) => [object.index, object.tile, object.attributes & 7]), [
    [3, 5, 2],
    [4, 6, 3],
  ]);
  const behind = rgb555(png.data, 0);
  const found = [];
  for (const [object, [color, drawn]] of objects.map((object, index) => [object, Object.values(SHAPES)[index]])) {
    for (let y = 0; y < 8; y += 1) {
      for (let x = 0; x < 8; x += 1) {
        const want = drawn(x, y) ? rgb555(color, 0) : behind;
        const got = rgb555(png.data, ((object.y + y) * 160 + object.x + x) * 4);
        if (want !== got) found.push(`slot ${object.index} (${x}, ${y}): ${got} not ${want}`);
      }
    }
  }
  assert.deepEqual(found.slice(0, 5), []);
  await studio.call("emulator_close");
});
