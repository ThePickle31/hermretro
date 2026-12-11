import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { PNG } from "pngjs";

import { DESCRIPTOR, cGame, engineServer, pngOf } from "./c-game-fixture.mjs";
import { copyStarter } from "./support.mjs";

const QUAD = [
  [255, 255, 255, 255],
  [255, 0, 0, 255],
  [0, 0, 255, 255],
  [0, 0, 0, 255],
];
/** 160 × 144 in four colours, every tile its own: 360 tiles. */
function busy() {
  let seed = 7;
  return pngOf(160, 144, () => QUAD[((seed = (seed * 1103515245 + 12345) & 0x7fffffff) >> 16) % 4]);
}
/** A sky fading to hills under a sun: smooth colour everywhere, as a painting has. */
const painting = () =>
  pngOf(320, 240, (x, y) => {
    const [u, v] = [x / 320, y / 240];
    if (Math.hypot(u - 0.7, v - 0.3) < 0.12) return [250, 220 - 80 * v, 90, 255];
    if (v > 0.6 + 0.08 * Math.sin(u * 9)) return [40 + 90 * u, 120 - 60 * (v - 0.6), 60 + 40 * Math.sin(u * 40) ** 2, 255];
    return [70 + 150 * v, 110 + 60 * u, 200 - 90 * v, 255];
  });
/** 16 × 16 of four different 8 × 8 tiles. */
function sprite() {
  return pngOf(16, 16, (x, y) => {
    const quarter = (x >> 3) + 2 * (y >> 3);
    return (x + quarter) % 8 === y % 8 ? [0, 0, 0, 0] : QUAD[1 + (quarter % 3)];
  });
}
const FILES = { "assets/busy.png": busy(), "assets/painting.png": painting(), "assets/hero.png": sprite() };
const RAW = new Set(Array.from({ length: 32 }, (_, channel) => Math.round((channel * 255) / 31)));

function ok(result) {
  assert.notEqual(result.isError, true, result.content[0].text);
  return result.structuredContent;
}
function refused(result, code, said) {
  assert.equal(result.isError, true, "refused");
  assert.equal(result.structuredContent.code, code, result.structuredContent.error);
  if (said) assert.match(result.structuredContent.error, said);
}
async function cStudio(t) {
  const game = await cGame(t, FILES);
  return { root: game.root, call: await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot) };
}
async function gbStudio(t) {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  await mkdir(path.join(root, "art"));
  for (const [file, bytes] of Object.entries(FILES)) await writeFile(path.join(root, "art", path.basename(file)), bytes);
  return { root, call: await engineServer(t, project, undefined) };
}
const pixels = async (file) => PNG.sync.read(await readFile(file)).data;

test("graphics_analyze on a C game holds a picture to the hardware's 256 tiles, with no colour mode", async (t) => {
  const { call } = await cStudio(t);
  const analyze = (input) => call("graphics_analyze", input);
  const tooMany = ok(await analyze({ assetPath: "assets/busy.png" }));
  assert.deepEqual([tooMany.tileBudget.limit, tooMany.tileBudget.used, tooMany.tileBudget.exceeded], [256, 360, true]);
  assert.deepEqual(
    tooMany.violations.filter((violation) => violation.code === "TILE_BUDGET_EXCEEDED").map((violation) => violation.message),
    ["Image uses 360 different tiles, more than the 256 a tile number can name."],
  );
  const painted = ok(await analyze({ assetPath: "assets/painting.png" }));
  assert.equal(painted.tileBudget.limit, 256);
  assert.equal(painted.valid, false);
  const hero = ok(await analyze({ assetPath: "assets/hero.png", kind: "sprite" }));
  assert.deepEqual([hero.tileBudget.limit, hero.tileBudget.used, hero.valid], [256, 4, true]);
  refused(await analyze({ assetPath: "assets/busy.png", colorMode: "color" }), "INVALID_INPUT", /always a colour game/);
});

test("graphics_analyze on a GB Studio project keeps GB Studio's budgets", async (t) => {
  const { call } = await gbStudio(t);
  const tooMany = ok(await call("graphics_analyze", { assetPath: "art/busy.png" }));
  assert.deepEqual([tooMany.tileBudget.limit, tooMany.tileBudget.mode], [192, "mixed"]);
  assert.match(tooMany.violations.at(-1).message, /exceeding the 192-tile native mixed mode budget/);
  assert.equal(ok(await call("graphics_analyze", { assetPath: "art/busy.png", colorMode: "color" })).tileBudget.limit, 384);
  assert.equal(ok(await call("graphics_analyze", { assetPath: "art/hero.png", kind: "sprite" })).tileBudget.used, 4);
});

test("graphics_reduce on a C game draws in raw 15-bit colours within 256 tiles and eight palettes", async (t) => {
  const { root, call } = await cStudio(t);
  const reduce = (input) => call("graphics_reduce", { sourcePath: "assets/painting.png", ...input });
  const result = ok(await reduce({ outputPath: "assets/title.png" }));
  assert.equal(result.analysis.status, "valid");
  assert.equal(result.analysis.tileBudget.limit, 256);
  assert.ok(result.palettes <= 8 && result.palettes > 1, `palettes: ${result.palettes}`);
  const drawn = await pixels(path.join(root, "assets/title.png"));
  assert.ok(drawn.every((channel, index) => index % 4 === 3 || RAW.has(channel)), "every colour is a raw 15-bit one");
  const busy = ok(await call("graphics_reduce", { sourcePath: "assets/busy.png", outputPath: "art/busy.png" }));
  assert.ok(busy.analysis.tileBudget.used <= 256 && busy.mergedTiles > 0, JSON.stringify(busy.analysis.tileBudget));
  assert.equal(ok(await reduce({ outputPath: "art/few.png", maxTiles: 40 })).analysis.tileBudget.used <= 40, true);

  refused(await reduce({ outputPath: "src/title.png" }), "INVALID_REDUCE_PATH", /outside src\/: .*graphics_to_c/);
  refused(await reduce({ outputPath: "build/title.png" }), "INVALID_REDUCE_PATH", /outside build\//);
  refused(await reduce({ outputPath: "art/big.png", maxTiles: 300 }), "INVALID_REDUCE_SIZE", /written in C's background holds at most 256/);
  assert.equal(existsSync(path.join(root, "src/title.png")) || existsSync(path.join(root, "art/big.png")), false);
});

test("graphics_reduce on a GB Studio project keeps its colour correction, budget and folders", async (t) => {
  const { root, call } = await gbStudio(t);
  const result = ok(await call("graphics_reduce", { sourcePath: "art/painting.png", outputPath: "art/title.png" }));
  assert.deepEqual([result.analysis.tileBudget.limit, result.analysis.tileBudget.mode], [384, "color"]);
  const drawn = await pixels(path.join(root, "art/title.png"));
  assert.ok(drawn.some((channel, index) => index % 4 !== 3 && !RAW.has(channel)), "colours as the screen shows them");
  refused(
    await call("graphics_reduce", { sourcePath: "art/painting.png", outputPath: "assets/title.png" }),
    "INVALID_REDUCE_PATH",
    /asset_import/,
  );
});

test("a game whose project file is GBDK.JSON is a C game to every picture tool", async (t) => {
  const game = await cGame(t, { ...FILES, "gbdk.json": undefined, "GBDK.JSON": JSON.stringify(DESCRIPTOR) });
  if (!(await readdir(game.root)).includes("GBDK.JSON")) {
    return t.skip("this filesystem does not keep the case of GBDK.JSON");
  }
  const call = await engineServer(t, path.join(game.root, "GBDK.JSON"), game.toolchainRoot);
  assert.equal(ok(await call("graphics_analyze", { assetPath: "assets/busy.png" })).tileBudget.limit, 256);
  const reduced = ok(await call("graphics_reduce", { sourcePath: "assets/painting.png", outputPath: "art/title.png" }));
  assert.equal(reduced.analysis.tileBudget.limit, 256);
  const converted = ok(
    await call("graphics_to_c", { sourcePath: "art/title.png", outputPath: "src/title.c", kind: "background" }),
  );
  assert.deepEqual(converted.files, ["src/title.c", "src/title.h"]);
});
