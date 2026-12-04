// The tilemap tools (engine/src/tool-domains/tilemap.js over engine/src/tilemaps/), called as the agent calls them, on
// the server in this process: an atlas registered over a scene's own background, the room captured from it, a tile
// placed, the room read back and recompiled, with the project's files compared at each step; then what each tool
// refuses first, leaving the project as it was. tilemap-validation-upgrade.test.mjs holds the replace_cells guards.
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
const SCENE_BACKGROUND = "assets/backgrounds/workshop.png";
const SOURCE = "project/tilemaps/source.png";
const ATLAS = "project/tilemaps/workshop.atlas.json";
const RECIPE = "project/tilemaps/workshop.room.json";
const BACKGROUND = "assets/backgrounds/workshop-room.png";
const WIDTH = 20;
const HEIGHT = 18;
const TOP_ROW = { x: 0, y: 0, width: WIDTH, height: 1 };

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** Every 8x8 tile of the 160x144 source by position, and one 1x1 primitive that lays the first of them as a wall. */
function atlasInput(atlasPath, expectedRevision, tileCount = WIDTH * HEIGHT) {
  return {
    atlasPath,
    sourcePath: SOURCE,
    name: "Workshop tiles",
    tiles: Array.from({ length: tileCount }, (_, index) => ({
      id: `tile-${index}`,
      x: index % WIDTH,
      y: Math.floor(index / WIDTH),
    })),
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
    expectedRevision,
  };
}

/** The starter with its scene's background copied in as a tile source, selected on a server: how the tests call it. */
async function studio(t) {
  const project = await realpath(await copyStarter(t));
  const root = path.dirname(project);
  await mkdir(path.join(root, "project/tilemaps"), { recursive: true });
  await cp(path.join(root, SCENE_BACKGROUND), path.join(root, SOURCE));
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
  /** The call is refused with `code`, and no file of the project changed. */
  const refuses = async (name, input, code) => {
    const before = await projectFiles(project);
    const result = await client.callTool({ name, arguments: input });
    assert.equal(result.isError, true, `${name} is refused`);
    assert.equal(result.structuredContent?.code, code, result.content[0]?.text);
    assert.deepEqual(await projectFiles(project), before, `${name} refused with ${code} wrote nothing`);
  };
  const revision = async () => (await call("project_refresh", { mode: "strong" })).revision;
  return { project, root, call, refuses, revision };
}

const roomInput = (expectedRevision, overrides = {}) => ({
  recipePath: RECIPE,
  atlasPath: ATLAS,
  sceneId: SCENE,
  backgroundPath: BACKGROUND,
  name: "Workshop room",
  base: { type: "existing" },
  protectedRegions: [TOP_ROW],
  expectedRevision,
  ...overrides,
});

test("a room is captured from a scene, edited, read back and recompiled through the tools", async (t) => {
  const { project, root, call, revision } = await studio(t);
  const file = (relative) => readFile(path.join(root, relative));
  const original = await file(SCENE_BACKGROUND);

  const atlas = await call("tilemap_atlas_create", atlasInput(ATLAS, await revision()));
  assert.deepEqual(
    { tiles: atlas.tiles, primitives: atlas.primitives, source: atlas.sourceSha256, file: atlas.atlasSha256 },
    { tiles: WIDTH * HEIGHT, primitives: 1, source: sha256(original), file: sha256(await file(ATLAS)) },
  );

  const created = await call("tilemap_create", roomInput(atlas.revision));
  assert.deepEqual(
    {
      size: [created.width, created.height],
      composition: created.initialComposition,
      sceneFields: created.sceneFields,
      collisionsChanged: created.collisionsChanged,
    },
    { size: [WIDTH, HEIGHT], composition: "existing", sceneFields: ["backgroundId"], collisionsChanged: 0 },
  );
  assert.deepEqual(await file(BACKGROUND), original, "the captured room's background is the scene's own, byte for byte");
  assert.deepEqual(await file(SCENE_BACKGROUND), original, "and the one it replaces is kept");
  const scene = (await call("scene_inspect", { sceneId: SCENE })).scene;
  assert.equal(scene.backgroundId, created.backgroundId, "the scene now shows the room's background");
  assert.notEqual(created.predecessorBackgroundId, created.backgroundId);

  const whole = await call("tilemap_inspect", { recipePath: RECIPE });
  assert.deepEqual(whole.region, { x: 0, y: 0, width: WIDTH, height: HEIGHT });
  assert.deepEqual(whole.protectedRegions, [TOP_ROW]);
  const wall = whole.cells[0];
  // A cell below the protected row that the wall changes in both its pixels and its collision.
  const index = whole.cells.findIndex(
    (cell, at) => at >= WIDTH && cell.pixelsSha256 !== wall.pixelsSha256 && (cell.collisionByte & 15) !== 15,
  );
  assert.notEqual(index, -1, "the starter's room has a cell the wall would change");
  const at = { x: index % WIDTH, y: Math.floor(index / WIDTH) };
  const before = whole.cells[index];

  const edited = await call("tilemap_edit", {
    recipePath: RECIPE,
    operations: [{ type: "place", primitiveId: "wall", ...at }],
    expectedRevision: whole.revision,
  });
  assert.deepEqual(
    {
      changed: edited.difference.changedCells,
      pixels: edited.difference.pixelTiles,
      collisions: edited.difference.collisionCells,
      sceneFields: edited.sceneFields,
    },
    { changed: 1, pixels: 1, collisions: 1, sceneFields: ["collisions"] },
  );
  const [placed] = (await call("tilemap_inspect", { recipePath: RECIPE, ...at, width: 1, height: 1 })).cells;
  assert.deepEqual(placed, {
    tileId: "tile-0",
    primitiveId: "wall",
    paletteByte: before.paletteByte,
    collisionByte: before.collisionByte | 15,
    pixelsSha256: wall.pixelsSha256,
  });
  const painted = await file(BACKGROUND);
  assert.equal(sha256(painted), edited.outputs.png.sha256, "the receipt names the background it wrote");
  const tile = (png, x, y) => PNG.sync.read(png).data.subarray((y * 8 * WIDTH * 8 + x * 8) * 4, (y * 8 * WIDTH * 8 + x * 8 + 8) * 4);
  assert.deepEqual(tile(painted, at.x, at.y), tile(original, 0, 0), "the background shows the wall's tile there");
  assert.notDeepEqual(tile(original, at.x, at.y), tile(original, 0, 0));

  const files = await projectFiles(project);
  const compiled = await call("tilemap_compile", { recipePath: RECIPE, expectedRevision: edited.revision });
  assert.equal(compiled.difference.changedCells, 0);
  assert.deepEqual(compiled.outputs, edited.outputs);
  assert.deepEqual(await projectFiles(project), files, "recompiling an unchanged room changes no file");
});

test("each tilemap tool refuses what it must not do, and writes nothing", async (t) => {
  const { root, call, refuses, revision } = await studio(t);
  let current = await revision();

  await refuses("tilemap_atlas_create", atlasInput("assets/backgrounds/workshop.atlas.json", current), "INVALID_TILEMAP_PATH");
  await refuses("tilemap_atlas_create", atlasInput("project/tilemaps/../../escape.atlas.json", current), "INVALID_TILEMAP_PATH");
  current = (await call("tilemap_atlas_create", atlasInput(ATLAS, current))).revision;
  await refuses("tilemap_atlas_create", atlasInput(ATLAS, current), "TILEMAP_ALREADY_EXISTS");

  // An atlas with only the source's first row cannot name every tile of the room: a capture is exact or not made.
  const partial = "project/tilemaps/partial.atlas.json";
  current = (await call("tilemap_atlas_create", atlasInput(partial, current, WIDTH))).revision;
  await refuses("tilemap_create", roomInput(current, { atlasPath: partial }), "TILEMAP_CAPTURE_TILE_MISSING");
  await refuses("tilemap_create", roomInput(current, { backgroundPath: SCENE_BACKGROUND }), "TILEMAP_ALREADY_EXISTS");
  await refuses("tilemap_create", roomInput("0".repeat(64)), "STALE_PROJECT_REVISION");
  current = (await call("tilemap_create", roomInput(current))).revision;

  await refuses("tilemap_inspect", {}, "INVALID_TILEMAP_INPUT");
  await refuses("tilemap_inspect", { recipePath: RECIPE, x: 10, width: WIDTH }, "TILEMAP_INSPECTION_LIMIT");
  await refuses("tilemap_inspect", { recipePath: RECIPE, atlasPath: partial }, "STALE_TILEMAP_ATLAS");

  const edit = (operation, expectedRevision = current) => ({ recipePath: RECIPE, operations: [operation], expectedRevision });
  await refuses("tilemap_edit", edit({ type: "place", primitiveId: "wall", x: 3, y: 0 }), "TILEMAP_PROTECTED_REGION");
  await refuses("tilemap_edit", edit({ type: "place", primitiveId: "door", x: 3, y: 3 }), "PRIMITIVE_NOT_FOUND");
  await refuses("tilemap_edit", edit({ type: "fill", primitiveId: "wall", x: 10, y: 3, width: WIDTH, height: 1 }), "TILEMAP_OUT_OF_BOUNDS");
  await refuses("tilemap_edit", edit({ type: "place", primitiveId: "wall", x: 3, y: 3 }, "0".repeat(64)), "STALE_PROJECT_REVISION");

  // The background is painted outside the tools: a compile, or an edit, would overwrite the newer work.
  const background = path.join(root, BACKGROUND);
  const image = PNG.sync.read(await readFile(background));
  const other = image.data.findIndex((value, offset) => value !== image.data[offset % 4]);
  assert.notEqual(other, -1, "the background has a second colour");
  image.data.copyWithin(0, other - (other % 4), other - (other % 4) + 4);
  await writeFile(background, PNG.sync.write(image));
  current = await revision();
  await refuses("tilemap_compile", { recipePath: RECIPE, expectedRevision: current }, "STALE_TILEMAP_OUTPUT");
  await refuses("tilemap_edit", edit({ type: "place", primitiveId: "wall", x: 3, y: 3 }), "STALE_TILEMAP_OUTPUT");
  await refuses("tilemap_inspect", { recipePath: RECIPE }, "STALE_TILEMAP_OUTPUT");
});
