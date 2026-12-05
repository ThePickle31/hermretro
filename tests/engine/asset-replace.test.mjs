// asset_import's replace (engine/src/assets/asset-replace.js), called as the agent calls it, on the server in this
// process: new art written over an imported background and a sprite with their records kept, then what replace
// refuses, leaving the project as it was, and the import that still refuses an existing destination without it.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { PNG } from "pngjs";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { copyStarter, projectFiles } from "./support.mjs";

const SCENE = "12f07015-0a42-504a-8d39-3f689e13ad3a";
const BACKGROUND = "assets/backgrounds/workshop.png";
const SPRITE = "assets/sprites/workshop_player.png";
const NEW_BACKGROUND = "imports/workshop.png";
const NEW_SPRITE = "imports/player.png";
const LIGHT = [0xe0, 0xf8, 0xcf, 255];
const DARK = [0x07, 0x18, 0x21, 255];
const CLEAR = [0, 0, 0, 0];

/** A PNG filled with one colour, with a block of another in its top left corner. */
function png(width, height, fill, block, blockSize = 4) {
  const image = new PNG({ width, height });
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      image.data.set(x < blockSize && y < blockSize ? block : fill, (y * width + x) * 4);
    }
  }
  return PNG.sync.write(image);
}

/** The starter selected on a server, with new art of the starter's own sizes waiting outside its assets. */
async function studio(t) {
  const project = await realpath(await copyStarter(t));
  const root = path.dirname(project);
  await mkdir(path.join(root, "imports"), { recursive: true });
  await writeFile(path.join(root, NEW_BACKGROUND), png(160, 144, LIGHT, DARK));
  await writeFile(path.join(root, NEW_SPRITE), png(48, 16, CLEAR, DARK));
  const { server, close } = createGbStudioServer({ projectRoot: project });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const call = async (name, input) => {
    const result = await client.callTool({ name, arguments: input });
    assert.notEqual(result.isError, true, `${name}: ${result.content[0]?.text}`);
    return result.structuredContent;
  };
  /** The call is refused with `code` and a message that matches, and no file of the project changed. */
  const refuses = async (input, code, message) => {
    const before = await projectFiles(project);
    const result = await client.callTool({ name: "asset_import", arguments: input });
    assert.equal(result.isError, true, "asset_import is refused");
    assert.equal(result.structuredContent?.code, code, result.content[0]?.text);
    assert.match(result.content[0]?.text, message);
    assert.deepEqual(await projectFiles(project), before, `asset_import refused with ${code} wrote nothing`);
  };
  const file = (relative) => readFile(path.join(root, relative));
  const record = async (relative) => JSON.parse(await file(`${relative}.gbsres`));
  return { root, call, refuses, file, record };
}

const replaceBackground = (overrides = {}) => ({
  assetPath: BACKGROUND,
  kind: "background",
  sourcePath: NEW_BACKGROUND,
  replace: true,
  ...overrides,
});
const replaceSprite = (overrides = {}) => ({
  assetPath: SPRITE,
  kind: "sprite",
  sourcePath: NEW_SPRITE,
  replace: true,
  ...overrides,
});

test("a replaced background keeps its record and its scene, and its PNG is the new one", async (t) => {
  const { call, file, record } = await studio(t);
  const background = (await record(BACKGROUND)).id;
  await call("palette_paint", { backgroundId: background, sceneId: SCENE, edits: [{ x: 0, y: 0, slot: 3 }] });
  const before = await record(BACKGROUND);
  assert.notEqual(before.tileColors, "", "the background has palette assignments to keep");

  const replaced = await call("asset_import", replaceBackground());

  assert.deepEqual(await file(BACKGROUND), await file(NEW_BACKGROUND), "the PNG is the new art");
  assert.deepEqual(await record(BACKGROUND), before, "id, name, symbol, tileColors and the rest are kept");
  assert.deepEqual(
    {
      id: replaced.id,
      kind: replaced.kind,
      name: replaced.name,
      assetPath: replaced.assetPath,
      metadataPath: replaced.metadataPath,
      size: [replaced.width, replaced.height],
      replaced: replaced.replaced,
    },
    {
      id: before.id,
      kind: "background",
      name: before.name,
      assetPath: BACKGROUND,
      metadataPath: `${BACKGROUND}.gbsres`,
      size: [160, 144],
      replaced: true,
    },
  );
  assert.equal(typeof replaced.analysis.status, "string", "the result carries the import's graphics analysis");
  const scene = (await call("scene_inspect", { sceneId: SCENE })).scene;
  assert.equal(scene.backgroundId, before.id, "the scene still shows the same background");
});

test("a replaced sprite keeps its states and gets the new checksum and tile count", async (t) => {
  const { call, file, record } = await studio(t);
  const before = await record(SPRITE);
  const art = await file(NEW_SPRITE);

  const replaced = await call("asset_import", replaceSprite({ id: before.id }));

  assert.deepEqual(await file(SPRITE), art, "the PNG is the new art");
  const after = await record(SPRITE);
  const checksum = createHash("sha1").update(art).digest("hex");
  // The new art draws in one 8 x 16 tile only, where the starter's player fills several.
  assert.ok(before.numTiles > 1, "the starter's player takes more than one tile");
  assert.deepEqual(after, { ...before, checksum, numTiles: 1 }, "only the checksum and the tile count change");
  assert.deepEqual(
    {
      id: replaced.id,
      kind: replaced.kind,
      checksum: replaced.checksum,
      numTiles: replaced.numTiles,
      canvas: replaced.canvas,
      bounds: replaced.bounds,
      replaced: replaced.replaced,
    },
    {
      id: before.id,
      kind: "sprite",
      checksum,
      numTiles: 1,
      canvas: { width: before.canvasWidth, height: before.canvasHeight },
      bounds: { x: before.boundsX, y: before.boundsY, width: before.boundsWidth, height: before.boundsHeight },
      replaced: true,
    },
  );
  assert.equal("profile" in replaced, false, "a replacement names no profile");
});

/** A 16 × 16 sprite PNG with ink in its left or its right 8 columns only. */
function halfInk(side) {
  const image = new PNG({ width: 16, height: 16 });
  for (let y = 0; y < 16; y += 1) {
    for (let x = 0; x < 16; x += 1) image.data.set(x < 8 === (side === "left") ? DARK : CLEAR, (y * 16 + x) * 4);
  }
  return PNG.sync.write(image);
}

test("a redraw with ink where the sprite's frames take no tile is refused", async (t) => {
  const { root, call, refuses } = await studio(t);
  await writeFile(path.join(root, "imports/left.png"), halfInk("left"));
  await writeFile(path.join(root, "imports/right.png"), halfInk("right"));
  const half = { assetPath: "assets/sprites/half.png", kind: "sprite" };
  const imported = await call("asset_import", {
    ...half,
    sourcePath: "imports/left.png",
    sprite: { profile: "metasprite", frameWidth: 16, frameHeight: 16 },
  });
  assert.equal(imported.numTiles, 1, "the frame takes its inked half only");

  await refuses(
    { ...half, sourcePath: "imports/right.png", replace: true },
    "INVALID_INPUT",
    /adds pixels where the frames of assets\/sprites\/half\.png take no tile.*new assetPath/,
  );
});

/** A 48 × 16 sprite PNG with ink in one 16-pixel-wide frame only. */
function frameInk(frame) {
  const image = new PNG({ width: 48, height: 16 });
  for (let y = 0; y < 16; y += 1) {
    for (let x = 0; x < 48; x += 1) image.data.set(Math.floor(x / 16) === frame ? DARK : CLEAR, (y * 48 + x) * 4);
  }
  return PNG.sync.write(image);
}

test("a frame the sprite's state never shows does not make room for a redraw", async (t) => {
  const { root, call, refuses } = await studio(t);
  await writeFile(path.join(root, "imports/third.png"), frameInk(2));
  await writeFile(path.join(root, "imports/first.png"), frameInk(0));
  const turning = { assetPath: "assets/sprites/turning.png", kind: "sprite" };
  const imported = await call("asset_import", {
    ...turning,
    sourcePath: "imports/third.png",
    sprite: { profile: "directional" },
  });
  await call("sprite_edit", { spriteId: imported.id, animationType: "fixed" });

  await refuses(
    { ...turning, sourcePath: "imports/first.png", replace: true },
    "INVALID_INPUT",
    /adds pixels where the frames of assets\/sprites\/turning\.png take no tile/,
  );
});

test("unused art already on the sheet may stay where it is", async (t) => {
  const { root, call, file } = await studio(t);
  const both = new PNG({ width: 16, height: 16 });
  for (let at = 0; at < 256; at += 1) both.data.set(DARK, at * 4);
  const redrawn = PNG.sync.read(PNG.sync.write(both));
  redrawn.data.set(LIGHT, 0);
  await writeFile(path.join(root, "imports/left.png"), halfInk("left"));
  await writeFile(path.join(root, "imports/both.png"), PNG.sync.write(both));
  await writeFile(path.join(root, "imports/redrawn.png"), PNG.sync.write(redrawn));
  const left = await call("asset_import", {
    assetPath: "assets/sprites/left.png",
    kind: "sprite",
    sourcePath: "imports/left.png",
    sprite: { profile: "metasprite", frameWidth: 16, frameHeight: 16 },
  });
  const full = { assetPath: "assets/sprites/full.png", kind: "sprite" };
  await call("asset_import", {
    ...full,
    sourcePath: "imports/both.png",
    sprite: { profile: "template", templateAssetId: left.id },
  });

  await call("asset_import", { ...full, sourcePath: "imports/redrawn.png", replace: true });

  assert.deepEqual(await file("assets/sprites/full.png"), await file("imports/redrawn.png"));
});

test("a sprite with its own 8 × 8 mode keeps its tile count", async (t) => {
  const { root, call, record } = await studio(t);
  const before = { ...(await record(SPRITE)), spriteMode: "8x8" };
  await writeFile(path.join(root, `${SPRITE}.gbsres`), `${JSON.stringify(before, null, 2)}\n`);

  await call("asset_import", replaceSprite());

  assert.equal((await record(SPRITE)).numTiles, before.numTiles);
});

test("a batch replaces one asset and imports another", async (t) => {
  const { root, call, file, record } = await studio(t);
  await cp(path.join(root, NEW_BACKGROUND), path.join(root, "imports/second.png"));
  const before = await record(BACKGROUND);

  const result = await call("asset_import", {
    assets: [
      replaceBackground(),
      { assetPath: "assets/backgrounds/second.png", kind: "background", sourcePath: "imports/second.png" },
    ],
  });

  assert.deepEqual(
    result.imported.map((asset) => [asset.assetPath, asset.id === before.id, asset.replaced === true]),
    [
      [BACKGROUND, true, true],
      ["assets/backgrounds/second.png", false, false],
    ],
  );
  assert.deepEqual(await file(BACKGROUND), await file(NEW_BACKGROUND));
});

test("replace refuses what it cannot keep, and writes nothing", async (t) => {
  const { root, refuses } = await studio(t);
  await writeFile(path.join(root, "imports/wide.png"), png(168, 144, LIGHT, DARK));
  await writeFile(path.join(root, "imports/tall-sprite.png"), png(48, 32, CLEAR, DARK));
  await writeFile(path.join(root, "imports/orange.png"), png(160, 144, LIGHT, [0xff, 0x80, 0x00, 255]));

  await refuses(
    replaceBackground({ sourcePath: "imports/wide.png" }),
    "INVALID_ASSET_DIMENSIONS",
    /168 × 144.*160 × 144.*new assetPath.*scene_update backgroundId/,
  );
  await refuses(
    replaceSprite({ sourcePath: "imports/tall-sprite.png" }),
    "INVALID_ASSET_DIMENSIONS",
    /48 × 32.*48 × 16.*actor_update spriteSheetId/,
  );
  await refuses(
    replaceBackground({ assetPath: "assets/backgrounds/missing.png" }),
    "ASSET_NOT_FOUND",
    /no imported background at assets\/backgrounds\/missing\.png.*without replace/,
  );
  await refuses(replaceBackground({ sourcePath: undefined }), "INVALID_INPUT", /replace needs sourcePath/);
  await refuses(replaceBackground({ sourcePath: BACKGROUND }), "INVALID_INPUT", /sourcePath other than assetPath/);
  await refuses(replaceBackground({ name: "Renamed" }), "INVALID_INPUT", /asset_update/);
  await refuses(
    replaceBackground({ id: "00000000-0000-4000-8000-000000000001" }),
    "INVALID_INPUT",
    /keeps the asset's ID/,
  );
  await refuses(replaceBackground({ background: { autoColor: true } }), "INVALID_INPUT", /autoColor \(false\)/);
  await refuses(replaceBackground({ sourcePath: "imports/orange.png" }), "INVALID_BACKGROUND_COLOR", /#ff8000/);
  for (const sprite of [
    { profile: "static" },
    { profile: "metasprite", frameWidth: 16, frameHeight: 16 },
    { profile: "directional", paletteIndex: 2 },
    { profile: "directional", sceneType: "PLATFORM" },
  ]) {
    await refuses(replaceSprite({ sprite }), "INVALID_INPUT", /leave sprite out/);
  }
  await refuses(
    replaceSprite({
      sprite: { profile: "native_metadata", metadataPath: "a.json", sourceSha256: "0".repeat(64), metadataSha256: "0".repeat(64) },
      expectedRevision: "0".repeat(64),
    }),
    "INVALID_INPUT",
    /replace does not apply to native_metadata/,
  );
  await refuses(
    { assets: [replaceBackground(), replaceSprite({ sourcePath: "imports/tall-sprite.png" })] },
    "INVALID_ASSET_DIMENSIONS",
    /assets\[1\].*Nothing was imported/,
  );
});

test("replace refuses a record of another kind", async (t) => {
  const { root, refuses, record } = await studio(t);
  const sidecar = path.join(root, `${BACKGROUND}.gbsres`);
  await writeFile(sidecar, `${JSON.stringify({ ...(await record(BACKGROUND)), _resourceType: "sprite" }, null, 2)}\n`);

  await refuses(replaceBackground(), "UNSUPPORTED_ASSET_KIND", /is not background metadata/);
  await refuses(
    replaceSprite({ assetPath: BACKGROUND }),
    "INVALID_ASSET_PATH",
    /sprite destination must remain inside assets\/sprites/,
  );
});

test("replace refuses the background of a tilemap room", async (t) => {
  const { root, call, refuses } = await studio(t);
  const source = "project/tilemaps/source.png";
  const room = "assets/backgrounds/workshop-room.png";
  await mkdir(path.join(root, "project/tilemaps"), { recursive: true });
  await cp(path.join(root, BACKGROUND), path.join(root, source));
  const { revision } = await call("project_refresh", { mode: "strong" });
  const atlas = await call("tilemap_atlas_create", {
    atlasPath: "project/tilemaps/workshop.atlas.json",
    sourcePath: source,
    name: "Workshop tiles",
    tiles: Array.from({ length: 20 * 18 }, (_, index) => ({ id: `tile-${index}`, x: index % 20, y: Math.floor(index / 20) })),
    primitives: [
      {
        id: "wall",
        role: "surface",
        width: 1,
        height: 1,
        anchor: { x: 0, y: 0 },
        cells: [{ tileId: "tile-0", collision: { mask: 15, value: 15 } }],
      },
    ],
    expectedRevision: revision,
  });
  await call("tilemap_create", {
    recipePath: "project/tilemaps/workshop.room.json",
    atlasPath: "project/tilemaps/workshop.atlas.json",
    sceneId: SCENE,
    backgroundPath: room,
    name: "Workshop room",
    base: { type: "existing" },
    expectedRevision: atlas.revision,
  });

  await refuses(
    replaceBackground({ assetPath: room }),
    "ASSET_BOUND_TO_TILEMAP",
    /tilemap room project\/tilemaps\/workshop\.room\.json.*tilemap_edit/,
  );
  // The background the room was captured from belongs to no recipe, and is replaced as any other.
  assert.equal((await call("asset_import", replaceBackground())).replaced, true);
});

test("without replace an existing destination is still refused, and told how to replace", async (t) => {
  const { refuses } = await studio(t);
  const howTo = /replace:true with sourcePath.*another size.*new assetPath.*tilemap tools/;

  await refuses({ assetPath: BACKGROUND, kind: "background", sourcePath: NEW_BACKGROUND }, "ASSET_ALREADY_EXISTS", howTo);
  await refuses({ assetPath: BACKGROUND, kind: "background" }, "ASSET_ALREADY_EXISTS", howTo);
  await refuses(
    { assetPath: BACKGROUND, kind: "background", sourcePath: NEW_BACKGROUND, replace: false },
    "ASSET_ALREADY_EXISTS",
    howTo,
  );
});
