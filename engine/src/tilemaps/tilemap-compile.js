// A room compiled from its recipe and atlas (tilemap_compile): its background and collisions written as GB Studio's own.
import { applyPreparedProjectTransaction } from "../authoring/scene-batch.js";
import {
  palettePolicy,
  readAtlas,
  checkPalette,
  sourceAnalysis,
  readBytes,
  parseJson,
  jsonBytes,
  outputReceipt,
  parse,
  ownedPath,
  selectedScene,
  readBackground,
  decodeCollisions,
} from "./tilemap-files.js";
import {
  tilemapError,
  setTilemapCollisionCells,
  replaceTilemapCells,
  applyTilemapOperations,
  tilemapDiff,
  renderTilemap,
  validateRoomCells,
} from "./tilemap-compose.js";
import { sha256Hex } from "../shared/bytes.js";
import { isDeepStrictEqual } from "node:util";
import { PNG } from "pngjs";
import { applyBackgroundPaletteEdits, decodeBackgroundPaletteTiles } from "../graphics/background-palettes.js";
import { MAX_TILEMAP_JSON_BYTES, storedRoomSchema, tilemapSchemas } from "./tilemap-schema.js";
import { applyCollisionEdits } from "../authoring/collisions.js";
import { stableResourceId } from "../project/project-files.js";
function primitiveMeaning(primitive) {
  return Object.fromEntries(Object.entries(primitive).filter(([key]) => key !== "name"));
}
export async function compileRoom(projectPath, input, operations, access) {
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectPath,
    input,
    async (snapshot) => {
      const bound = await loadBoundRoom(snapshot, input.recipePath, access);
      const policy = palettePolicy(snapshot, bound.scene);
      let pixels = bound.pixels;
      let room;
      if (operations.some((operation) => operation.type === "set_collision_cells")) {
        const operation = operations[0];
        if (operations.length !== 1 || operation.type !== "set_collision_cells")
          tilemapError(
            "INVALID_TILEMAP_OPERATION",
            "Selected collision changes must be the sole operation in their revision-bound batch.",
          );
        room = setTilemapCollisionCells(bound.room, pixels, operation);
      } else if (operations.some((operation) => operation.type === "replace_cells")) {
        const operation = operations[0];
        if (operations.length !== 1 || operation.type !== "replace_cells")
          tilemapError(
            "INVALID_TILEMAP_OPERATION",
            "Selected-cell replacement must be the sole operation in its revision-bound batch.",
          );
        const target =
          operation.atlasPath === bound.room.atlasPath
            ? { atlas: bound.atlas, pixels: bound.pixels, bytes: bound.atlasBytes }
            : await readAtlas(snapshot.projectRoot, operation.atlasPath);
        if (sha256Hex(target.bytes) !== operation.atlasSha256)
          tilemapError("STALE_TILEMAP_ATLAS", "The selected replacement atlas does not match its explicit hash.");
        // A separately registered atlas may add patterns, but must not rebind any
        // existing tile or primitive. Diff/render then share the same old meanings.
        for (const [id, pattern] of bound.pixels.patterns) {
          if (target.pixels.patterns.get(id) !== pattern)
            tilemapError("TILEMAP_ATLAS_REBIND", `Replacement atlas changes or removes existing tile ${id}.`);
        }
        for (const primitive of bound.atlas.primitives) {
          const replacement = target.atlas.primitives.find((entry) => entry.id === primitive.id);
          if (
            replacement === undefined ||
            !isDeepStrictEqual(primitiveMeaning(replacement), primitiveMeaning(primitive))
          ) {
            tilemapError(
              "TILEMAP_ATLAS_REBIND",
              `Replacement atlas changes or removes existing primitive ${primitive.id}.`,
            );
          }
        }
        pixels = target.pixels;
        room = replaceTilemapCells(bound.room, pixels, operation);
        for (const cell of operation.cells) {
          if (cell.before.paletteByte !== cell.after.paletteByte)
            checkPalette(cell.after.paletteByte, policy, room.reservedPaletteSlots);
        }
        room = { ...room, atlasPath: operation.atlasPath, atlasSha256: operation.atlasSha256 };
      } else {
        // Validate every explicit palette action, including no-op slots and overlapping stamps.
        for (const operation of operations) {
          if (
            operation.type === "replace_cells" ||
            operation.type === "adopt_binding" ||
            operation.type === "set_collision_cells"
          )
            continue;
          const primitive = bound.atlas.primitives.find((entry) => entry.id === operation.primitiveId);
          for (const cell of primitive?.cells ?? [])
            if (cell?.paletteSlot !== undefined)
              checkPalette(cell.paletteSlot, policy, bound.room.reservedPaletteSlots);
        }
        room = applyTilemapOperations(bound.room, bound.atlas, operations);
      }
      const difference = tilemapDiff(bound.room.cells, room.cells, room.width, pixels);
      const image = renderTilemap(room, pixels);
      const analysis = sourceAnalysis(snapshot, bound.scene, room, image);
      const png = difference.pixelTiles === 0 ? bound.background.pngBytes : PNG.sync.write(image);
      const paletteEdits = room.cells.flatMap((cell, index) =>
        cell.paletteByte === bound.room.cells[index].paletteByte
          ? []
          : [{ x: index % room.width, y: Math.floor(index / room.width), slot: cell.paletteByte }],
      );
      let metadata = bound.background.metadata;
      for (let start = 0; start < paletteEdits.length; start += 1_024) {
        metadata = applyBackgroundPaletteEdits(metadata, {
          width: room.width,
          height: room.height,
          edits: paletteEdits.slice(start, start + 1_024),
          ...policy,
        }).metadata;
      }
      const collisionEdits = room.cells.flatMap((cell, index) =>
        cell.collisionByte === bound.room.cells[index].collisionByte
          ? []
          : [{ shape: "tile", x: index % room.width, y: Math.floor(index / room.width), value: cell.collisionByte }],
      );
      const sceneBytes = await readBytes(snapshot.projectRoot, bound.scene.resourcePath, MAX_TILEMAP_JSON_BYTES);
      let sceneResource = parseJson(sceneBytes);
      const sceneOperations = [];
      for (let start = 0; start < collisionEdits.length; start += 1_024) {
        const edits = collisionEdits.slice(start, start + 1_024);
        sceneResource = applyCollisionEdits(sceneResource, { sceneId: bound.scene.id, edits }).scene;
        sceneOperations.push({ type: "collision.edit", edits });
      }
      const metadataBytes = difference.paletteCells === 0 ? bound.background.metadataBytes : jsonBytes(metadata);
      room = {
        ...room,
        native: {
          pngSha256: sha256Hex(png),
          metadataSha256: sha256Hex(metadataBytes),
          collisions: String(sceneResource.collisions),
        },
      };
      const recipeBytes = isDeepStrictEqual(room, bound.room) ? bound.recipeBytes : jsonBytes(room);
      const files = [
        { relativePath: input.recipePath, before: bound.recipeBytes, after: recipeBytes },
        { relativePath: room.backgroundPath, before: bound.background.pngBytes, after: png },
        { relativePath: `${room.backgroundPath}.gbsres`, before: bound.background.metadataBytes, after: metadataBytes },
      ];
      return {
        files,
        ...(sceneOperations.length === 0 ? {} : { sceneBatch: { sceneId: room.sceneId, operations: sceneOperations } }),
        value: {
          ...outputReceipt(room, input.recipePath, recipeBytes),
          analysis,
          difference,
          sceneFields: sceneOperations.length === 0 ? [] : ["collisions"],
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
export async function compileTilemapIndexed(projectPath, rawInput, access) {
  const input = parse(tilemapSchemas.compile, rawInput);
  return compileRoom(projectPath, input, [], access);
}
export async function loadBoundRoom(snapshot, recipePath, access, adoption) {
  await ownedPath(snapshot.projectRoot, recipePath, "recipe");
  const recipeBytes = await readBytes(snapshot.projectRoot, recipePath, MAX_TILEMAP_JSON_BYTES);
  const rawRoom = parseJson(recipeBytes);
  parse(storedRoomSchema, rawRoom);
  // Schema validation must not normalize full retained records (for example names).
  const room = rawRoom;
  if (
    adoption &&
    (room.adoptedBinding ||
      sha256Hex(recipeBytes) !== adoption.before.recipeSha256 ||
      room.id !== adoption.identity.roomId ||
      room.backgroundId !== adoption.identity.backgroundId ||
      room.sceneId !== adoption.identity.sceneId)
  ) {
    tilemapError("TILEMAP_ADOPTION_PREIMAGE", "Adoption requires the exact unadopted recipe preimage.");
  }
  const binding = room.adoptedBinding;
  if (
    binding
      ? binding.atlas.sha256 !== binding.preimages.atlasSha256 ||
        binding.atlas.sourceSha256 !== binding.preimages.sourceSha256 ||
        binding.recipePath !== recipePath ||
        binding.roomId !== room.id ||
        binding.sceneId !== room.sceneId ||
        binding.backgroundId !== room.backgroundId ||
        binding.backgroundPath !== room.backgroundPath
      : !adoption &&
        (room.id !== stableResourceId("tilemap-room", recipePath) ||
          room.backgroundId !== stableResourceId("asset", "background", room.backgroundPath))
  ) {
    tilemapError("STALE_TILEMAP_BINDING", "Recipe or background identity no longer matches its registered path.");
  }
  const scene = selectedScene(snapshot, room.sceneId);
  if (scene.backgroundId !== room.backgroundId || scene.width !== room.width || scene.height !== room.height)
    tilemapError(
      "STALE_TILEMAP_BINDING",
      "The scene binding/dimensions changed outside this recipe; no automatic rebind or resize is permitted.",
    );
  if (scene.collisions !== room.native.collisions)
    tilemapError(
      "STALE_TILEMAP_OUTPUT",
      "Native collisions changed outside this recipe; no collision overwrite is permitted.",
    );
  const background = await readBackground(snapshot, scene);
  if (
    background.asset.resourcePath !== room.backgroundPath ||
    sha256Hex(background.pngBytes) !== room.native.pngSha256 ||
    sha256Hex(background.metadataBytes) !== room.native.metadataSha256
  )
    tilemapError(
      "STALE_TILEMAP_OUTPUT",
      "The native PNG or sidecar changed outside this recipe; preserve the edit and explicitly capture a new version.",
    );
  if (snapshot.inventory.scenes.some((other) => other.id !== scene.id && other.backgroundId === room.backgroundId))
    tilemapError(
      "TILEMAP_SHARED_BACKGROUND",
      "This background is now shared; create an additive room version instead of repainting other scenes.",
    );
  if (!access.coverage.complete)
    tilemapError(
      "TILEMAP_DEPENDENCY_UNCERTAIN",
      "The selected project's dependency coverage is incomplete; no native tilemap output was changed. Use world_dependencies and its coverageCursor for the actual reasons, including unresolved native references or an unsupported custom-event source, authored contract, or invocation. Successful compilation, retrying or adopt_binding cannot establish an unsupported custom-event contract. Atlas-only inspection remains available.",
    );
  const references = access.structuralReferences({
    type: "asset",
    id: room.backgroundId,
    resourcePath: background.asset.metadataPath,
  });
  if (
    references.some(
      (reference) =>
        reference.owner.sceneId !== scene.id && reference.owner.resourcePath !== background.asset.metadataPath,
    )
  )
    tilemapError(
      "TILEMAP_SHARED_BACKGROUND",
      "Another authored owner references this background; replacement is not confined to the selected scene.",
    );
  const atlasBinding = adoption
    ? {
        path: room.atlasPath,
        id: adoption.identity.atlasId,
        sha256: adoption.before.atlasSha256,
        sourceSha256: adoption.before.sourceSha256,
      }
    : binding?.atlas.path === room.atlasPath
      ? binding.atlas
      : undefined;
  const {
    atlas,
    bytes: atlasBytes,
    sourceBytes,
    pixels,
  } = await readAtlas(snapshot.projectRoot, room.atlasPath, atlasBinding);
  if (sha256Hex(atlasBytes) !== room.atlasSha256)
    tilemapError("STALE_TILEMAP_ATLAS", "Atlas manifest changed; register/capture a new version explicitly.");
  validateRoomCells(room, pixels);
  const currentPalettes = decodeBackgroundPaletteTiles(background.metadata, room.cells.length);
  const currentCollisions = decodeCollisions(scene, room.cells.length);
  if (
    !renderTilemap(room, pixels).data.equals(background.image.data) ||
    room.cells.some(
      (cell, index) => cell.paletteByte !== currentPalettes[index] || cell.collisionByte !== currentCollisions[index],
    )
  ) {
    tilemapError(
      "TILEMAP_RECIPE_DIVERGED",
      "Recipe cells differ from their compiled native state; use tilemap_edit or explicitly capture a new recipe, never an implicit repaint.",
    );
  }
  return { room, recipeBytes, scene, background, atlas, atlasBytes, sourceBytes, pixels };
}
