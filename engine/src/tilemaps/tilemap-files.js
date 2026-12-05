// A tilemap's files read and checked: an atlas, a room's recipe and its background, each owned by the project and
// within bounds, and the receipt of what a compile wrote.
import { tilemapError, prepareAtlasPixels, validateRoomDimensions, tilePixels } from "./tilemap-compose.js";
import path from "node:path";
import { resolveProjectPath, stableResourceId } from "../project/project-files.js";
import { lstat, open, readdir } from "node:fs/promises";
import { constants } from "node:fs";
import { MAX_TILEMAP_JSON_BYTES, storedAtlasSchema } from "./tilemap-schema.js";
import { sha256Hex } from "../shared/bytes.js";
import { decodePngBytes, validateBackgroundPng } from "../assets/png.js";
import { decodeResourceBytes } from "../project/resource-codec.js";
import { resolveUiPalette, resolvePaletteSlots } from "../graphics/palettes.js";
import { analyzeGraphicsImage } from "../graphics/graphics.js";
import { isSystemError } from "../shared/files.js";
const TILEMAP_FOLDER = "project/tilemaps";
const RECIPE_SUFFIX = ".room.json";
export const MAX_PNG_BYTES = 16 * 1024 * 1024;
export const jsonBytes = (value) => Buffer.from(`${JSON.stringify(value, null, 2)}\n`);
export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success)
    tilemapError(
      "INVALID_TILEMAP_INPUT",
      result.error.issues
        .slice(0, 6)
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; "),
    );
  return result.data;
}
/** Authoring manifests and sources participate in the existing project revision domain. */
export async function ownedPath(root, candidate, kind) {
  const prefix = kind === "background" ? "assets/backgrounds/" : "project/tilemaps/";
  const suffix = kind === "atlas" ? ".atlas.json" : kind === "recipe" ? ".room.json" : ".png";
  if (
    path.isAbsolute(candidate) ||
    candidate.includes("\\") ||
    candidate.includes(":") ||
    !candidate.startsWith(prefix) ||
    !candidate.endsWith(suffix) ||
    candidate.split("/").some((segment) => !segment || segment === "." || segment === "..")
  ) {
    tilemapError(
      "INVALID_TILEMAP_PATH",
      `${kind} paths must be normalized project-relative ${prefix}…${suffix} paths.`,
    );
  }
  const absolute = path.resolve(root, candidate);
  const resolved = await resolveProjectPath(root, absolute);
  if (absolute !== resolved)
    tilemapError("UNSAFE_SYMLINK", "Tilemap ownership paths cannot use symbolic-link aliases.");
  // An internal symlink is legal for some legacy readers but not for revision-owned recipes.
  let current = root;
  for (const segment of candidate.split("/")) {
    current = path.join(current, segment);
    try {
      if ((await lstat(current)).isSymbolicLink())
        tilemapError("UNSAFE_SYMLINK", "Tilemap ownership paths cannot contain symbolic links.");
    } catch (error) {
      if (error.code === "ENOENT") break;
      throw error;
    }
  }
  return absolute;
}
export async function readBytes(root, candidate, maximum) {
  const filename = await resolveProjectPath(root, candidate, { mustExist: true });
  const before = await lstat(filename);
  if (filename !== path.resolve(root, candidate) || before.isSymbolicLink()) {
    tilemapError("UNSAFE_SYMLINK", "Tilemap inputs cannot use untracked symbolic-link aliases.");
  }
  if (!before.isFile() || before.size > maximum)
    tilemapError("TILEMAP_LIMIT", `Tilemap input must be a regular file no larger than ${maximum} bytes.`);
  const flags = constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0);
  const handle = await open(filename, flags).catch((error) => {
    if (error.code === "ELOOP")
      tilemapError("UNSAFE_SYMLINK", "Tilemap input was exchanged for a symbolic link before opening.");
    throw error;
  });
  try {
    const info = await handle.stat();
    const confirmedPath = await resolveProjectPath(root, candidate, { mustExist: true });
    const confirmed = await lstat(confirmedPath);
    if (
      confirmedPath !== filename ||
      confirmed.isSymbolicLink() ||
      info.dev !== before.dev ||
      info.ino !== before.ino ||
      info.dev !== confirmed.dev ||
      info.ino !== confirmed.ino
    ) {
      tilemapError("UNSAFE_SYMLINK", "Tilemap input identity changed before its confined read.");
    }
    if (!info.isFile() || info.size > maximum)
      tilemapError("TILEMAP_LIMIT", `Tilemap input must be a regular file no larger than ${maximum} bytes.`);
    // The extra byte detects growth without an unbounded readFile allocation.
    const bytes = Buffer.alloc(info.size + 1);
    let length = 0;
    while (length < bytes.length) {
      const { bytesRead } = await handle.read(bytes, length, bytes.length - length, length);
      if (bytesRead === 0) break;
      length += bytesRead;
    }
    const after = await handle.stat();
    if (
      length !== info.size ||
      after.size !== info.size ||
      after.mtimeMs !== info.mtimeMs ||
      after.ctimeMs !== info.ctimeMs
    ) {
      tilemapError("STALE_PROJECT_REVISION", "Tilemap input changed during its bounded read.");
    }
    return bytes.subarray(0, length);
  } finally {
    await handle.close();
  }
}
export function parseJson(bytes) {
  try {
    return JSON.parse(bytes.toString("utf8"));
  } catch {
    tilemapError("INVALID_TILEMAP_INPUT", "Tilemap JSON could not be parsed.");
  }
}
// The recipe of the tilemap room a background belongs to, or undefined: recipes are the .room.json files under
// project/tilemaps, and each names its background by ID and path. A file there that cannot be read binds nothing.
export async function recipeBoundToBackground(root, background) {
  const entries = await readdir(path.join(root, TILEMAP_FOLDER), { recursive: true, withFileTypes: true }).catch(
    (error) => {
      if (isSystemError(error, "ENOENT") || isSystemError(error, "ENOTDIR")) return [];
      throw error;
    },
  );
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(RECIPE_SUFFIX)) continue;
    const recipePath = path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/");
    const room = await readBytes(root, recipePath, MAX_TILEMAP_JSON_BYTES)
      .then(parseJson)
      .catch(() => undefined);
    if (room?.backgroundId === background.id || room?.backgroundPath === background.path) return recipePath;
  }
  return undefined;
}
export async function requireMissing(root, filename) {
  const safe = await resolveProjectPath(root, filename);
  try {
    await lstat(safe);
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  tilemapError("TILEMAP_ALREADY_EXISTS", `Refusing to overwrite existing resource ${filename}.`);
}
export async function rejectMonoCompanion(root, filename) {
  const companion = filename.replace(/\.png$/u, ".mono.png");
  const safe = await resolveProjectPath(root, companion);
  try {
    await lstat(safe);
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  tilemapError(
    "UNSUPPORTED_TILEMAP_BACKGROUND",
    "A separate monochrome companion requires its own authoring contract; tilemap v1 will not omit or overwrite it.",
  );
}
export async function readAtlas(root, atlasPath, binding) {
  await ownedPath(root, atlasPath, "atlas");
  const bytes = await readBytes(root, atlasPath, MAX_TILEMAP_JSON_BYTES);
  const rawAtlas = parseJson(bytes);
  parse(storedAtlasSchema, rawAtlas);
  const atlas = rawAtlas;
  if (
    binding &&
    (binding.path !== atlasPath ||
      binding.sha256 !== sha256Hex(bytes) ||
      binding.sourceSha256 !== atlas.sourceSha256 ||
      (binding.id !== undefined && binding.id !== atlas.id) ||
      (binding.sourcePath !== undefined && binding.sourcePath !== atlas.sourcePath))
  ) {
    tilemapError("STALE_TILEMAP_ATLAS", "The atlas differs from its explicit recipe-owned registration.");
  }
  if (!binding && atlas.id !== stableResourceId("tilemap-atlas", atlasPath))
    tilemapError("STALE_TILEMAP_ATLAS", "Atlas identity no longer matches its registered path.");
  await ownedPath(root, atlas.sourcePath, "source");
  const source = await readBytes(root, atlas.sourcePath, MAX_PNG_BYTES);
  if (sha256Hex(source) !== atlas.sourceSha256)
    tilemapError(
      "STALE_TILEMAP_ATLAS",
      "Atlas source PNG changed; explicitly register a new atlas version instead of repainting existing rooms.",
    );
  return { atlas, bytes, sourceBytes: source, pixels: prepareAtlasPixels(atlas, decodePngBytes(source)) };
}
export function selectedScene(snapshot, sceneId) {
  const scene = snapshot.scenesById.get(sceneId);
  if (!scene || snapshot.inventory.scenes.filter((candidate) => candidate.id === sceneId).length !== 1)
    tilemapError("SCENE_NOT_FOUND", `Scene ${sceneId} must resolve uniquely in the selected project.`);
  validateRoomDimensions(Number(scene.width), Number(scene.height));
  if (typeof scene.tilesetId === "string" && scene.tilesetId !== "") {
    tilemapError(
      "UNSUPPORTED_TILEMAP_SCENE",
      "Scenes with an explicit native tileset binding require a separate integration contract.",
    );
  }
  return scene;
}
export function decodeCollisions(scene, count) {
  if (typeof scene.collisions !== "string")
    tilemapError(
      "INVALID_COLLISIONS",
      "Collisions must be a native byte-run string; tilemaps never reset invalid grids.",
    );
  const decoded = decodeResourceBytes(scene.collisions, { maximumValues: count, allowImplicitZeroGrid: true });
  const cells = new Uint8Array(count);
  cells.set(decoded);
  return cells;
}
export async function readBackground(snapshot, scene) {
  const asset = snapshot.assetsById.get(String(scene.backgroundId));
  if (
    !asset ||
    asset.type !== "background" ||
    !asset.metadataPath ||
    snapshot.inventory.assets.filter((candidate) => candidate.id === asset.id).length !== 1
  )
    tilemapError("BACKGROUND_NOT_FOUND", "The selected scene must use a unique registered native background.");
  await ownedPath(snapshot.projectRoot, asset.resourcePath, "background");
  await rejectMonoCompanion(snapshot.projectRoot, asset.resourcePath);
  const pngBytes = await readBytes(snapshot.projectRoot, asset.resourcePath, MAX_PNG_BYTES);
  const metadataBytes = await readBytes(snapshot.projectRoot, asset.metadataPath, MAX_TILEMAP_JSON_BYTES);
  const metadata = parseJson(metadataBytes);
  if (
    !metadata ||
    metadata._resourceType !== "background" ||
    metadata.id !== asset.id ||
    metadata.autoColor === true ||
    metadata.autoColor === 1
  ) {
    tilemapError(
      "UNSUPPORTED_TILEMAP_BACKGROUND",
      "Tilemap v1 requires a registered manual-color background with matching identity.",
    );
  }
  const image = decodePngBytes(pngBytes);
  validateBackgroundPng(image, false);
  if (
    image.width !== Number(scene.width) * 8 ||
    image.height !== Number(scene.height) * 8 ||
    metadata.width !== scene.width ||
    metadata.height !== scene.height ||
    metadata.imageWidth !== image.width ||
    metadata.imageHeight !== image.height
  ) {
    tilemapError(
      "TILEMAP_DIMENSION_MISMATCH",
      "Scene, PNG and native metadata dimensions must already match; no resize is inferred.",
    );
  }
  return { asset, pngBytes, metadataBytes, metadata, image };
}
export function palettePolicy(snapshot, scene) {
  const reservedUiSlot = resolveUiPalette(snapshot.inventory).slot;
  const assignedSlots = resolvePaletteSlots(snapshot.inventory, scene, "background").flatMap((palette, index) =>
    palette === null ? [] : [index],
  );
  return { reservedUiSlot, assignedSlots };
}
export function checkPalette(slot, policy, reserved) {
  if (slot === policy.reservedUiSlot)
    tilemapError("UI_PALETTE_SLOT_RESERVED", `Background palette slot ${slot} is reserved for UI/fonts.`);
  if (reserved.includes(slot))
    tilemapError("TILEMAP_RESERVED_PALETTE", `Background palette slot ${slot} is reserved by this recipe.`);
  if (!policy.assignedSlots.includes(slot))
    tilemapError("UNASSIGNED_PALETTE_SLOT", `Scene background palette slot ${slot} has no native assignment.`);
}
export function captureCells(image, pixels, palettes, collisions) {
  const firstTileByPattern = new Map();
  for (const [id, pattern] of pixels.patterns)
    if (!firstTileByPattern.has(pattern)) firstTileByPattern.set(pattern, id);
  const width = image.width / 8;
  return Array.from({ length: width * (image.height / 8) }, (_, index) => {
    const tileId = firstTileByPattern.get(sha256Hex(tilePixels(image, index % width, Math.floor(index / width))));
    if (!tileId)
      tilemapError(
        "TILEMAP_CAPTURE_TILE_MISSING",
        `Existing tile (${index % width}, ${Math.floor(index / width)}) has no exact named atlas match; capture wrote nothing. Add an explicit source tile and register a new atlas version.`,
      );
    return { tileId, paletteByte: palettes[index], collisionByte: collisions[index] };
  });
}
export function sourceAnalysis(snapshot, scene, room, image) {
  const override = scene.colorModeOverride;
  const mode =
    override === "mono" || override === "mixed" || override === "color"
      ? override
      : (snapshot.settings.colorMode ?? "mixed");
  const analysis = analyzeGraphicsImage(image, room.backgroundPath, {
    kind: "background",
    colorMode: mode,
    allowFlipDeduplication: false,
  });
  if (!analysis.valid || analysis.validationStatus !== "valid")
    tilemapError(
      "TILEMAP_GRAPHICS_INVALID",
      `Native background analysis failed: ${JSON.stringify(analysis.violationCounts)}.`,
    );
  const cap = Math.min(room.maxUniqueTiles ?? analysis.tileBudget.limit, analysis.tileBudget.limit);
  if (analysis.uniqueTiles > cap)
    tilemapError(
      "TILEMAP_TILE_BUDGET",
      `${analysis.uniqueTiles} exact 8 × 8 patterns exceed the caller/native cap ${cap}.`,
    );
  const tileSlotHistogram = {};
  for (const cell of room.cells) tileSlotHistogram[cell.paletteByte] = (tileSlotHistogram[cell.paletteByte] ?? 0) + 1;
  return {
    uniqueTiles: analysis.uniqueTiles,
    totalTiles: analysis.totalTiles,
    nativeLimit: analysis.tileBudget.limit,
    receivingCap: cap,
    colorMode: mode,
    flipDeduplication: false,
    tileSlotHistogram,
    validation: "authored-source-only",
  };
}
export function outputReceipt(room, recipePath, recipeBytes = jsonBytes(room)) {
  return {
    recipePath,
    atlasPath: room.atlasPath,
    sceneId: room.sceneId,
    backgroundId: room.backgroundId,
    predecessorBackgroundId: room.predecessorBackgroundId,
    width: room.width,
    height: room.height,
    units: room.units,
    outputs: {
      png: { path: room.backgroundPath, sha256: room.native.pngSha256 },
      metadata: { path: `${room.backgroundPath}.gbsres`, sha256: room.native.metadataSha256 },
      recipe: { path: recipePath, sha256: sha256Hex(recipeBytes) },
    },
  };
}
