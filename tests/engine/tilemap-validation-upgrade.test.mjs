import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { copyStarter } from "./support.mjs";

const SCENE = "12f07015-0a42-504a-8d39-3f689e13ad3a";
const SOURCE = "project/tilemaps/source.png";
const BASE_ATLAS = "project/tilemaps/base.atlas.json";
const RECIPE = "project/tilemaps/room.room.json";
const BACKGROUND = "assets/backgrounds/room.png";
const LEGACY_NAME = `${"😀".repeat(100)}x`;

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const jsonBytes = (value) => Buffer.from(`${JSON.stringify(value, null, 2)}\n`);

async function connected(t, project) {
  const { server, close } = createGbStudioServer({ projectRoot: project });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-tilemap-upgrade-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return client;
}

async function successful(client, name, arguments_) {
  const result = await client.callTool({ name, arguments: arguments_ });
  assert.notEqual(result.isError, true, result.content[0]?.text);
  return result.structuredContent;
}

async function refused(client, name, arguments_, code) {
  const result = await client.callTool({ name, arguments: arguments_ });
  assert.equal(result.isError, true);
  assert.equal(result.structuredContent?.code, code, result.content[0]?.text);
  return result;
}

function primitive(name = "solid", collision = { mask: 15, value: 15 }) {
  return {
    id: "solid",
    name,
    role: "surface",
    width: 1,
    height: 1,
    anchor: { x: 0, y: 0 },
    cells: [{ tileId: "tile-0", collision }],
  };
}

function atlasInput(atlasPath, revision, tiles, atlasPrimitive) {
  return {
    atlasPath,
    sourcePath: SOURCE,
    name: path.basename(atlasPath),
    tiles,
    primitives: [atlasPrimitive],
    expectedRevision: revision,
  };
}

function replacement(atlasPath, atlasSha256, cell, collisionByte = cell.collisionByte) {
  return {
    type: "replace_cells",
    atlasPath,
    atlasSha256,
    cells: [
      {
        x: cell.x,
        y: cell.y,
        before: {
          pixelsSha256: cell.pixelsSha256,
          paletteByte: cell.paletteByte,
          collisionByte,
        },
        after: {
          tileId: cell.tileId,
          pixelsSha256: cell.pixelsSha256,
          paletteByte: cell.paletteByte,
        },
      },
    ],
  };
}

test("2.0.58 tilemaps remain editable without weakening atlas or cell guards", async (t) => {
  const project = await realpath(await copyStarter(t));
  const root = path.dirname(project);
  await mkdir(path.join(root, "project/tilemaps"), { recursive: true });
  await cp(path.join(root, "assets/backgrounds/workshop.png"), path.join(root, SOURCE));
  const client = await connected(t, project);
  let current = (await successful(client, "project_refresh", { mode: "strong" })).revision;
  const tiles = Array.from({ length: 20 * 18 }, (_, index) => ({
    id: `tile-${index}`,
    x: index % 20,
    y: Math.floor(index / 20),
  }));

  current = (await successful(client, "tilemap_atlas_create", atlasInput(BASE_ATLAS, current, tiles, primitive())))
    .revision;
  current = (
    await successful(client, "tilemap_create", {
      recipePath: RECIPE,
      atlasPath: BASE_ATLAS,
      sceneId: SCENE,
      backgroundPath: BACKGROUND,
      name: "Room",
      base: { type: "existing" },
      expectedRevision: current,
    })
  ).revision;

  const atlasFile = path.join(root, BASE_ATLAS);
  const roomFile = path.join(root, RECIPE);
  const atlas = JSON.parse(await readFile(atlasFile, "utf8"));
  const room = JSON.parse(await readFile(roomFile, "utf8"));
  atlas.name = LEGACY_NAME;
  atlas.primitives[0].name = LEGACY_NAME;
  const legacyAtlasBytes = jsonBytes(atlas);
  room.name = LEGACY_NAME;
  room.atlasSha256 = digest(legacyAtlasBytes);
  await writeFile(atlasFile, legacyAtlasBytes);
  await writeFile(roomFile, jsonBytes(room));
  current = (await successful(client, "project_refresh", { mode: "strong" })).revision;

  const strict = await client.callTool({
    name: "tilemap_atlas_create",
    arguments: atlasInput("project/tilemaps/refused.atlas.json", current, tiles, primitive(LEGACY_NAME)),
  });
  assert.equal(strict.isError, true);
  assert.match(strict.content[0].text, /Invalid arguments for tool tilemap_atlas_create/);
  assert.match(strict.content[0].text, /primitives/);

  const inspectedAtlas = await successful(client, "tilemap_inspect", {
    atlasPath: BASE_ATLAS,
    limit: 128,
  });
  assert.equal(inspectedAtlas.name, LEGACY_NAME);
  assert.equal(inspectedAtlas.primitives[0].name, LEGACY_NAME);
  const inspectedRoom = await successful(client, "tilemap_inspect", {
    recipePath: RECIPE,
    x: 0,
    y: 0,
    width: 20,
    height: 18,
  });
  const cellIndex = inspectedRoom.cells.findIndex((cell) => cell.collisionByte !== 0);
  assert.notEqual(cellIndex, -1, "the upgrade fixture has a nonzero collision cell");
  const cell = {
    ...inspectedRoom.cells[cellIndex],
    x: cellIndex % 20,
    y: Math.floor(cellIndex / 20),
  };
  assert.notEqual(cell.collisionByte, 0);

  const allTiles = [];
  for (const offset of [0, 128, 256]) {
    const page = await successful(client, "tilemap_inspect", { atlasPath: BASE_ATLAS, offset, limit: 128 });
    allTiles.push(...page.tiles);
  }
  const different = allTiles.find((tile) => tile.pixelsSha256 !== allTiles[0].pixelsSha256);
  assert.ok(different, "the source has two distinct tile patterns");

  const compatiblePath = "project/tilemaps/compatible.atlas.json";
  const collisionPath = "project/tilemaps/collision-change.atlas.json";
  const pixelsPath = "project/tilemaps/pixel-change.atlas.json";
  const compatible = await successful(
    client,
    "tilemap_atlas_create",
    atlasInput(compatiblePath, current, tiles, primitive("Compliant name")),
  );
  current = compatible.revision;
  const changedCollision = await successful(
    client,
    "tilemap_atlas_create",
    atlasInput(collisionPath, current, tiles, primitive("Compliant name", { mask: 3, value: 3 })),
  );
  current = changedCollision.revision;
  const changedTiles = tiles.map((tile) =>
    tile.id === allTiles[0].id ? { ...tile, x: different.x, y: different.y } : tile,
  );
  const changedPixels = await successful(
    client,
    "tilemap_atlas_create",
    atlasInput(pixelsPath, current, changedTiles, primitive("Compliant name")),
  );
  current = changedPixels.revision;

  await refused(
    client,
    "tilemap_edit",
    {
      recipePath: RECIPE,
      operations: [replacement(collisionPath, changedCollision.atlasSha256, cell)],
      expectedRevision: current,
      dryRun: true,
    },
    "TILEMAP_ATLAS_REBIND",
  );
  await refused(
    client,
    "tilemap_edit",
    {
      recipePath: RECIPE,
      operations: [replacement(pixelsPath, changedPixels.atlasSha256, cell)],
      expectedRevision: current,
      dryRun: true,
    },
    "TILEMAP_ATLAS_REBIND",
  );
  await refused(
    client,
    "tilemap_edit",
    {
      recipePath: RECIPE,
      operations: [replacement(compatiblePath, compatible.atlasSha256, cell, (cell.collisionByte + 1) % 256)],
      expectedRevision: current,
      dryRun: true,
    },
    "TILEMAP_PREIMAGE_MISMATCH",
  );

  const applied = await successful(client, "tilemap_edit", {
    recipePath: RECIPE,
    operations: [replacement(compatiblePath, compatible.atlasSha256, cell)],
    expectedRevision: current,
  });
  assert.equal(applied.atlasPath, compatiblePath);
  const upgradedRoom = JSON.parse(await readFile(roomFile, "utf8"));
  assert.equal(upgradedRoom.cells[cellIndex].collisionByte, cell.collisionByte);
  assert.notEqual(upgradedRoom.cells[cellIndex].collisionByte, 0);
  assert.deepEqual(await readFile(atlasFile), legacyAtlasBytes);
});
