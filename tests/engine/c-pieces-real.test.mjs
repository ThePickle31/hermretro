// The C skill's pieces (skills/c-game-development/templates/pieces/), each copied into a game as the agent copies it,
// built by the real GBDK and played in the engine's emulator (PyBoy): input, states, movement, sprites, the HUD and
// the fade. Skipped, saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, colours, harness, int16, MISSING, pieces, pixel, TEMPLATES } from "./c-skill-support.mjs";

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
    return { x: int16(bytes, 0) / 16, y: int16(bytes, 2) / 16, vx: int16(bytes, 4) };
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

/** Two 16 × 16 frames in three colours with a transparent column at the left of each. */
const SHEET = pngOf(32, 16, (x, y) =>
  x % 16 === 0 ? [0, 0, 0, 0] : [[255, 220, 0, 255], [200, 0, 40, 255], [20, 20, 90, 255]][((x % 16) + y + (x >> 4)) % 3],
);

test("sprites: an animated actor of four sprites, mirrored, off screen, hidden and held to the 40", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/hero.png", SHEET);
  const hero = await studio.call("graphics_to_c", {
    sourcePath: "assets/hero.png",
    outputPath: "src/hero.c",
    kind: "sprite",
    frameWidth: 16,
    frameHeight: 16,
  });
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/main.c": harness({
      includes: ["input.h", "sprites.h", "hero.h"],
      top: "uint8_t frame_count, actor_frame, drawn;",
      setup: "set_sprite_palette(0, hero_PALETTE_COUNT, hero_palettes); set_sprite_data(0, hero_TILE_COUNT, hero_tiles); SPRITES_8x8;",
      loop: [
        "uint8_t i;",
        "input_update();",
        "actor_frame = (++frame_count >> 3) & 1;",
        "sprites_begin();",
        "sprites_draw(hero_metasprites[actor_frame], 0, 0, 40, 60);",
        "if (!(input_held & J_B)) sprites_draw_flipped(hero_metasprites[actor_frame], 0, 0, 100, 60);",
        "sprites_draw(hero_metasprites[0], 0, 0, -40, 60);",
        "if (input_held & J_SELECT) for (i = 0; i < 12; i++) sprites_draw(hero_metasprites[0], 0, 0, 12 * i + 8, 120);",
        "sprites_end();",
        "drawn = sprites_used;",
      ].join("\n"),
    }),
  });
  assert.equal(hero.frames, 2);
  await studio.run(await studio.build());
  const objects = await studio.objects();
  assert.equal(objects.length, 8);
  const first = objects.filter((object) => object.index < 4);
  assert.deepEqual(
    [Math.min(...first.map((object) => object.x)), Math.min(...first.map((object) => object.y))],
    [32, 52],
    "the pivot is the frame's centre",
  );
  const flipped = objects.filter((object) => object.index >= 4);
  assert.ok(flipped.every((object) => (object.attributes & 0x20) !== 0), JSON.stringify(flipped[0]));
  const tiles = async () => (await studio.objects()).filter((object) => object.index < 4).map((object) => object.tile);
  const before = await tiles();
  await studio.step([], 8);
  assert.notDeepEqual(await tiles(), before, "the actor's frame changed");
  await studio.step(["b"], 2);
  assert.deepEqual((await studio.objects()).map((object) => object.index), [0, 1, 2, 3]);
  await studio.step(["select"], 2);
  assert.equal(await studio.value("drawn"), 40);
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
