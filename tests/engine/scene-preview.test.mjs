// graphics_preview_scene draws a background with automatic colours as GB Studio keeps them: each pixel its own
// colour in RGB555 when every tile fits four colours and the tiles fit eight palettes, and says plainly when the
// background does not fit, since GB Studio then gives tiles the closest colours of a palette.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { PNG } from "pngjs";

import { previewSceneGraphics } from "../../engine/src/graphics/scene-render.js";
import { copyStarter } from "./support.mjs";

const SCENE = "12f07015-0a42-504a-8d39-3f689e13ad3a";
const BACKGROUND = "assets/backgrounds/workshop.png";
// Eight palettes of two colours each, one per band of tile rows; the low bits of each channel are lost in RGB555.
const BANDS = [
  [0x1f, 0x3a, 0x5c],
  [0xe2, 0x4b, 0x13],
  [0x2d, 0x9c, 0x46],
  [0xf5, 0xd1, 0x40],
  [0x70, 0x2a, 0x8f],
  [0x11, 0x77, 0xc5],
  [0xc8, 0xc8, 0xc8],
  [0x8a, 0x55, 0x2b],
];

/** The starter with its background set to automatic colours and drawn by paint(x, y): its project file. */
async function automaticStarter(t, paint) {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const metadataPath = path.join(root, `${BACKGROUND}.gbsres`);
  const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
  await writeFile(metadataPath, JSON.stringify({ ...metadata, autoColor: true }, null, 2));
  const image = new PNG({ width: 160, height: 144 });
  for (let y = 0; y < 144; y += 1) {
    for (let x = 0; x < 160; x += 1) {
      const offset = (y * 160 + x) * 4;
      image.data.set([...paint(x, y), 255], offset);
    }
  }
  await writeFile(path.join(root, BACKGROUND), PNG.sync.write(image));
  return project;
}

const banded = (x, y) => {
  const color = BANDS[Math.floor(y / 8) % BANDS.length];
  return (x + y) % 2 === 0 ? color : [0, 0, 0];
};

async function preview(project, name) {
  const result = await previewSceneGraphics(project, { sceneId: SCENE, outputPath: `scratch/${name}`, magnification: 1 });
  return { result, image: PNG.sync.read(await readFile(result.outputPath)) };
}

test("a background that fits automatic colours is drawn in its own colours, in RGB555", async (t) => {
  const project = await automaticStarter(t, banded);
  const { result, image } = await preview(project, "fits.png");
  assert.equal(result.confidence, "automatic-color-projection", JSON.stringify(result.limitations));
  assert.equal(result.unsupportedSourcePixels, 0);
  const quantized = (channel) => Math.round((Math.round((channel * 31) / 255) * 255) / 31);
  const [red, green, blue] = BANDS[1];
  const offset = (8 * 160 + 0) * 4; // the first pixel of the second band
  assert.deepEqual([...image.data.subarray(offset, offset + 3)], [quantized(red), quantized(green), quantized(blue)]);
  assert.notEqual(quantized(red), red, "the band's red loses its low bits");
});

test("a background automatic colours cannot keep is limited, and says why", async (t) => {
  const project = await automaticStarter(t, (x, y) => (x < 8 && y < 8 ? [x * 30, 255 - y * 30, 128] : banded(x, y)));
  const { result } = await preview(project, "too-many.png");
  assert.equal(result.confidence, "limited");
  assert.ok(
    result.limitations.some((line) => line.includes("BACKGROUND_TILE_COLOR_LIMIT")),
    JSON.stringify(result.limitations),
  );
});
