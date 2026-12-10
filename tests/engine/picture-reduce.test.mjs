import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { deflateSync } from "node:zlib";
import { PNG } from "pngjs";

import { reducePictureFile } from "../../engine/src/assets/picture-reduce.js";
import { chromaticDisplayColor } from "../../engine/src/graphics/palettes.js";
import { coverCrop, reducePicture, studioPalettes } from "../../engine/src/graphics/reduce.js";
import { copyStarter } from "./support.mjs";

function picture(width, height, color) {
  const data = Buffer.alloc(width * height * 4, 255);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      data.set(color(x / width, y / height), (y * width + x) * 4);
    }
  }
  return { width, height, data };
}
/** A sky fading down to hills, a sun and a striped foreground: smooth colour everywhere, as a painting has. */
function painting(width = 400, height = 300) {
  return picture(width, height, (x, y) => {
    const sun = Math.hypot(x - 0.7, y - 0.3) < 0.12;
    const hill = y > 0.6 + 0.08 * Math.sin(x * 9);
    if (sun) return [250, 220 - 80 * y, 90];
    if (hill) return [40 + 90 * x, 120 - 60 * (y - 0.6), 60 + 40 * Math.sin(x * 40) ** 2];
    return [70 + 150 * y, 110 + 60 * x, 200 - 90 * y];
  });
}
/** Stripes of flat colour two tiles wide: no tile shows more than one colour. */
function flats(width = 160, height = 144) {
  return picture(width, height, (x, y) => {
    const stripe = Math.floor(x * 10) + 10 * Math.floor(y * 3);
    return [(stripe * 53) % 256, (stripe * 97) % 256, (stripe * 151) % 256];
  });
}
/** Bands of unrelated colours with ripples: tiles of different palettes that look alike. */
function bands(width = 160, height = 144) {
  return picture(width, height, (x, y) => {
    const band = Math.floor(y * 6 + Math.sin(x * 30) * 0.8);
    const wave = Math.sin(x * 250 + band) ** 2;
    return [(band * 670 + 90 * wave) % 256, (band * 131 + 600 * x) % 256, (band * 290 + 120 * wave * y) % 256];
  });
}
function tiles(image) {
  const found = [];
  for (let top = 0; top < image.height; top += 8) {
    for (let left = 0; left < image.width; left += 8) {
      const colors = [];
      for (let y = top; y < top + 8; y += 1) {
        for (let x = left; x < left + 8; x += 1) {
          const offset = (y * image.width + x) * 4;
          colors.push(image.data.subarray(offset, offset + 3).join(","));
        }
      }
      found.push(colors);
    }
  }
  return found;
}
const LIMITS = { width: 160, height: 144, palettes: 7, maxTiles: 384, shown: true };

test("a painting comes out at the asked size with four colours a tile and palettes GB Studio can hold", () => {
  const reduced = reducePicture(painting(), LIMITS);
  const found = tiles(reduced.image);
  assert.deepEqual([reduced.image.width, reduced.image.height, found.length], [160, 144, 360]);
  assert.ok(found.every((colors) => new Set(colors).size <= 4));
  assert.equal(studioPalettes(found.map((colors) => new Set(colors))), reduced.palettes);
  assert.ok(reduced.palettes <= 7);
  assert.ok(new Set(found.flat()).size > 12, "a painting keeps more colours than two palettes hold");
});

test("flat colours, where no tile shows a whole palette, still pack into the palettes asked for", () => {
  const reduced = reducePicture(flats(), { ...LIMITS, palettes: 3 });
  assert.ok(studioPalettes(tiles(reduced.image).map((colors) => new Set(colors))) <= 3);
});

test("GB Studio groups tiles in reading order, so small tiles met first cost a palette", () => {
  const whole = [new Set(["a", "b", "c", "d"]), new Set(["w", "x", "y", "z"])];
  assert.equal(studioPalettes([...whole, new Set(["a"]), new Set(["w"])]), 2);
  assert.equal(studioPalettes([new Set(["a"]), new Set(["w"]), ...whole]), 3);
});

test("the tiles kept stay within the budget, and the palettes still hold", () => {
  assert.equal(reducePicture(painting(), LIMITS).mergedTiles, 0);
  for (const [source, palettes, maxTiles] of [
    [painting(), 7, 90],
    [painting(), 8, 8],
    [bands(), 7, 40],
    [bands(), 4, 24],
  ]) {
    const reduced = reducePicture(source, { ...LIMITS, palettes, maxTiles });
    const found = tiles(reduced.image);
    assert.ok(new Set(found.map(String)).size <= maxTiles);
    assert.ok(reduced.mergedTiles > 0);
    assert.ok(studioPalettes(found.map((colors) => new Set(colors))) <= palettes);
  }
});

test("the same picture gives the same result", () => {
  assert.deepEqual(reducePicture(painting(), LIMITS).image.data, reducePicture(painting(), LIMITS).image.data);
});

test("colours are ones the screen shows, or raw 15-bit ones without colour correction", () => {
  const shown = new Set();
  for (let raw = 0; raw < 32 ** 3; raw += 1) {
    shown.add(chromaticDisplayColor((raw & 31) << 3, ((raw >> 5) & 31) << 3, (raw >> 10) << 3).join(","));
  }
  assert.ok(tiles(reducePicture(painting(), LIMITS).image).flat().every((color) => shown.has(color)));
  const levels = new Set(Array.from({ length: 32 }, (_, level) => String(Math.round((level * 255) / 31))));
  const raw = tiles(reducePicture(painting(), { ...LIMITS, shown: false }).image).flat();
  assert.ok(raw.every((color) => color.split(",").every((channel) => levels.has(channel))));
});

test("a picture of another shape is cropped about its centre", () => {
  assert.deepEqual(coverCrop(400, 180, 160, 144), { x: 100, y: 0, width: 200, height: 180 });
  assert.deepEqual(coverCrop(300, 600, 160, 144), { x: 0, y: 165, width: 300, height: 270 });
  const wide = reducePicture(painting(900, 300), LIMITS);
  assert.deepEqual(wide.crop, { x: 283, y: 0, width: 333, height: 300 });
});

async function project(t, settings = {}) {
  const root = await realpath(path.dirname(await copyStarter(t)));
  const file = path.join(root, "project/settings.gbsres");
  await writeFile(file, JSON.stringify({ ...JSON.parse(await readFile(file, "utf8")), ...settings }));
  const png = new PNG({ width: 400, height: 300 });
  png.data = painting().data;
  await mkdir(path.join(root, "art"));
  await writeFile(path.join(root, "art/painting.png"), PNG.sync.write(png));
  return root;
}
const CALL = { sourcePath: "art/painting.png", outputPath: "art/backgrounds/hills.png" };

test("the tool writes a new PNG the import accepts, and never writes over one", async (t) => {
  const root = await project(t);
  const result = await reducePictureFile(root, CALL);
  const written = PNG.sync.read(await readFile(path.join(root, CALL.outputPath)));
  assert.deepEqual([written.width, written.height], [160, 144]);
  assert.equal(result.analysis.status, "valid");
  assert.deepEqual(result.source, {
    path: "art/painting.png",
    width: 400,
    height: 300,
    crop: { x: 33, y: 0, width: 333, height: 300 },
  });
  await assert.rejects(reducePictureFile(root, CALL), { code: "ASSET_ALREADY_EXISTS" });
  assert.deepEqual(PNG.sync.read(await readFile(path.join(root, CALL.outputPath))).data, written.data);
});

test("a picture given as its bytes is kept beside the output, and both are written or neither", async (t) => {
  const root = await project(t);
  const bytes = await readFile(path.join(root, "art/painting.png"));
  const given = { sourcePng: bytes.toString("base64"), outputPath: "art/backgrounds/hills.png" };
  const result = await reducePictureFile(root, given);
  assert.equal(result.source.path, "art/backgrounds/hills.source.png");
  assert.deepEqual(await readFile(path.join(root, result.source.path)), bytes);
  const fromFile = await reducePictureFile(root, { ...CALL, outputPath: "art/b.png" });
  assert.deepEqual(await readFile(path.join(root, given.outputPath)), await readFile(fromFile.outputPath));

  await writeFile(path.join(root, "art/taken.png"), "kept");
  await assert.rejects(reducePictureFile(root, { ...given, outputPath: "art/taken.png" }), {
    code: "ASSET_ALREADY_EXISTS",
  });
  assert.equal(await readFile(path.join(root, "art/taken.png"), "utf8"), "kept");
  assert.equal(existsSync(path.join(root, "art/taken.source.png")), false);
  await writeFile(path.join(root, "art/new.source.png"), "an earlier picture");
  await assert.rejects(reducePictureFile(root, { ...given, outputPath: "art/new.png" }), {
    code: "ASSET_ALREADY_EXISTS",
  });
  assert.equal(await readFile(path.join(root, "art/new.source.png"), "utf8"), "an earlier picture");
  assert.equal(existsSync(path.join(root, "art/new.png")), false);

  const refused = (input, error) => assert.rejects(reducePictureFile(root, { outputPath: "art/c.png", ...input }), error);
  await refused({}, { code: "INVALID_INPUT" });
  await refused({ ...given, sourcePath: "art/painting.png" }, { code: "INVALID_INPUT" });
  await refused({ sourcePng: Buffer.from("not a picture at all, however long").toString("base64") }, /not a valid PNG/);
  await refused({ ...given, width: 164 }, { code: "INVALID_REDUCE_SIZE" });
  assert.equal(existsSync(path.join(root, "art/c.png")) || existsSync(path.join(root, "art/c.source.png")), false);
  await refused({ ...given, outputPath: "Build/title.png" }, { code: "INVALID_REDUCE_PATH" });
  await assert.rejects(reducePictureFile(root, { ...given, outputPath: "../title.png" }));
  assert.equal(existsSync(path.join(root, "Build")) || existsSync(path.join(root, "../title.source.png")), false);
});

function crc32(bytes) {
  let crc = ~0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return ~crc >>> 0;
}
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const framed = Buffer.alloc(body.length + 8);
  framed.writeUInt32BE(data.length, 0);
  body.copy(framed, 4);
  framed.writeUInt32BE(crc32(body), body.length + 4);
  return framed;
}
/** A PNG of these chunks after its header: 8 bits a channel, RGBA. */
function pngOf(width, height, interlace, ...chunks) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 6, 0, 0, interlace], 8);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    ...chunks,
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

test("a large picture written in many small chunks is read", async (t) => {
  const root = await project(t);
  const row = Buffer.alloc(1024 * 4 + 1, 200);
  row[0] = 0;
  const rows = deflateSync(Buffer.concat(Array(1024).fill(row)), { level: 0 });
  const pieces = [];
  for (let offset = 0; offset < rows.length; offset += 512) {
    pieces.push(chunk("IDAT", rows.subarray(offset, offset + 512)));
  }
  assert.ok(pieces.length > 8000);
  const given = { sourcePng: pngOf(1024, 1024, 0, ...pieces).toString("base64"), outputPath: "art/flat.png" };
  assert.equal((await reducePictureFile(root, given)).analysis.status, "valid");
});

test("an interlaced picture that inflates past its own size is refused before it is decoded", async (t) => {
  const root = await project(t);
  const swollen = pngOf(8, 8, 1, chunk("IDAT", deflateSync(Buffer.alloc(8 * 1024 * 1024))));
  await assert.rejects(reducePictureFile(root, { sourcePng: swollen.toString("base64"), outputPath: "art/s.png" }), {
    code: "ERR_BUFFER_TOO_LARGE",
  });
  await writeFile(path.join(root, "art/swollen.png"), swollen);
  await assert.rejects(reducePictureFile(root, { sourcePath: "art/swollen.png", outputPath: "art/s.png" }), {
    code: "ERR_BUFFER_TOO_LARGE",
  });
  assert.equal(existsSync(path.join(root, "art/s.png")) || existsSync(path.join(root, "art/s.source.png")), false);
});

test("the tool keeps out of the project's own folders and within a background's limits", async (t) => {
  const root = await project(t);
  const refused = (input, code) => assert.rejects(reducePictureFile(root, { ...CALL, ...input }), { code });
  await refused({ outputPath: "assets/backgrounds/hills.png" }, "INVALID_REDUCE_PATH");
  await refused({ outputPath: "art/hills.jpg" }, "INVALID_REDUCE_PATH");
  await refused({ width: 2040, height: 2040 }, "INVALID_REDUCE_SIZE");
  await refused({ width: 164 }, "INVALID_REDUCE_SIZE");
  const mixed = await project(t, { colorMode: "mixed" });
  await assert.rejects(reducePictureFile(mixed, { ...CALL, maxTiles: 200 }), { code: "INVALID_REDUCE_SIZE" });
  assert.ok((await reducePictureFile(mixed, CALL)).analysis.tileBudget.used <= 192);
  const mono = await project(t, { colorMode: "mono" });
  await assert.rejects(reducePictureFile(mono, CALL), { code: "REDUCE_NEEDS_COLOR" });
});
