// The C skill's pieces (skills/c-game-development/templates/pieces/), each copied into a game as the agent copies it,
// built by the real GBDK and played in the engine's emulator (PyBoy): input, states, movement, sprites, the HUD and
// the fade. Skipped, saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, colours, harness, MISSING, pieces, pixel, TEMPLATES } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's pieces: skipped, ${MISSING}`, { skip: MISSING }, () => {});

test("input: held, pressed and released, and a cleared press not seen again that frame", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input")),
    "src/main.c": harness({
      includes: ["input.h"],
      top: "uint8_t presses_a, releases_a, held_a, presses_b, after_clear;",
      loop: [
        "input_update();",
        "if (input_pressed & J_A) presses_a++;",
        "if (input_released & J_A) releases_a++;",
        "if (input_held & J_A) held_a++;",
        "if (input_pressed & J_B) presses_b++;",
        "if (input_pressed & J_START) input_clear();",
        "if (input_pressed & J_START) after_clear++;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const counts = async () =>
    Promise.all(["presses_a", "releases_a", "held_a", "presses_b", "after_clear"].map((name) => studio.value(name)));
  await studio.step(["a"], 10);
  assert.deepEqual(await counts(), [1, 0, 10, 0, 0]);
  await studio.step([], 3);
  assert.deepEqual(await counts(), [1, 1, 10, 0, 0]);
  await studio.step(["a", "b"], 4);
  await studio.step([], 2);
  assert.deepEqual(await counts(), [2, 2, 14, 1, 0]);
  await studio.step(["start"], 2);
  assert.equal(await studio.value("after_clear"), 0);
});

test("main: title, play, pause and the end, and a retry starts a fresh run", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll(await pieces("input", "main"));
  await studio.run(await studio.build());
  const press = async (button) => {
    await studio.step([button], 2);
    await studio.step([], 2);
  };
  assert.equal(await studio.value("state"), 0);
  await press("start");
  assert.equal(await studio.value("state"), 1);
  for (let n = 0; n < 3; n += 1) await press("a");
  assert.equal(await studio.value("score", 2), 3);
  await press("start");
  const paused = await studio.value("round_frames", 2);
  await studio.step([], 60);
  assert.deepEqual([await studio.value("state"), await studio.value("round_frames", 2)], [2, paused]);
  await press("start");
  assert.equal(await studio.value("state"), 1);
  await studio.step([], 600);
  assert.deepEqual([await studio.value("state"), await studio.value("score", 2)], [3, 3]);
  await press("a");
  assert.deepEqual(
    [await studio.value("state"), await studio.value("score", 2), (await studio.value("round_frames", 2)) < 4],
    [1, 0, true],
  );
});

const ROOM = Array.from({ length: 18 }, (_, y) =>
  Array.from({ length: 20 }, (_, x) => (x === 0 || x === 19 || y === 0 || y === 17 || (x === 6 && y >= 1 && y <= 15) ? 1 : 0)),
);

test("body: sub-pixel speed, and a box stopped flush on each side of a wall, then free to leave", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "body")),
    "src/main.c": harness({
      includes: ["input.h", "body.h"],
      top: [
        `static const uint8_t room[18][20] = {${ROOM.map((row) => `{${row.join(",")}}`).join(",")}};`,
        "static uint8_t solid(uint8_t tx, uint8_t ty) { return tx >= 20 || ty >= 18 || room[ty][tx]; }",
        "body_t player;",
        "uint8_t hits;",
        "#define SPEED (BODY_PX(3) / 2)",
      ].join("\n"),
      setup: "player.x = BODY_PX(16); player.y = BODY_PX(16); player.w = 8; player.h = 8;",
      loop: [
        "int16_t tx = 0, ty = 0;",
        "input_update();",
        "if (input_held & J_LEFT) tx = -SPEED;",
        "if (input_held & J_RIGHT) tx = SPEED;",
        "if (input_held & J_UP) ty = -SPEED;",
        "if (input_held & J_DOWN) ty = SPEED;",
        "player.vx = (input_held & J_B) ? approach(player.vx, tx, 4) : tx;",
        "player.vy = (input_held & J_B) ? approach(player.vy, ty, 4) : ty;",
        "hits = body_move(&player, solid);",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const player = async () => {
    const bytes = await studio.bytes("player", 10);
    return { x: bytes.readInt16LE(0) / 16, y: bytes.readInt16LE(2) / 16, vx: bytes.readInt16LE(4) };
  };
  await studio.step(["b", "right"], 3);
  assert.equal((await player()).vx, 12);
  await studio.step([], 1);
  await studio.step(["right"], 10);
  await studio.step([], 1);
  assert.equal((await player()).x, 16 + 1.5 * 10 + (4 + 8 + 12) / 16);
  const cases = [
    [["right"], { x: 40, y: 16 }, 2],
    [["down"], { x: 40, y: 128 }, 8],
    [["right"], { x: 144, y: 128 }, 2],
    [["up"], { x: 144, y: 8 }, 4],
    [["left"], { x: 56, y: 8 }, 1],
    [["left", "down"], { x: 8, y: 128 }, 1 | 8],
  ];
  for (const [buttons, where, hits] of cases) {
    await studio.step(buttons, 120);
    const hit = await studio.value("hits");
    await studio.step([], 1);
    const { x, y } = await player();
    assert.deepEqual([{ x, y }, hit], [where, hits], buttons.join("+"));
  }
  await studio.step(["up", "right"], 20);
  await studio.step([], 1);
  const free = await player();
  assert.ok(free.x > 8 && free.y < 128, `left the corner: ${JSON.stringify(free)}`);
});

test("body: at the far edge of a world of 255 tiles a side, at full speed, a box stops flush on both axes", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("body")),
    "src/main.c": harness({
      includes: ["body.h"],
      top: [
        "static uint8_t solid(uint8_t tx, uint8_t ty) { return tx >= 255 || ty >= 255; }",
        "body_t dot, box;",
        "uint8_t dot_hits, box_hits;",
      ].join("\n"),
      setup: [
        "dot.x = dot.y = BODY_PX(2039) + 15; dot.w = dot.h = 1;",
        "box.x = BODY_PX(2000); box.y = BODY_PX(1990); box.w = 8; box.h = 16;",
      ].join("\n"),
      loop: [
        "dot.vx = dot.vy = box.vx = box.vy = BODY_MAX_SPEED;",
        "dot_hits |= body_move(&dot, solid);",
        "box_hits |= body_move(&box, solid);",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 20);
  const at = async (name) => {
    const bytes = await studio.bytes(name, 10);
    return [bytes.readInt16LE(0) / 16, bytes.readInt16LE(2) / 16];
  };
  assert.deepEqual([await at("dot"), await studio.value("dot_hits")], [[2039, 2039], 2 | 8]);
  assert.deepEqual([await at("box"), await studio.value("box_hits")], [[2032, 2024], 2 | 8]);
});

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

/** The font's glyphs from hud.c, row bytes by the character each draws. */
async function font() {
  const source = await readFile(path.join(TEMPLATES, "pieces", "hud.c"), "utf8");
  const glyphs = new Map();
  for (const [, bytes, name] of source.matchAll(/^\s+((?:0x[0-9a-f]{2},){8})\s+\/\* (\S+) \*\/$/gm)) {
    glyphs.set(name === "space" ? " " : name, bytes.split(",").filter(Boolean).map(Number));
  }
  return glyphs;
}

test("hud: text and a zero-padded number on the window, in the font's own pixels", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "hud")),
    "src/main.c": harness({
      includes: ["input.h", "hud.h"],
      top: "uint16_t score;",
      setup: 'set_bkg_palette(HUD_PALETTE, 1, hud_colors); hud_init(2); hud_text(1, 0, "SCORE:"); hud_text(0, 1, "Lives 3/4 -ok!?."); hud_number(8, 0, score, 5);',
      loop: "input_update(); if (input_pressed & J_A) { score += 7; hud_number(8, 0, score, 5); }",
    }),
  });
  await studio.run(await studio.build());
  const glyphs = await font();
  assert.equal(glyphs.size, 43);
  const ink = [31, 31, 29];
  const paper = [2, 3, 6];
  const shows = async (rows) => {
    const png = await studio.screen();
    const wrong = [];
    rows.forEach((text, row) => {
      [...text.padEnd(20)].forEach((character, column) => {
        const glyph = glyphs.get(character.toUpperCase());
        for (let y = 0; y < 8; y += 1) {
          for (let x = 0; x < 8; x += 1) {
            const want = glyph[y] & (0x80 >> x) ? ink : paper;
            const got = pixel(png, column * 8 + x, 128 + row * 8 + y);
            if (got.join() !== want.join()) wrong.push(`${character} (${x}, ${y}): ${got}`);
          }
        }
      });
    });
    assert.deepEqual(wrong.slice(0, 5), []);
  };
  await shows([" SCORE: 00000", "Lives 3/4 -ok!?."]);
  for (let n = 0; n < 2; n += 1) {
    await studio.step(["a"], 2);
    await studio.step([], 2);
  }
  await shows([" SCORE: 00014", "Lives 3/4 -ok!?."]);
});

test("fade: out to black, back to the colours given, through levels between", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.writeAll({
    ...(await pieces("input", "fade")),
    "src/main.c": harness({
      includes: ["input.h", "fade.h"],
      top: [
        "static const uint8_t solid[16] = {0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF};",
        "static const palette_color_t colors[8] = {RGB(0,0,0), RGB(0,0,0), RGB(0,0,0), RGB(31,16,8),",
        "                                          RGB(0,0,0), RGB(0,0,0), RGB(0,0,0), RGB(4,24,31)};",
      ].join("\n"),
      setup: [
        "set_bkg_data(0, 1, solid);",
        "fill_bkg_rect(0, 0, 20, 18, 0);",
        "VBK_REG = VBK_BANK_1; fill_bkg_rect(10, 0, 10, 18, 1); VBK_REG = VBK_BANK_0;",
        "fade_colors(colors, 2, colors, 0);",
        "fade_set(FADE_FULL);",
      ].join("\n"),
      loop: "input_update(); if (input_pressed & J_A) fade_out(); if (input_pressed & J_B) fade_in(); fade_update();",
    }),
  });
  await studio.run(await studio.build());
  const halves = async () => {
    const png = await studio.screen();
    return [[...colours(png, 0, 0, 80, 144)], [...colours(png, 80, 0, 80, 144)]];
  };
  assert.deepEqual(await halves(), [["31,16,8"], ["4,24,31"]]);
  await studio.step(["a"], 1);
  await studio.step([], 7);
  const dimmed = (level, colour) => colour.map((channel) => (channel * level) >> 3).join(",");
  const [[left], [right]] = await halves();
  const level = [1, 2, 3, 4, 5, 6, 7].find((n) => left === dimmed(n, [31, 16, 8]));
  assert.ok(level, `a level between: ${left}`);
  assert.equal(right, dimmed(level, [4, 24, 31]));
  await studio.step([], 20);
  assert.deepEqual([await studio.value("fade_level"), await halves()], [0, [["0,0,0"], ["0,0,0"]]]);
  await studio.step(["b"], 1);
  await studio.step([], 20);
  assert.deepEqual(await halves(), [["31,16,8"], ["4,24,31"]]);
});
