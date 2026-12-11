import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { inflateSync } from "node:zlib";

import { PNG } from "pngjs";

import { C_ANALYSIS, converterChannel } from "../../engine/src/graphics/c-limits.js";
import { analyzeGraphicsImage } from "../../engine/src/graphics/graphics.js";
import { cGame, engineServer, pngOf } from "./c-game-fixture.mjs";

const CLEAR = [0, 0, 0, 0];
const KEY = [0x65, 0xff, 0x00, 255];
const [A, B, C, D, E, F] = [
  [255, 0, 0, 255],
  [0, 255, 0, 255],
  [0, 0, 255, 255],
  [255, 255, 0, 255],
  [0, 255, 255, 255],
  [255, 0, 255, 255],
];
/** One 8 × 8 tile whose columns run through these reds. */
const reds = (values) => pngOf(8, 8, (x) => [values[x % values.length], 0, 0, 255]);
const FINDING = reds([7, 8, 24, 40, 56]);
const BOUNDARY = reds([4, 5, 24, 40, 56]);
/** One 8 × 8 tile in three colours on the transparent green. */
const KEYED = pngOf(8, 8, (x, y) => (x < 2 ? KEY : [A, B, C][(x + y) % 3]));
/** One 8 × 16 sprite: three colours on top, three others below. */
const TALL = pngOf(8, 16, (x, y) => (x === 0 ? CLEAR : (y < 8 ? [A, B, C] : [D, E, F])[x % 3]));
/** Three 8 × 16 sprites: the first's two halves fit two others' palettes apart, and need one of their own together. */
const SHARED = pngOf(24, 16, (x, y) => {
  const object = x >> 3;
  if (y >= 8) return object === 0 ? C : CLEAR;
  return [[A, B], [A, B, D], [C, E, F]][object][x % (object === 0 ? 2 : 3)];
});

/** Twelve tiles in colours {a,b}, {c,d}, {a,b,e}, {c,d,f}, three times over in other colours: two palettes each time,
 * where png2asset's own first fit in tile order takes three. */
const COLOUR = (copy, k) => [8 * (copy * 6 + k + 1), 64 + 8 * k, 200 - 16 * copy, 255];
const FIRST_FIT = pngOf(96, 8, (x, y) => {
  const sets = [[0, 1], [2, 3], [0, 1, 4], [2, 3, 5]][(x >> 3) % 4];
  return COLOUR(x >> 5, sets[(x + y) % sets.length]);
});
/** Sixty tiles, each in two of 32 colours: the palette search runs out of time with 20 palettes in hand. */
const SEARCHED = (() => {
  let seed = 2;
  const random = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) >> 16;
  const pairs = Array.from({ length: 60 }, () => {
    const pair = new Set();
    while (pair.size < 2) pair.add(random() % 32);
    return [...pair];
  });
  return pngOf(480, 8, (x, y) => {
    const k = pairs[x >> 3][(x + y) % 2];
    return [8 * k, 255 - 8 * k, (k * 37) & 0xf8, 255];
  });
})();

/** An indexed PNG of 8-bit indices, as graphics_to_c gives png2asset: each pixel's index and the palette's entries. */
function indexed(png) {
  const chunks = {};
  for (let offset = 8; offset < png.length; offset += png.readUInt32BE(offset) + 12) {
    const type = png.toString("ascii", offset + 4, offset + 8);
    chunks[type] = Buffer.concat([chunks[type] ?? Buffer.alloc(0), png.subarray(offset + 8, offset + 8 + png.readUInt32BE(offset))]);
  }
  const width = chunks.IHDR.readUInt32BE(0);
  assert.deepEqual([...chunks.IHDR.subarray(8, 10)], [8, 3], "8-bit indices");
  const rows = inflateSync(chunks.IDAT);
  return {
    index: (x, y) => rows[y * (width + 1) + 1 + x],
    entries: Array.from({ length: chunks.PLTE.length / 3 }, (_, entry) => [
      ...chunks.PLTE.subarray(entry * 3, entry * 3 + 3),
      chunks.tRNS[entry],
    ]),
  };
}
/** The PNG png2asset was given for each conversion, read as indexed. */
const given = async (game) =>
  (await game.conversions()).map((conversion) => ({ args: conversion.args, ...indexed(Buffer.from(conversion.png, "base64")) }));

const analysis = (png, options) => analyzeGraphicsImage(PNG.sync.read(png), "assets/art.png", options);
const C_SPRITE = (spriteMode) => ({ ...C_ANALYSIS, kind: "sprite", spriteMode });
const STUDIO_SPRITE = { colorMode: "color", kind: "sprite", spriteMode: "8x16" };
const colorErrors = (result) =>
  result.violations.filter((violation) => violation.code.endsWith("COLOR_LIMIT")).map((violation) => violation.message);

async function studio(t) {
  const game = await cGame(t, {
    "assets/finding.png": FINDING,
    "assets/boundary.png": BOUNDARY,
    "assets/tall.png": TALL,
  });
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  return (input) => call("graphics_to_c", { kind: "background", ...input });
}

test("a C game counts a tile's colours as png2asset does, a channel's top five bits; GB Studio still rounds", () => {
  assert.deepEqual(colorErrors(analysis(FINDING, { ...C_ANALYSIS, kind: "background" })), [
    "Tile (0, 0) uses 5 opaque RGB555 colors; background tiles allow at most 4.",
  ]);
  assert.equal(analysis(BOUNDARY, { ...C_ANALYSIS, kind: "background" }).valid, true);
  assert.deepEqual(analysis(BOUNDARY, { ...C_ANALYSIS, kind: "background" }).rgb555Colors, [
    "#000000",
    "#190000",
    "#290000",
    "#3a0000",
  ]);

  assert.equal(analysis(FINDING, { colorMode: "color", kind: "background" }).valid, true);
  assert.deepEqual(colorErrors(analysis(BOUNDARY, { colorMode: "color", kind: "background" })), [
    "Tile (0, 0) uses 5 opaque RGB555 colors; background tiles allow at most 4.",
  ]);
});

test("graphics_to_c refuses the tile png2asset cannot hold and converts the one it can, at a level's edge", async (t) => {
  const toC = await studio(t);
  const finding = await toC({ sourcePath: "assets/finding.png", outputPath: "src/finding.c" });
  assert.equal(finding.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(finding.structuredContent.error, /Tile \(0, 0\) uses 5 opaque RGB555 colors/);
  const boundary = await toC({ sourcePath: "assets/boundary.png", outputPath: "src/boundary.c" });
  assert.notEqual(boundary.isError, true, boundary.content[0].text);
});

test("an 8×16 sprite in a C game holds one palette for both its tiles; as 8×8 sprites, or in GB Studio, the tiles stand apart", async (t) => {
  assert.deepEqual(colorErrors(analysis(TALL, C_SPRITE("8x16"))), [
    "Tiles (0, 0) and (0, 1), one 8×16 sprite with one palette, use 6 opaque RGB555 colors; sprite tiles allow at most 3 plus transparency.",
  ]);
  assert.equal(analysis(TALL, C_SPRITE("8x8")).valid, true);
  assert.equal(analysis(TALL, STUDIO_SPRITE).valid, true);

  assert.deepEqual(
    [C_SPRITE("8x16"), C_SPRITE("8x8"), STUDIO_SPRITE].map((options) => analysis(SHARED, options).paletteFamilies),
    [3, 2, 2],
  );

  const toC = await studio(t);
  const tall = await toC({ sourcePath: "assets/tall.png", outputPath: "src/tall.c", kind: "sprite", spriteMode: "8x16" });
  assert.equal(tall.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(tall.structuredContent.error, /one 8×16 sprite with one palette, use 6 .*three colours and transparency/);
  const apart = await toC({ sourcePath: "assets/tall.png", outputPath: "src/apart.c", kind: "sprite" });
  assert.notEqual(apart.isError, true, apart.content[0].text);
});

test("a sprite's transparent green reaches png2asset fully transparent; in a background it is the colour it is", async (t) => {
  const game = await cGame(t, { "assets/keyed.png": KEYED });
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  for (const kind of ["sprite", "background"]) {
    const made = await call("graphics_to_c", { sourcePath: "assets/keyed.png", outputPath: `src/${kind}.c`, kind });
    assert.notEqual(made.isError, true, made.content[0].text);
  }
  const alphas = (await game.conversions()).map((conversion) =>
    [...PNG.sync.read(Buffer.from(conversion.png, "base64")).data.filter((_, offset) => offset % 4 === 3)],
  );
  assert.deepEqual(alphas, [Array.from({ length: 64 }, (_, pixel) => (pixel % 8 < 2 ? 0 : 255)), Array(64).fill(255)]);
  assert.ok(analysis(KEYED, { ...C_ANALYSIS, kind: "background" }).rgb555Colors.includes("#63ff00"));
});

test("png2asset is given the palettes the analysis packed, in an indexed PNG it keeps in order, each tile in one", async (t) => {
  const game = await cGame(t, { "assets/fit.png": FIRST_FIT });
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  const made = await call("graphics_to_c", { sourcePath: "assets/fit.png", outputPath: "src/fit.c", kind: "background" });
  assert.notEqual(made.isError, true, made.content[0].text);
  const [{ args, index, entries }] = await given(game);
  assert.ok(args.includes("-keep_palette_order"));
  assert.equal(entries.length, 6 * 4, "six palettes of four");
  const source = PNG.sync.read(FIRST_FIT);
  for (let tile = 0; tile < 12; tile += 1) {
    const palettes = new Set();
    for (let y = 0; y < 8; y += 1) {
      for (let x = tile * 8; x < tile * 8 + 8; x += 1) {
        palettes.add(index(x, y) >> 2);
        const pixel = source.data.subarray((y * 96 + x) * 4, (y * 96 + x) * 4 + 3);
        assert.deepEqual(entries[index(x, y)], [...pixel.map(converterChannel), 255]);
      }
    }
    assert.equal(palettes.size, 1, `tile ${tile} in one palette`);
  }
  for (const options of [{ colorMode: "color" }, C_ANALYSIS]) {
    assert.equal("paletteLayout" in analysis(FIRST_FIT, { ...options, kind: "background" }), false, "graphics_analyze is as it was");
  }
});

test("a sprite's palettes start with transparency, and an opaque tile's colours all come after it", async (t) => {
  const game = await cGame(t, { "assets/one.png": pngOf(8, 8, () => A), "assets/two.png": pngOf(8, 8, (x) => [A, B][x % 2]) });
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  for (const name of ["one", "two"]) {
    const made = await call("graphics_to_c", { sourcePath: `assets/${name}.png`, outputPath: `src/${name}.c`, kind: "sprite" });
    assert.notEqual(made.isError, true, made.content[0].text);
  }
  const [one, two] = await given(game);
  assert.deepEqual([one.entries[0][3], two.entries[0][3]], [0, 0], "the first entry is transparent");
  assert.deepEqual(one.entries[one.index(0, 0)], A);
  assert.deepEqual([two.entries[two.index(0, 0)], two.entries[two.index(1, 0)]], [A, B]);
  assert.ok([one.index(0, 0), two.index(0, 0), two.index(1, 0)].every((entry) => entry % 4 !== 0));
});

test("a picture whose palettes the search could not fit in eight is refused, never given to png2asset", async (t) => {
  const result = analysis(SEARCHED, { ...C_ANALYSIS, kind: "background" });
  assert.deepEqual([result.valid, result.validationStatus], [true, "indeterminate"]);
  const game = await cGame(t, { "assets/searched.png": SEARCHED });
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  const refused = await call("graphics_to_c", { sourcePath: "assets/searched.png", outputPath: "src/searched.c", kind: "background" });
  assert.equal(refused.structuredContent.code, "PICTURE_DOES_NOT_FIT");
  assert.match(refused.structuredContent.error, /could not be fitted into 8 palettes of four.*graphics_reduce/);
  assert.deepEqual(await game.conversions(), []);
});
