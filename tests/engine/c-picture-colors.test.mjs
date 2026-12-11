import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { PNG } from "pngjs";

import { C_ANALYSIS } from "../../engine/src/graphics/c-limits.js";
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
