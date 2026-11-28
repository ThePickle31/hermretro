// A dialogue font loaded as the game draws it: its PNG read from the project within its bounds, and each glyph's
// width measured and mapped to the characters it draws.
import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { PNG } from "pngjs";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
export const TILE_SIZE = 8;
const MAX_FONT_BYTES = 4 * 1024 * 1024;
const MAX_FONT_DIMENSION = 1024;
const indexedFontCache = new WeakMap();
function isInsideRoot(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}
async function readBoundedProjectFile(projectRoot, resourcePath) {
  const candidate = path.resolve(projectRoot, resourcePath);
  if (!isInsideRoot(projectRoot, candidate)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `Resource is outside the project: ${resourcePath}`,
      resourcePath,
    );
  }
  let canonical;
  try {
    canonical = await realpath(candidate);
  } catch (error) {
    throw new GameStudioProjectError(
      "RESOURCE_NOT_FOUND",
      `Project resource does not exist: ${resourcePath}`,
      resourcePath,
    );
  }
  if (!isInsideRoot(projectRoot, canonical)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `Resource resolves outside the project: ${resourcePath}`,
      resourcePath,
    );
  }
  const info = await stat(canonical);
  if (!info.isFile() || info.size > MAX_FONT_BYTES) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Resource is not a bounded regular file: ${resourcePath}`,
      resourcePath,
    );
  }
  return readFile(canonical);
}
function decodeFontImage(bytes, resourcePath) {
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new GameStudioProjectError("INVALID_FONT", `Font is not a valid PNG: ${resourcePath}`, resourcePath);
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (
    width < TILE_SIZE ||
    height < TILE_SIZE ||
    width > MAX_FONT_DIMENSION ||
    height > MAX_FONT_DIMENSION ||
    width % TILE_SIZE !== 0 ||
    height % TILE_SIZE !== 0
  ) {
    throw new GameStudioProjectError(
      "INVALID_FONT",
      `Font atlas dimensions must be bounded multiples of eight: ${resourcePath}`,
      resourcePath,
    );
  }
  try {
    return PNG.sync.read(bytes);
  } catch (error) {
    throw new GameStudioProjectError(
      "INVALID_FONT",
      `Could not decode font atlas ${resourcePath}: ${error instanceof Error ? error.message : String(error)}`,
      resourcePath,
    );
  }
}
function isMagenta(image, x, y) {
  const offset = (image.width * y + x) * 4;
  return (
    image.data[offset] === 255 &&
    image.data[offset + 1] === 0 &&
    image.data[offset + 2] === 255 &&
    (image.data[offset + 3] ?? 0) > 0
  );
}
function measureGlyph(image, index) {
  const columns = image.width / TILE_SIZE;
  const startX = (index % columns) * TILE_SIZE;
  const startY = Math.floor(index / columns) * TILE_SIZE;
  let width = TILE_SIZE;
  while (width > 0) {
    let padding = true;
    for (let y = 0; y < TILE_SIZE; y += 1) {
      if (!isMagenta(image, startX + width - 1, startY + y)) {
        padding = false;
        break;
      }
    }
    if (!padding) break;
    width -= 1;
  }
  return Math.max(width, 1);
}
function addMappings(mapping, source, glyphCount) {
  if (!isObject(source)) return;
  for (const [key, value] of Object.entries(source)) {
    if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value < glyphCount) {
      mapping.set(key, value);
    } else if (typeof value === "string" && /^\d+$/u.test(key)) {
      const index = Number(key);
      if (index >= 0 && index < glyphCount) mapping.set(value, index);
    }
  }
}
export async function loadDialogueFont(inventory, requestedFontId, access) {
  const fontId =
    requestedFontId ?? (typeof inventory.settings.defaultFontId === "string" ? inventory.settings.defaultFontId : "");
  const fonts = inventory.assets.filter((asset) => asset.type === "font");
  const asset = fontId ? fonts.find((candidate) => candidate.id === fontId) : fonts.length === 1 ? fonts[0] : undefined;
  if (!asset) {
    throw new GameStudioProjectError(
      "FONT_NOT_FOUND",
      fontId ? `The selected font does not exist: ${fontId}` : "The project has no unambiguous selected font",
    );
  }
  const mappingPath = asset.resourcePath.replace(/\.png$/iu, ".json");
  const indexedAccess = access;
  const pngDigest = indexedAccess?.authoredFile?.(asset.resourcePath)?.sha256;
  const sidecarDigest = asset.metadataPath ? indexedAccess?.authoredFile?.(asset.metadataPath)?.sha256 : undefined;
  const mappingDigest = indexedAccess?.authoredFile?.(mappingPath)?.sha256;
  const cacheKey =
    pngDigest === undefined
      ? undefined
      : JSON.stringify([asset.id, fontId, pngDigest, sidecarDigest ?? null, mappingDigest ?? null]);
  if (access && cacheKey) {
    const cached = indexedFontCache.get(access)?.get(cacheKey);
    if (cached) return cached;
  }
  const image = decodeFontImage(
    await readBoundedProjectFile(inventory.projectRoot, asset.resourcePath),
    asset.resourcePath,
  );
  const glyphCount = (image.width / TILE_SIZE) * (image.height / TILE_SIZE);
  const glyphWidths = Array.from({ length: glyphCount }, (_, index) => measureGlyph(image, index));
  const mapping = new Map();
  for (let index = 0; index < glyphCount; index += 1) {
    mapping.set(String.fromCodePoint(index + 32), index);
  }
  addMappings(mapping, asset.mapping, glyphCount);
  try {
    const parsed = JSON.parse((await readBoundedProjectFile(inventory.projectRoot, mappingPath)).toString("utf8"));
    if (isObject(parsed)) addMappings(mapping, parsed.mapping, glyphCount);
  } catch (error) {
    if (!(error instanceof GameStudioProjectError) || error.code !== "RESOURCE_NOT_FOUND") throw error;
  }
  const font = {
    id: asset.id,
    name: asset.name,
    variableWidth: glyphWidths.some((width) => width !== TILE_SIZE),
    image,
    glyphWidths,
    mapping,
    resourcePath: asset.resourcePath,
  };
  if (access && cacheKey) {
    let fonts = indexedFontCache.get(access);
    if (!fonts) {
      fonts = new Map();
      indexedFontCache.set(access, fonts);
    }
    fonts.set(cacheKey, font);
    if (fonts.size > 32) fonts.delete(fonts.keys().next().value);
  }
  return font;
}
