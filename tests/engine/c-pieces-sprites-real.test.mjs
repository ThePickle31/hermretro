// The C skill's sprites piece, and the sheets graphics_to_c makes drawn by it and by their own load_<name> and
// show_<name>, copied into a game as the agent copies them, built by the real GBDK and played in the engine's emulator
// (PyBoy). Skipped, saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, colours, harness, MISSING, pieces, pixel } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's sprites piece: skipped, ${MISSING}`, { skip: MISSING }, () => {});

const HERO_COLOURS = [
  [248, 216, 0, 255],
  [200, 0, 40, 255],
  [24, 24, 88, 255],
];
const MOTH_COLOURS = [
  [16, 232, 104, 255],
  [0, 160, 200, 255],
  [120, 32, 160, 255],
];
const fiveBit = (colours) => new Set(colours.map((colour) => colour.slice(0, 3).map((channel) => channel >> 3).join(",")));
const BACKDROP = "8,8,8";

/** Frame 0 is a full 16 × 16 of four objects; frame 1 only its top-left 8 × 8, one object. */
const HERO = pngOf(32, 16, (x, y) => (x >= 16 && (x >= 24 || y >= 8) ? [0, 0, 0, 0] : HERO_COLOURS[(x + y) % 3]));
/** One 16 × 16 frame with a transparent column at its left. */
const MOTH = pngOf(16, 16, (x, y) => (x === 0 ? [0, 0, 0, 0] : MOTH_COLOURS[(x * 2 + y) % 3]));

test("sprites: two sheets at their own tiles, palettes and slots, a smaller frame after a larger one, and many things mirrored, off screen, hidden and held to the 40", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/hero.png", HERO);
  await studio.write("assets/moth.png", MOTH);
  const convert = (name) =>
    studio.call("graphics_to_c", { sourcePath: `assets/${name}.png`, outputPath: `src/${name}.c`, kind: "sprite", frameWidth: 16, frameHeight: 16 });
  const hero = await convert("hero");
  const moth = await convert("moth");
  assert.deepEqual([hero.frames, hero.objects, moth.objects], [2, 4, 4]);
  const draw = (call, x, y = 60) => `${call}(moth_metasprites[0], ${hero.tiles}, ${hero.palettes}, ${x}, ${y});`;
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/main.c": harness({
      includes: ["input.h", "sprites.h", "hero.h", "moth.h"],
      top: [
        hero.use,
        moth.use,
        "static const palette_color_t backdrop[4] = {RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8)};",
        "uint8_t drawn, i;",
      ].join("\n"),
      setup: `set_bkg_palette(0, 1, backdrop); load_hero(0, 0); load_moth(${hero.tiles}, ${hero.palettes});`,
      loop: [
        "input_update();",
        "show_hero(input_held & J_A ? 1 : 0, 0, 40 + 8, 60 + 16);",
        `sprites_begin(${hero.objects});`,
        draw("sprites_draw", 100),
        `if (!(input_held & J_B)) ${draw("sprites_draw_flipped", 130)}`,
        draw("sprites_draw", -40),
        `if (input_held & J_SELECT) for (i = 0; i < 12; i++) ${draw("sprites_draw", "12 * i + 8", 120)}`,
        "sprites_end();",
        "drawn = sprites_used;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 2);

  const objects = await studio.objects();
  assert.deepEqual(objects.map((object) => object.index), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  const heroObjects = objects.filter((object) => object.index < 4);
  const mothObjects = objects.filter((object) => object.index >= 4);
  assert.deepEqual(
    [Math.min(...heroObjects.map((object) => object.x)), Math.min(...heroObjects.map((object) => object.y))],
    [32, 52],
    "the pivot is the frame's centre",
  );
  assert.ok(heroObjects.every((object) => object.tile < hero.tiles && (object.attributes & 7) === 0), JSON.stringify(heroObjects));
  assert.ok(
    mothObjects.every((object) => object.tile >= hero.tiles && object.tile < hero.tiles + moth.tiles && (object.attributes & 7) === hero.palettes),
    JSON.stringify(mothObjects),
  );
  assert.ok(mothObjects.filter((object) => object.index >= 8).every((object) => (object.attributes & 0x20) !== 0), "the second moth is mirrored");
  const screen = await studio.screen();
  assert.deepEqual(colours(screen, 32, 52, 16, 16), fiveBit(HERO_COLOURS), "the hero in its own colours");
  assert.deepEqual(colours(screen, 92, 52, 16, 16), new Set([...fiveBit(MOTH_COLOURS), BACKDROP]), "the moth in its own colours");

  await studio.step(["a"], 4);
  assert.deepEqual((await studio.objects()).filter((object) => object.index < 4).map((object) => object.index), [0]);
  const smaller = await studio.screen();
  assert.deepEqual(colours(smaller, 40, 52, 8, 16), new Set([BACKDROP]), "nothing is left of the larger frame");
  assert.deepEqual(colours(smaller, 32, 60, 8, 8), new Set([BACKDROP]));
  await studio.step([], 2);
  assert.equal((await studio.objects()).filter((object) => object.index < 4).length, 4);

  await studio.step(["b"], 2);
  assert.deepEqual((await studio.objects()).map((object) => object.index), [0, 1, 2, 3, 4, 5, 6, 7]);
  await studio.step(["select"], 2);
  assert.equal(await studio.value("drawn"), 40);
});

const PAIR_COLOURS = [
  [248, 120, 0, 255],
  [0, 96, 248, 255],
  [248, 248, 248, 255],
];
/** Two 8 × 8 tiles in two palettes, one frame, neither the moth's. */
const PAIR = pngOf(16, 8, (x, y) => (x < 8 ? HERO_COLOURS[(x + y) % 3] : PAIR_COLOURS[(x * 2 + y) % 3]));
/** One 8 × 8 tile. */
const DOT = pngOf(8, 8, () => HERO_COLOURS[1]);

test("sprites: load_<name> loads a sheet that ends at the last tile and palette, and one that would pass either, or start at a computed tile 256, loads nothing", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/hero.png", HERO);
  await studio.write("assets/moth.png", MOTH);
  await studio.write("assets/pair.png", PAIR);
  await studio.write("assets/dot.png", DOT);
  const convert = (name, frameWidth, frameHeight) =>
    studio.call("graphics_to_c", { sourcePath: `assets/${name}.png`, outputPath: `src/${name}.c`, kind: "sprite", frameWidth, frameHeight });
  const hero = await convert("hero", 16, 16);
  const moth = await convert("moth", 16, 16);
  const pair = await convert("pair", 16, 8);
  const dot = await convert("dot", 8, 8);
  assert.deepEqual([hero.palettes, pair.tiles, pair.palettes, pair.objects, dot.tiles], [1, 2, 2, 2, 1]);
  const REJECTED = [
    ["a", "load_pair(255, 1);", "past the last tile"],
    ["select", `load_pair(${hero.tiles}, 7);`, "past the last palette"],
    ["start", "load_pair(last_start + last_tiles, 1);", "at a computed tile 256"],
    ["right", "load_dot(last_start + last_tiles, 1);", "of one tile at a computed tile 256"],
  ];
  await studio.writeAll({
    ...(await pieces("input")),
    "src/main.c": harness({
      includes: ["input.h", "hero.h", "moth.h", "pair.h", "dot.h"],
      top: [
        hero.use,
        moth.use,
        pair.use,
        dot.use,
        "static const palette_color_t backdrop[4] = {RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8)};",
        `uint8_t pair_shown, last_start = ${256 - pair.tiles}, last_tiles = ${pair.tiles};`,
      ].join("\n"),
      setup: `set_bkg_palette(0, 1, backdrop); load_hero(0, 0); load_moth(${hero.tiles}, ${hero.palettes});`,
      loop: [
        "input_update();",
        ...REJECTED.map(([button, call]) => `if (input_pressed & J_${button.toUpperCase()}) ${call}`),
        `if (input_pressed & J_B) { load_pair(${256 - pair.tiles}, ${8 - pair.palettes}); pair_shown = 1; }`,
        "show_hero(0, 0, 40 + 8, 60 + 16);",
        "show_moth(0, 8, 40 + 8, 100 + 16);",
        "if (pair_shown) show_pair(0, 4, 100 + 8, 60 + 16);",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 2);
  const vram = async () => {
    const parts = [];
    for (let offset = 0; offset < 0x1800; offset += 0x800) {
      parts.push((await studio.call("emulator_inspect", { view: "vram", region: "vram", offset, length: 0x800 })).hex);
    }
    return parts.join("");
  };
  const tiles = await vram();
  const firstChanged = async () => {
    const now = await vram();
    const at = [...now].findIndex((digit, index) => digit !== tiles[index]);
    return at < 0 ? "none" : `0x${(0x8000 + (at >> 1)).toString(16)}`;
  };
  const sheetsIntact = async (what) => {
    const screen = await studio.screen();
    assert.deepEqual(colours(screen, 32, 52, 16, 16), fiveBit(HERO_COLOURS), `${what}: the hero in palette 0`);
    assert.deepEqual(colours(screen, 32, 92, 16, 16), new Set([...fiveBit(MOTH_COLOURS), BACKDROP]), `${what}: the moth in palette 1`);
  };
  await sheetsIntact("loaded");
  for (const [button, , past] of REJECTED) {
    await studio.step([button], 1);
    await studio.step([], 2);
    assert.equal(await firstChanged(), "none", `the first tile byte a sheet loaded ${past} changes`);
    await sheetsIntact(`a sheet loaded ${past}`);
  }
  await studio.step(["b"], 1);
  await studio.step([], 2);
  const shown = (await studio.objects()).filter((object) => object.index >= 4 && object.index < 8);
  assert.deepEqual(shown.map((object) => object.tile), [254, 255]);
  assert.deepEqual(shown.map((object) => object.attributes & 7).sort(), [6, 7]);
  const screen = await studio.screen();
  assert.deepEqual(colours(screen, 92, 56, 16, 8), new Set([...fiveBit(HERO_COLOURS), ...fiveBit(PAIR_COLOURS)]));
  await sheetsIntact("the pair loaded at the last tile and palette");
});

/** A banked file in a bank of its own (it holds 16,300 bytes), whose function draws the moth twice through
 * sprites_draw_banked, the second mirrored, and records the bank it ran in. */
const MOTH_CALLER = [
  "#pragma bank 255",
  "#include <gb/gb.h>",
  "#include <stdint.h>",
  '#include "sprites.h"',
  '#include "moth.h"',
  "BANKREF(caller)",
  "const uint8_t caller_padding[16300] = {1};",
  "uint8_t caller_bank;",
  "void draw_moths(void) BANKED {",
  "    caller_bank = CURRENT_BANK;",
  "    sprites_draw_banked(BANK(moth), moth_metasprites, 0, 0, 0, 60, 60, 0);",
  "    sprites_draw_banked(BANK(moth), moth_metasprites, 0, 0, 0, 100, 60, 1);",
  "}",
  "",
].join("\n");

test("sprites: a banked sheet in another bank than its caller, drawn from banked code, mirrored and not, and the caller's bank put back", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/moth.png", MOTH);
  const moth = await studio.call("graphics_to_c", { sourcePath: "assets/moth.png", outputPath: "src/moth.c", kind: "sprite", frameWidth: 16, frameHeight: 16, banked: true });
  await studio.writeAll({
    ...(await pieces("sprites")),
    "src/caller.c": MOTH_CALLER,
    "src/main.c": harness({
      includes: ["sprites.h", "moth.h"],
      top: [
        moth.use,
        "BANKREF_EXTERN(caller)",
        "void draw_moths(void) BANKED;",
        "static const palette_color_t backdrop[4] = {RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8), RGB(8, 8, 8)};",
        "uint8_t moth_bank, bank_after;",
      ].join("\n"),
      setup: "set_bkg_palette(0, 1, backdrop); load_moth(0, 0); moth_bank = BANK(moth);",
      loop: "sprites_begin(0); draw_moths(); sprites_end(); bank_after = CURRENT_BANK;",
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 2);
  const [mothBank, callerBank] = [await studio.value("moth_bank"), await studio.value("caller_bank")];
  assert.ok(mothBank >= 1 && callerBank >= 1 && mothBank !== callerBank, `the sheet in bank ${mothBank}, its caller in ${callerBank}`);
  assert.equal(await studio.value("bank_after"), 1);
  const objects = await studio.objects();
  assert.deepEqual(objects.map((object) => object.index), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.ok(objects.every((object) => object.tile < moth.tiles && (object.attributes & 7) === 0), JSON.stringify(objects));
  assert.deepEqual(objects.map((object) => (object.attributes & 0x20) !== 0), [false, false, false, false, true, true, true, true]);
  const screen = await studio.screen();
  assert.deepEqual(colours(screen, 52, 52, 16, 16), new Set([...fiveBit(MOTH_COLOURS), BACKDROP]));
  assert.deepEqual(colours(screen, 92, 52, 16, 16), new Set([...fiveBit(MOTH_COLOURS), BACKDROP]));
});

const BIG = [200, 24, 160, 255];
/** Pivots for a 32 × 32 frame: each side of the screen with the frame's last pixel column or row on it, then a pixel
 * further, where none of it is. */
const EDGES = [
  [-15, 72, [0, 72]],
  [-16, 72],
  [175, 72, [159, 72]],
  [176, 72],
  [80, -15, [80, 0]],
  [80, -16],
  [80, 159, [80, 143]],
  [80, 160],
];

test("sprites: a 32 × 32 frame shows while any of it is on the screen and uses no sprites once none is, mirrored and not", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/big.png", pngOf(32, 32, () => BIG));
  const big = await studio.call("graphics_to_c", { sourcePath: "assets/big.png", outputPath: "src/big.c", kind: "sprite", frameWidth: 32, frameHeight: 32 });
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/main.c": harness({
      includes: ["input.h", "sprites.h", "big.h"],
      top: [
        big.use,
        `static const int16_t xs[${EDGES.length}] = {${EDGES.map(([x]) => x).join(", ")}};`,
        `static const int16_t ys[${EDGES.length}] = {${EDGES.map(([, y]) => y).join(", ")}};`,
        "uint8_t place, drawn;",
      ].join("\n"),
      setup: "load_big(0, 0);",
      loop: [
        "input_update();",
        `if (input_pressed & J_A) place = (place + 1) % ${EDGES.length};`,
        "sprites_begin(0);",
        "if (input_held & J_B) sprites_draw_flipped(big_metasprites[0], 0, 0, xs[place], ys[place]);",
        "else sprites_draw(big_metasprites[0], 0, 0, xs[place], ys[place]);",
        "sprites_end();",
        "drawn = sprites_used;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  for (const held of [[], ["b"]]) {
    for (const [x, y, shown] of EDGES) {
      await studio.step(held, 2);
      const where = `${held.join("")} (${x}, ${y})`;
      assert.equal(await studio.value("drawn"), shown ? big.objects : 0, where);
      if (shown) assert.deepEqual(pixel(await studio.screen(), ...shown), BIG.slice(0, 3).map((channel) => channel >> 3), where);
      await studio.step([...held, "a"], 2);
    }
  }
});
