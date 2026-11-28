import path from "node:path";
import { PNG } from "pngjs";
import { stableResourceId } from "../project/project-files.js";
import { ProjectWorldIndex } from "../world/project-world-index.js";
import { applyPreparedProjectTransaction } from "../authoring/scene-batch.js";
import { prepareAtlasPixels, renderTilemap, tilemapDiff, tilemapError, validateRoomCells } from "./tilemap-compose.js";
import { atlasSchema, MAX_TILEMAP_JSON_BYTES, tilemapSchemas } from "./tilemap-schema.js";
import { sha256Hex } from "../shared/bytes.js";
import { decodePngBytes } from "../assets/png.js";
import { createBackgroundMetadata } from "../assets/asset-imports.js";
import { applyBackgroundPaletteEdits, decodeBackgroundPaletteTiles } from "../graphics/background-palettes.js";
import {
  MAX_PNG_BYTES,
  jsonBytes,
  parse,
  ownedPath,
  readBytes,
  parseJson,
  requireMissing,
  rejectMonoCompanion,
  readAtlas,
  selectedScene,
  decodeCollisions,
  readBackground,
  palettePolicy,
  checkPalette,
  captureCells,
  sourceAnalysis,
  outputReceipt,
} from "./tilemap-files.js";
import { compileRoom, compileTilemapIndexed, loadBoundRoom } from "./tilemap-compile.js";
async function createTilemapAtlasIndexed(projectPath, rawInput, access) {
  const input = parse(tilemapSchemas.atlasCreate, rawInput);
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectPath,
    input,
    async (snapshot) => {
      await ownedPath(snapshot.projectRoot, input.atlasPath, "atlas");
      await ownedPath(snapshot.projectRoot, input.sourcePath, "source");
      await requireMissing(snapshot.projectRoot, input.atlasPath);
      const source = await readBytes(snapshot.projectRoot, input.sourcePath, MAX_PNG_BYTES);
      const atlas = parse(atlasSchema, {
        format: "gb-studio-tile-atlas",
        version: 1,
        id: stableResourceId("tilemap-atlas", input.atlasPath),
        name: input.name,
        sourcePath: input.sourcePath,
        sourceSha256: sha256Hex(source),
        tiles: input.tiles,
        primitives: input.primitives,
      });
      const pixels = prepareAtlasPixels(atlas, decodePngBytes(source));
      const bytes = jsonBytes(atlas);
      if (bytes.length > MAX_TILEMAP_JSON_BYTES)
        tilemapError("TILEMAP_LIMIT", "Atlas definition exceeds its bounded JSON size.");
      return {
        files: [{ relativePath: input.atlasPath, before: null, after: bytes }],
        value: {
          atlasPath: input.atlasPath,
          id: atlas.id,
          atlasSha256: sha256Hex(bytes),
          sourceSha256: atlas.sourceSha256,
          tiles: atlas.tiles.length,
          primitives: atlas.primitives.length,
          uniquePatterns: new Set(pixels.patterns.values()).size,
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
async function createTilemapIndexed(projectPath, rawInput, access) {
  const input = parse(tilemapSchemas.create, rawInput);
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectPath,
    input,
    async (snapshot) => {
      await ownedPath(snapshot.projectRoot, input.recipePath, "recipe");
      await ownedPath(snapshot.projectRoot, input.backgroundPath, "background");
      await rejectMonoCompanion(snapshot.projectRoot, input.backgroundPath);
      for (const filename of [input.recipePath, input.backgroundPath, `${input.backgroundPath}.gbsres`])
        await requireMissing(snapshot.projectRoot, filename);
      const scene = selectedScene(snapshot, input.sceneId);
      const existing = await readBackground(snapshot, scene);
      const { bytes: atlasBytes, pixels } = await readAtlas(snapshot.projectRoot, input.atlasPath);
      const width = Number(scene.width),
        height = Number(scene.height);
      const collisions = decodeCollisions(scene, width * height);
      const palettes = decodeBackgroundPaletteTiles(existing.metadata, width * height);
      const policy = palettePolicy(snapshot, scene);
      const reserved = [...new Set([...(input.reservedPaletteSlots ?? []), policy.reservedUiSlot])].sort();
      let cells;
      if (input.base.type === "existing") {
        cells = captureCells(existing.image, pixels, palettes, collisions);
      } else {
        if (!pixels.tiles.has(input.base.tileId))
          tilemapError("TILE_NOT_FOUND", `No source tile ${input.base.tileId} exists.`);
        checkPalette(input.base.paletteSlot, policy, reserved);
        if ((input.protectedRegions?.length ?? 0) > 0)
          tilemapError(
            "TILEMAP_PROTECTED_REGION",
            "A full initial fill cannot claim to preserve protected source regions; use exact existing-pattern capture.",
          );
        const base = input.base;
        cells = Array.from({ length: width * height }, (_, index) => ({
          tileId: base.tileId,
          paletteByte: base.paletteSlot,
          collisionByte: collisions[index],
        }));
      }
      const backgroundId = stableResourceId("asset", "background", input.backgroundPath);
      if (snapshot.inventory.assets.some((asset) => asset.id === backgroundId))
        tilemapError("DUPLICATE_RESOURCE_ID", "The output background identity already exists.");
      const nativeMetadata = createBackgroundMetadata({
        id: backgroundId,
        name: input.name,
        filename: path.basename(input.backgroundPath),
        widthPx: width * 8,
        heightPx: height * 8,
      });
      const metadata = input.base.type === "existing" ? { ...existing.metadata, ...nativeMetadata } : nativeMetadata;
      // Avoid scene-local name-derived symbols. IDs are deterministic and project-global.
      metadata.symbol = `bg_tilemap_${backgroundId.replaceAll("-", "")}`;
      const existingResources = [
        ...snapshot.inventory.scenes,
        ...snapshot.inventory.actors,
        ...snapshot.inventory.triggers,
        ...snapshot.inventory.palettes,
      ];
      for (const resource of existingResources)
        if (resource.symbol === metadata.symbol)
          tilemapError("DUPLICATE_RESOURCE_SYMBOL", `Native symbol ${String(metadata.symbol)} already exists.`);
      for (const asset of snapshot.inventory.assets) {
        if (!asset.metadataPath) continue;
        const resource = parseJson(await readBytes(snapshot.projectRoot, asset.metadataPath, MAX_TILEMAP_JSON_BYTES));
        if (resource.symbol === metadata.symbol)
          tilemapError("DUPLICATE_RESOURCE_SYMBOL", `Native symbol ${String(metadata.symbol)} already exists.`);
      }
      let room = {
        format: "gb-studio-tilemap-room",
        version: 1,
        id: stableResourceId("tilemap-room", input.recipePath),
        name: input.name,
        units: "8px-tiles",
        atlasPath: input.atlasPath,
        atlasSha256: sha256Hex(atlasBytes),
        sceneId: scene.id,
        backgroundId,
        backgroundPath: input.backgroundPath,
        predecessorBackgroundId: String(scene.backgroundId),
        width,
        height,
        cells,
        protectedRegions: input.protectedRegions ?? [],
        reservedPaletteSlots: reserved,
        ...(input.maxUniqueTiles === undefined ? {} : { maxUniqueTiles: input.maxUniqueTiles }),
        native: { pngSha256: "0".repeat(64), metadataSha256: "0".repeat(64), collisions: String(scene.collisions) },
      };
      validateRoomCells(room, pixels);
      const image = renderTilemap(room, pixels);
      const analysis = sourceAnalysis(snapshot, scene, room, image);
      const png = input.base.type === "existing" ? existing.pngBytes : PNG.sync.write(image);
      // Capture preserves the exact native encoding, including opaque palette attribute bytes.
      if (input.base.type === "existing") metadata.tileColors = existing.metadata.tileColors;
      else {
        const base = input.base;
        metadata.tileColors = applyBackgroundPaletteEdits(metadata, {
          width,
          height,
          edits: [{ x: 0, y: 0, width, height, slot: base.paletteSlot }],
          ...policy,
        }).metadata.tileColors;
      }
      const metadataBytes = jsonBytes(metadata);
      room = {
        ...room,
        native: { ...room.native, pngSha256: sha256Hex(png), metadataSha256: sha256Hex(metadataBytes) },
      };
      const asset = {
        id: backgroundId,
        name: input.name,
        type: "background",
        filename: path.basename(input.backgroundPath),
        resourcePath: input.backgroundPath,
        metadataPath: `${input.backgroundPath}.gbsres`,
        hasMetadata: true,
        width: width * 8,
        height: height * 8,
      };
      return {
        files: [
          { relativePath: input.recipePath, before: null, after: jsonBytes(room) },
          { relativePath: input.backgroundPath, before: null, after: png },
          { relativePath: `${input.backgroundPath}.gbsres`, before: null, after: metadataBytes },
        ],
        sceneBatch: {
          sceneId: scene.id,
          operations: [{ type: "scene.update", properties: { backgroundId } }],
          newAssets: [asset],
        },
        value: {
          ...outputReceipt(room, input.recipePath),
          analysis,
          initialComposition: input.base.type,
          sceneFields: ["backgroundId"],
          predecessorRetained: true,
          collisionsChanged: 0,
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
async function adoptTilemapBinding(projectPath, input, operation, access) {
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectPath,
    input,
    async (snapshot) => {
      const bound = await loadBoundRoom(snapshot, input.recipePath, access, operation);
      const sceneBytes = await readBytes(snapshot.projectRoot, bound.scene.resourcePath, MAX_TILEMAP_JSON_BYTES);
      const preimages = {
        recipeSha256: sha256Hex(bound.recipeBytes),
        atlasSha256: sha256Hex(bound.atlasBytes),
        sourceSha256: sha256Hex(bound.sourceBytes),
        pngSha256: sha256Hex(bound.background.pngBytes),
        metadataSha256: sha256Hex(bound.background.metadataBytes),
        sceneSha256: sha256Hex(sceneBytes),
      };
      for (const key of Object.keys(preimages)) {
        if (operation.before[key] !== preimages[key])
          tilemapError("TILEMAP_ADOPTION_PREIMAGE", `Adoption preimage mismatch: ${key}.`);
      }
      const room = {
        ...bound.room,
        adoptedBinding: {
          version: 1,
          recipePath: input.recipePath,
          roomId: bound.room.id,
          sceneId: bound.room.sceneId,
          backgroundId: bound.room.backgroundId,
          backgroundPath: bound.room.backgroundPath,
          atlas: {
            path: bound.room.atlasPath,
            id: bound.atlas.id,
            sha256: preimages.atlasSha256,
            sourcePath: bound.atlas.sourcePath,
            sourceSha256: preimages.sourceSha256,
          },
          preimages,
        },
      };
      const recipeBytes = jsonBytes(room);
      if (recipeBytes.length > MAX_TILEMAP_JSON_BYTES)
        tilemapError("TILEMAP_LIMIT", "Adopted recipe exceeds its bounded JSON size.");
      const analysis = sourceAnalysis(snapshot, bound.scene, room, bound.background.image);
      // Only the recipe changes. Exact no-op entries recheck ALL input preimages at
      // commit without repainting, re-encoding collisions, or invalidating other
      // recipes that pin the same immutable atlas. No newAssets or scene rebind.
      const unchanged = [
        [bound.room.atlasPath, bound.atlasBytes],
        [bound.atlas.sourcePath, bound.sourceBytes],
        [bound.room.backgroundPath, bound.background.pngBytes],
        [bound.background.asset.metadataPath, bound.background.metadataBytes],
        [bound.scene.resourcePath, sceneBytes],
      ];
      return {
        files: [
          { relativePath: input.recipePath, before: bound.recipeBytes, after: recipeBytes },
          ...unchanged.map(([relativePath, bytes]) => ({ relativePath, before: bytes, after: bytes })),
        ],
        value: {
          ...outputReceipt(room, input.recipePath, recipeBytes),
          analysis,
          adoptedBinding: room.adoptedBinding,
          difference: tilemapDiff(room.cells, room.cells, room.width, bound.pixels),
          sceneFields: [],
          nativeFilesChanged: false,
          atlasChanged: false,
          cellRecordsChanged: 0,
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
async function editTilemapIndexed(projectPath, rawInput, access) {
  const input = parse(tilemapSchemas.edit, rawInput);
  if (input.operations.some((operation) => operation.type === "adopt_binding")) {
    const operation = input.operations[0];
    if (input.operations.length !== 1 || operation.type !== "adopt_binding")
      tilemapError(
        "INVALID_TILEMAP_OPERATION",
        "Binding adoption must be the sole operation in its revision-bound batch.",
      );
    return adoptTilemapBinding(projectPath, input, operation, access);
  }
  return compileRoom(projectPath, input, input.operations, access);
}
async function inspectTilemapIndexed(projectPath, rawInput, access) {
  const input = parse(tilemapSchemas.inspect, rawInput);
  if (!input.recipePath && !input.atlasPath)
    tilemapError(
      "INVALID_TILEMAP_INPUT",
      "Inspect a recipePath or atlasPath; use both only for that recipe's bound atlas.",
    );
  await access.strongRefresh();
  const snapshot = await access.snapshot();
  if (input.atlasPath) {
    const bound = input.recipePath ? await loadBoundRoom(snapshot, input.recipePath, access) : undefined;
    if (bound && bound.room.atlasPath !== input.atlasPath)
      tilemapError("STALE_TILEMAP_ATLAS", "Requested atlas is not the selected recipe's bound atlas.");
    const { atlas, bytes, pixels } = bound
      ? { atlas: bound.atlas, bytes: bound.atlasBytes, pixels: bound.pixels }
      : await readAtlas(snapshot.projectRoot, input.atlasPath);
    const offset = input.offset ?? 0,
      limit = input.limit ?? 32;
    return {
      atlasPath: input.atlasPath,
      revision: snapshot.revision,
      atlasSha256: sha256Hex(bytes),
      sourceSha256: atlas.sourceSha256,
      name: atlas.name,
      counts: {
        tiles: atlas.tiles.length,
        primitives: atlas.primitives.length,
        uniquePatterns: new Set(pixels.patterns.values()).size,
      },
      tiles: atlas.tiles
        .slice(offset, offset + limit)
        .map((tile) => ({ ...tile, pixelsSha256: pixels.patterns.get(tile.id) })),
      primitives: atlas.primitives.slice(offset, offset + limit).map(({ cells, ...primitive }) => ({
        ...primitive,
        opaqueCells: cells.filter((cell) => cell !== null).length,
      })),
      offset,
      limit,
      truncated: Math.max(atlas.tiles.length, atlas.primitives.length) > offset + limit,
    };
  }
  const { room, pixels, recipeBytes } = await loadBoundRoom(snapshot, input.recipePath, access);
  const x = input.x ?? 0,
    y = input.y ?? 0,
    width = input.width ?? Math.min(room.width - x, 20),
    height = input.height ?? Math.min(room.height - y, 18);
  if (width < 1 || height < 1 || x + width > room.width || y + height > room.height || width * height > 1_024)
    tilemapError("TILEMAP_INSPECTION_LIMIT", "Inspect a valid region of at most 1,024 room cells.");
  const cells = [];
  for (let row = y; row < y + height; row++)
    cells.push(...room.cells.slice(row * room.width + x, row * room.width + x + width));
  return {
    ...outputReceipt(room, input.recipePath, recipeBytes),
    revision: snapshot.revision,
    region: { x, y, width, height },
    cells: cells.map((cell) => ({ ...cell, pixelsSha256: pixels.patterns.get(cell.tileId) })),
    protectedRegions: room.protectedRegions,
    reservedPaletteSlots: room.reservedPaletteSlots,
    uniquePatterns: new Set(room.cells.map((cell) => pixels.patterns.get(cell.tileId))).size,
    nativeState: "verified-authored-source",
  };
}
/** Direct library calls use the same dependency graph and semantic revision fence as MCP. */
async function withTilemapIndex(projectPath, access, action) {
  if (access) {
    const requested = path.resolve(projectPath);
    if (requested !== access.projectPath && requested !== access.projectRoot)
      tilemapError("STALE_PROJECT", "Indexed access belongs to another project.");
    return action(access);
  }
  const index = new ProjectWorldIndex(projectPath);
  try {
    await index.ensureFresh();
    return await action(index);
  } finally {
    index.dispose();
  }
}
export async function createTilemapAtlas(projectPath, input, access) {
  return withTilemapIndex(projectPath, access, (index) => createTilemapAtlasIndexed(projectPath, input, index));
}
export async function createTilemap(projectPath, input, access) {
  return withTilemapIndex(projectPath, access, (index) => createTilemapIndexed(projectPath, input, index));
}
export async function editTilemap(projectPath, input, access) {
  return withTilemapIndex(projectPath, access, (index) => editTilemapIndexed(projectPath, input, index));
}
export async function compileTilemap(projectPath, input, access) {
  return withTilemapIndex(projectPath, access, (index) => compileTilemapIndexed(projectPath, input, index));
}
export async function inspectTilemap(projectPath, input, access) {
  return withTilemapIndex(projectPath, access, (index) => inspectTilemapIndexed(projectPath, input, index));
}
