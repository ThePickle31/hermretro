// A C game's pictures made C by the real png2asset, built by the real GBDK and shown in the engine's emulator (PyBoy),
// all from the toolchain GB_STUDIO_TOOLCHAIN_ROOT names. Skipped, saying so, without one: the fast checks skip it, and
// the acceptance check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-art-real.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { PNG } from "pngjs";

import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { cMain, cStudio, pngOf, shown } from "./c-game-fixture.mjs";

const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.gbdkAssetConverter) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (MISSING) test(`C art with the real toolchain: skipped, ${MISSING}`, { skip: MISSING }, () => {});

/** A pixel as the hardware holds it: five bits a channel, as png2asset's RGB8 makes it. */
const rgb555 = (data, offset) => `${data[offset] >> 3},${data[offset + 1] >> 3},${data[offset + 2] >> 3}`;
/** Where the screen differs from `expected(x, y)`, an offset into a picture's pixels: the first few and how many. */
function differences(screen, expected) {
  const found = [];
  for (let y = 0; y < 144; y += 1) {
    for (let x = 0; x < 160; x += 1) {
      const [picture, offset] = expected(x, y);
      const want = rgb555(picture, offset);
      const got = rgb555(screen.data, (y * 160 + x) * 4);
      if (want !== got) found.push(`(${x}, ${y}) ${got} not ${want}`);
    }
  }
  return { count: found.length, first: found.slice(0, 5) };
}
/** The screen as it should be: `background`, and over it, at the visible objects' top-left, the 16 × 16 frame at
 * `frameX` in `sheet` where `shows` says its pixel shows. */
async function backgroundWithSprite(studio, background, sheet, frameX, shows) {
  const objects = (await studio.call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  const left = Math.min(...objects.map((object) => object.x));
  const top = Math.min(...objects.map((object) => object.y));
  const picture = PNG.sync.read(await readFile(path.join(studio.root, background)));
  const frames = PNG.sync.read(await readFile(path.join(studio.root, sheet)));
  return (x, y) => {
    const [spriteX, spriteY] = [x - left, y - top];
    if (spriteX >= 0 && spriteX < 16 && spriteY >= 0 && spriteY < 16) {
      const offset = (spriteY * frames.width + frameX + spriteX) * 4;
      if (shows(frames.data, offset)) return [frames.data, offset];
    }
    return [picture.data, (y * 160 + x) * 4];
  };
}

const PALETTES = Array.from({ length: 6 }, (_, p) => [
  [255, 255, 255, 255],
  [255 - p * 30, 40 * p, 0, 255],
  [0, 100 + p * 20, 255 - p * 25, 255],
  [p * 10, 0, 40, 255],
]);
/** 160 × 144 in six palettes of four colours, a tile's palette by its place. */
const background = () =>
  pngOf(160, 144, (x, y) => {
    const [tileX, tileY] = [x >> 3, y >> 3];
    return PALETTES[(tileX + tileY * 3) % 6][(x * (1 + (tileX % 3)) + y * (1 + (tileY % 2))) % 4];
  });
const SPRITE = [
  [255, 220, 0, 255],
  [200, 0, 40, 255],
  [20, 20, 90, 255],
];
/** Two frames of 16 × 16 in three colours, with a transparent edge. */
const sheet = () =>
  pngOf(32, 16, (x, y) => (x % 16 < 2 || y < 1 ? [0, 0, 0, 0] : SPRITE[((x % 16) + y + (x >> 4)) % 3]));

test("a background and a sprite sheet made C show on the screen in the colours the hardware holds", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/title.png", background());
  await studio.write("assets/hero.png", sheet());
  const title = await studio.call("graphics_to_c", {
    sourcePath: "assets/title.png",
    outputPath: "src/art/title.c",
    kind: "background",
  });
  const hero = await studio.call("graphics_to_c", {
    sourcePath: "assets/hero.png",
    outputPath: "src/art/hero.c",
    kind: "sprite",
    frameWidth: 16,
    frameHeight: 16,
    banked: true,
  });
  assert.deepEqual([title.palettes, title.mapWidth, title.mapHeight, hero.frames, hero.palettes], [6, 20, 18, 2, 1]);
  await studio.write("src/main.c", cMain([title.include, hero.include, hero.use], `${title.use} show_hero(1, 0, 80, 72);`));
  const png = await shown(studio);
  const opaque = (data, offset) => data[offset + 3] === 255;
  const expected = await backgroundWithSprite(studio, "assets/title.png", "assets/hero.png", 16, opaque);
  assert.deepEqual(differences(png, expected), { count: 0, first: [] });
  await studio.call("emulator_close");
});

/** Twelve tiles in colours {a,b}, {c,d}, {a,b,e}, {c,d,f}, three times over in other colours, over the screen: they
 * fit six palettes, where png2asset's own first fit in tile order takes nine and keeps eight. */
const COLOUR = (copy, k) => [8 * (copy * 6 + k + 1), 64 + 8 * k, 200 - 16 * copy, 255];
const firstFit = () =>
  pngOf(160, 144, (x, y) => {
    const tile = ((x >> 3) + (y >> 3) * 20) % 12;
    const sets = [[0, 1], [2, 3], [0, 1, 4], [2, 3, 5]][tile % 4];
    return COLOUR(tile >> 2, sets[(x + y) % sets.length]);
  });

test("a background whose palettes png2asset alone would pack past eight shows in the six the preflight found", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Packed");
  await studio.write("assets/fit.png", firstFit());
  const fit = await studio.call("graphics_to_c", { sourcePath: "assets/fit.png", outputPath: "src/fit.c", kind: "background" });
  assert.equal(fit.palettes, 6);
  await studio.write("src/main.c", cMain([fit.include], fit.use));
  const png = await shown(studio);
  const picture = PNG.sync.read(await readFile(path.join(studio.root, "assets/fit.png")));
  assert.deepEqual(
    differences(png, (x, y) => [picture.data, (y * 160 + x) * 4]),
    { count: 0, first: [] },
  );
  await studio.call("emulator_close");
});

/** Three 8 × 8 frames: one opaque colour, two opaque colours, and nothing drawn. */
const opaqueSheet = () => pngOf(24, 8, (x, y) => [SPRITE[0], SPRITE[(x + y) % 2], [0, 0, 0, 0]][x >> 3]);

test("a sprite's opaque tiles keep every colour on the screen, and a sheet with nothing drawn is refused", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Opaque");
  await studio.write("assets/title.png", background());
  await studio.write("assets/dots.png", opaqueSheet());
  await studio.write("assets/none.png", pngOf(8, 8, () => [0, 0, 0, 0]));
  const empty = await studio.attempt("graphics_to_c", { sourcePath: "assets/none.png", outputPath: "src/none.c", kind: "sprite" });
  assert.equal(empty.structuredContent.code, "PICTURE_EMPTY", empty.structuredContent.error);
  const title = await studio.call("graphics_to_c", { sourcePath: "assets/title.png", outputPath: "src/title.c", kind: "background" });
  const dots = await studio.call("graphics_to_c", {
    sourcePath: "assets/dots.png",
    outputPath: "src/dots.c",
    kind: "sprite",
    frameWidth: 8,
    frameHeight: 8,
    banked: true,
  });
  await studio.write("src/main.c", cMain([title.include, dots.include, dots.use], `${title.use} show_dots(0, 0, 40, 40); show_dots(1, 1, 100, 90);`));
  const png = await shown(studio);
  const objects = (await studio.call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  assert.deepEqual(objects.map((object) => object.index), [0, 1]);
  const [picture, frames] = await Promise.all(["title", "dots"].map(async (name) => PNG.sync.read(await readFile(path.join(studio.root, `assets/${name}.png`)))));
  const expected = (x, y) => {
    for (const [frame, object] of objects.entries()) {
      const [spriteX, spriteY] = [x - object.x, y - object.y];
      if (spriteX >= 0 && spriteX < 8 && spriteY >= 0 && spriteY < 8) return [frames.data, (spriteY * 24 + frame * 8 + spriteX) * 4];
    }
    return [picture.data, (y * 160 + x) * 4];
  };
  assert.deepEqual(differences(png, expected), { count: 0, first: [] });
  await studio.call("emulator_close");
});

const KEY = [0x65, 0xff, 0x00, 255];
/** One frame of 16 × 16 in three colours on the transparent green. */
const keyedSheet = () => pngOf(16, 16, (x, y) => (x < 3 || y < 2 ? KEY : SPRITE[(x + y) % 3]));

test("a sprite drawn on the transparent green converts, and the green shows the background behind it", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Keyed");
  await studio.write("assets/title.png", background());
  await studio.write("assets/hero.png", keyedSheet());
  const title = await studio.call("graphics_to_c", { sourcePath: "assets/title.png", outputPath: "src/title.c", kind: "background" });
  const hero = await studio.call("graphics_to_c", { sourcePath: "assets/hero.png", outputPath: "src/hero.c", kind: "sprite" });
  assert.equal(hero.palettes, 1);
  const show = hero.use.replace("[frame]", "[0]").replaceAll("first", "0").replace(", x, y)", ", 80, 72)");
  await studio.write("src/main.c", cMain([title.include, hero.include], `${title.use} ${show}`));
  const png = await shown(studio);
  const drawn = (data, offset) => !KEY.every((channel, index) => data[offset + index] === channel);
  const expected = await backgroundWithSprite(studio, "assets/title.png", "assets/hero.png", 0, drawn);
  assert.deepEqual(differences(png, expected), { count: 0, first: [] });
  await studio.call("emulator_close");
});

test("a tile in five colours gets the diagnostic, where png2asset alone stops with nothing said", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const five = [...PALETTES[0], [0, 255, 0, 255]];
  await studio.write("assets/five.png", pngOf(16, 8, (x) => five[x % 5]));
  const refused = await studio.attempt("graphics_to_c", {
    sourcePath: "assets/five.png",
    outputPath: "src/five.c",
    kind: "background",
  });
  assert.equal(refused.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(refused.structuredContent.error, /Tile \(0, 0\) uses 5 opaque RGB555 colors.*graphics_reduce/);
  assert.equal(existsSync(path.join(studio.root, "src/five.c")), false);
  const alone = spawnSync(tools.gbdkAssetConverter, ["five.png", "-map", "-use_map_attributes", "-o", "five.c"], {
    cwd: path.join(studio.root, "assets"),
    encoding: "utf8",
  });
  assert.ok(alone.status !== 0 || alone.signal !== null, "png2asset alone fails on it");
});

test("a painting fitted with graphics_reduce, made C and built shows as it was reduced", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write(
    "assets/painting.png",
    pngOf(320, 240, (x, y) => {
      const [u, v] = [x / 320, y / 240];
      if (Math.hypot(u - 0.7, v - 0.3) < 0.12) return [250, 220 - 80 * v, 90, 255];
      if (v > 0.6 + 0.08 * Math.sin(u * 9)) return [40 + 90 * u, 120 - 60 * (v - 0.6), 60 + 40 * Math.sin(u * 40) ** 2, 255];
      return [70 + 150 * v, 110 + 60 * u, 200 - 90 * v, 255];
    }),
  );
  const reduced = await studio.call("graphics_reduce", { sourcePath: "assets/painting.png", outputPath: "assets/title.png" });
  assert.equal(reduced.analysis.status, "valid");
  const title = await studio.call("graphics_to_c", {
    sourcePath: "assets/title.png",
    outputPath: "src/title.c",
    kind: "background",
    banked: true,
  });
  assert.ok(title.palettes <= 8 && title.tiles <= 256, JSON.stringify(title));
  await studio.write("src/main.c", cMain([title.include, title.use], "show_title();"));
  const png = await shown(studio);
  const picture = PNG.sync.read(await readFile(path.join(studio.root, "assets/title.png")));
  assert.deepEqual(
    differences(png, (x, y) => [picture.data, (y * 160 + x) * 4]),
    { count: 0, first: [] },
  );
  await studio.call("emulator_close");
});

/** Two frames of 8 × 16 sprites, each sprite's top and bottom tiles in the same three colours, with a clear column. */
const tallSheet = () => pngOf(16, 16, (x, y) => (x % 8 === 0 ? [0, 0, 0, 0] : SPRITE[(x + y + (x >> 3)) % 3]));

test("an 8×16 sprite sheet made C shows on the screen as drawn, one object a sprite", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Tall");
  await studio.write("assets/tall.png", tallSheet());
  const tall = await studio.call("graphics_to_c", {
    sourcePath: "assets/tall.png",
    outputPath: "src/tall.c",
    kind: "sprite",
    frameWidth: 8,
    frameHeight: 16,
    spriteMode: "8x16",
  });
  assert.deepEqual([tall.frames, tall.spriteMode, tall.palettes], [2, "8x16", 1]);
  const show = tall.use.replace("[frame]", "[1]").replaceAll("first", "0").replace(", x, y)", ", 80, 72)");
  await studio.write("src/main.c", cMain([tall.include], show));
  const png = await shown(studio);
  const objects = (await studio.call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  assert.equal(objects.length, 1, JSON.stringify(objects));
  const [{ x: left, y: top }] = objects;
  const frames = PNG.sync.read(await readFile(path.join(studio.root, "assets/tall.png")));
  const found = [];
  for (let y = 0; y < 16; y += 1) {
    for (let x = 1; x < 8; x += 1) {
      const [want, got] = [rgb555(frames.data, (y * 16 + 8 + x) * 4), rgb555(png.data, ((top + y) * 160 + left + x) * 4)];
      if (want !== got) found.push(`(${x}, ${y}) ${got} not ${want}`);
    }
  }
  assert.deepEqual(found, []);
  await studio.call("emulator_close");
});

test("a tile png2asset counts in four colours at a level's edge converts and shows; one in five is refused", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Levels");
  const reds = (values) => pngOf(160, 144, (x) => [values[x % values.length], 0, 0, 255]);
  await studio.write("assets/edge.png", reds([4, 5, 24, 40, 56]));
  await studio.write("assets/five.png", reds([7, 8, 24, 40, 56]));
  const refused = await studio.attempt("graphics_to_c", { sourcePath: "assets/five.png", outputPath: "src/five.c", kind: "background" });
  assert.equal(refused.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  const alone = spawnSync(tools.gbdkAssetConverter, ["five.png", "-map", "-use_map_attributes", "-o", "five.c"], {
    cwd: path.join(studio.root, "assets"),
  });
  assert.ok(alone.status !== 0 || alone.signal !== null, "png2asset alone fails on it");
  const edge = await studio.call("graphics_to_c", { sourcePath: "assets/edge.png", outputPath: "src/edge.c", kind: "background" });
  assert.equal(edge.palettes, 1);
  await studio.write("src/main.c", cMain([edge.include], edge.use));
  const png = await shown(studio);
  const picture = PNG.sync.read(await readFile(path.join(studio.root, "assets/edge.png")));
  assert.deepEqual(
    differences(png, (x, y) => [picture.data, (y * 160 + x) * 4]),
    { count: 0, first: [] },
  );
  await studio.call("emulator_close");
});

test("two pictures made C with one name do not link: the second is refused, naming the first", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Names");
  await studio.write("assets/tiles.png", background());
  const forest = await studio.call("graphics_to_c", {
    sourcePath: "assets/tiles.png",
    outputPath: "src/forest/tiles.c",
    kind: "background",
  });
  const refused = await studio.attempt("graphics_to_c", {
    sourcePath: "assets/tiles.png",
    outputPath: "src/cave/tiles.c",
    kind: "background",
  });
  assert.equal(refused.structuredContent.code, "OUTPUT_NAME_TAKEN");
  assert.match(refused.structuredContent.error, /src\/forest\/tiles\.c is already a picture made C named tiles/);
  for (const extension of ["c", "h"]) {
    await studio.write(`src/cave/tiles.${extension}`, await readFile(path.join(studio.root, `src/forest/tiles.${extension}`)));
  }
  await studio.write("src/main.c", cMain([forest.include], forest.use));
  const build = await studio.call("rom_build");
  assert.equal(build.success, false);
  assert.match(await readFile(build.logPath, "utf8"), /Multiple definition of _tiles_tiles/i);
});
