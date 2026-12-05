// An imported PNG checked before anything reads it: its size, chunks and dimensions within bounds, its pixels decoded
// once, and a background's colours and dimensions the game can draw.
import { assetError } from "./asset-common.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { inflateSync } from "node:zlib";
import { PNG } from "pngjs";
import { resolveProjectPath } from "../project/project-files.js";
import path from "node:path";
import { open } from "node:fs/promises";
export const MAX_PNG_BYTES = 16 * 1024 * 1024;
const MAX_PNG_CHUNKS = 4_096;
const MAX_BACKGROUND_DIMENSION = 2040;
const MAX_BACKGROUND_PIXELS = 1_048_320;
// At most eight bytes per source pixel (16-bit RGBA), plus Adam7 filter bytes.
const MAX_PNG_INFLATED_BYTES = MAX_BACKGROUND_PIXELS * 8 + MAX_BACKGROUND_DIMENSION * 7;
const PNG_IHDR = 0x49484452;
const PNG_PLTE = 0x504c5445;
const PNG_IDAT = 0x49444154;
const PNG_IEND = 0x49454e44;
const ADAM7_PASSES = [
  [0, 0, 8, 8],
  [4, 0, 8, 8],
  [0, 4, 4, 8],
  [2, 0, 4, 4],
  [0, 2, 2, 4],
  [1, 0, 2, 2],
  [0, 1, 1, 2],
];
const BACKGROUND_COLORS = new Set(["#071821", "#306850", "#86c06c", "#e0f8cf"]);
const SPRITE_COLORS = new Set(["#071821", "#86c06c", "#e0f8cf", "#65ff00"]);
function colorAt(image, offset) {
  return `#${(image.data[offset] ?? 0).toString(16).padStart(2, "0")}${(image.data[offset + 1] ?? 0)
    .toString(16)
    .padStart(2, "0")}${(image.data[offset + 2] ?? 0).toString(16).padStart(2, "0")}`;
}
function validatePngDimensions(width, height, resourcePath) {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > MAX_BACKGROUND_DIMENSION ||
    height > MAX_BACKGROUND_DIMENSION ||
    width * height > MAX_BACKGROUND_PIXELS
  ) {
    assetError("INVALID_ASSET_DIMENSIONS", "PNG dimensions exceed bounded native game asset limits.", resourcePath);
  }
}
function validatePngHeader(bytes, resourcePath) {
  if (
    bytes.length < 24 ||
    !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE) ||
    bytes.readUInt32BE(8) !== 13 ||
    bytes.readUInt32BE(12) !== PNG_IHDR
  ) {
    assetError("INVALID_PNG", "The asset is not a valid PNG image.", resourcePath);
  }
  validatePngDimensions(bytes.readUInt32BE(16), bytes.readUInt32BE(20), resourcePath);
}
/** Check the exact stream pngjs will inflate, before its parser can allocate. */
function validatePngStream(bytes) {
  if (bytes.length < 33) throw new Error("Truncated IHDR chunk.");
  const width = bytes.readUInt32BE(16),
    height = bytes.readUInt32BE(20);
  const depth = bytes[24],
    colorType = bytes[25],
    interlace = bytes[28];
  const channels = new Map([
    [0, 1],
    [2, 3],
    [3, 1],
    [4, 2],
    [6, 4],
  ]).get(colorType);
  const depths = colorType === 0 ? [1, 2, 4, 8, 16] : colorType === 3 ? [1, 2, 4, 8] : [8, 16];
  if (
    channels === undefined ||
    !depths.includes(depth) ||
    bytes[26] !== 0 ||
    bytes[27] !== 0 ||
    (interlace !== 0 && interlace !== 1)
  ) {
    throw new Error("Unsupported PNG color, depth, compression, filter, or interlace method.");
  }
  let compressedLength = 0;
  let chunkCount = 0;
  let idatState = 0; // 0: before IDAT, 1: consecutive IDAT chunks, 2: after IDAT.
  let hasPalette = false,
    hasEnd = false;
  for (let offset = 8; offset < bytes.length;) {
    if (++chunkCount > MAX_PNG_CHUNKS) throw new Error(`PNG exceeds the ${MAX_PNG_CHUNKS}-chunk safety limit.`);
    if (bytes.length - offset < 12) throw new Error("Truncated PNG chunk.");
    const length = bytes.readUInt32BE(offset),
      type = bytes.readUInt32BE(offset + 4);
    if (length > bytes.length - offset - 12) throw new Error("PNG chunk length exceeds the input.");
    const end = offset + length + 12;
    if (type === PNG_IHDR && (offset !== 8 || length !== 13))
      throw new Error("PNG requires one leading 13-byte IHDR chunk.");
    if (type === PNG_PLTE) {
      if (hasPalette || idatState !== 0 || length === 0 || length > 768 || length % 3 !== 0) {
        throw new Error("PNG requires at most one palette of 1–256 entries before IDAT.");
      }
      hasPalette = true;
    }
    if (type === PNG_IDAT) {
      if (idatState === 2) throw new Error("PNG IDAT chunks must be consecutive.");
      idatState = 1;
      compressedLength += length;
    } else if (idatState === 1) {
      idatState = 2;
    }
    if (type === PNG_IEND) {
      if (length !== 0 || end !== bytes.length) throw new Error("PNG requires a terminal empty IEND chunk.");
      hasEnd = true;
    }
    offset = end;
  }
  if (!hasEnd || compressedLength === 0 || (colorType === 3 && !hasPalette))
    throw new Error("PNG is missing image data, palette, or IEND.");
  const passes = interlace === 1 ? ADAM7_PASSES : [[0, 0, 1, 1]];
  let inflatedLength = 0;
  for (const [startX, startY, stepX, stepY] of passes) {
    const passWidth = Math.max(0, Math.ceil((width - startX) / stepX));
    const passHeight = Math.max(0, Math.ceil((height - startY) / stepY));
    if (passWidth && passHeight) inflatedLength += (Math.ceil((passWidth * channels * depth) / 8) + 1) * passHeight;
  }
  if (!Number.isSafeInteger(inflatedLength) || inflatedLength < 1 || inflatedLength > MAX_PNG_INFLATED_BYTES) {
    throw new Error("PNG decompression exceeds the bounded source-pixel limit.");
  }
  // Copy in a second pass rather than allocating an array per untrusted chunk.
  const compressed = Buffer.allocUnsafe(compressedLength);
  let written = 0;
  for (let offset = 8; offset < bytes.length;) {
    const length = bytes.readUInt32BE(offset);
    if (bytes.readUInt32BE(offset + 4) === PNG_IDAT) {
      bytes.copy(compressed, written, offset + 8, offset + 8 + length);
      written += length;
    }
    offset += length + 12;
  }
  // pngjs's Adam7 branch lacks an output cap; its noninterlaced branch can
  // silently truncate extra data. Prove the exact length with Node's capped
  // inflater first. pngjs then receives the same private, size-proven bytes.
  const inflated = inflateSync(compressed, { maxOutputLength: inflatedLength });
  if (inflated.length !== inflatedLength) throw new Error("PNG scanline data does not match its header dimensions.");
  return { width, height };
}
/** Decode bounded PNG bytes without accessing or modifying a project. */
export function decodePngBytes(bytes, resourcePath) {
  if (bytes.length > MAX_PNG_BYTES) {
    assetError("ASSET_TOO_LARGE", `PNG exceeds the ${MAX_PNG_BYTES}-byte safety limit.`, resourcePath);
  }
  // Do not let a caller's shared backing buffer change between preflight and decode.
  const input = Buffer.from(bytes);
  validatePngHeader(input, resourcePath);
  try {
    const { width, height } = validatePngStream(input);
    const image = PNG.sync.read(input, { checkCRC: true });
    if (image.width !== width || image.height !== height || image.data.length !== width * height * 4) {
      throw new Error("Decoded PNG dimensions or RGBA length differ from the bounded header.");
    }
    return image;
  } catch (error) {
    assetError(
      "INVALID_PNG",
      `PNG decoding or CRC validation failed: ${error instanceof Error ? error.message : String(error)}`,
      resourcePath,
    );
  }
}
export async function readBoundedPng(projectRoot, filename) {
  const safePath = await resolveProjectPath(projectRoot, filename, { mustExist: true });
  if (path.extname(safePath).toLowerCase() !== ".png") {
    assetError("INVALID_ASSET_PATH", "Native image assets must use the .png extension.", safePath);
  }
  const handle = await open(safePath, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile()) assetError("INVALID_ASSET", "A native game asset must be a regular PNG file.", safePath);
    if (info.size > MAX_PNG_BYTES) {
      assetError("ASSET_TOO_LARGE", `PNG exceeds the ${MAX_PNG_BYTES}-byte safety limit.`, safePath);
    }
    const header = Buffer.alloc(24);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    validatePngHeader(header.subarray(0, bytesRead), safePath);
    const bytes = await handle.readFile();
    return { bytes, image: decodePngBytes(bytes, safePath) };
  } finally {
    await handle.close();
  }
}
export function validatePixels(image, kind, autoColor) {
  for (let index = 0; index < image.data.length; index += 4) {
    const alpha = image.data[index + 3] ?? 0;
    const color = colorAt(image, index);
    if (kind === "background") {
      if (alpha !== 255) {
        assetError("BACKGROUND_TRANSPARENCY", "native game backgrounds must be completely opaque.");
      }
      if (!autoColor && !BACKGROUND_COLORS.has(color)) {
        assetError(
          "INVALID_BACKGROUND_COLOR",
          `Manual-color backgrounds cannot contain ${color}: use only ${[...BACKGROUND_COLORS].join(", ")}, or set autoColor:true (background.autoColor on asset_import) for automatic palettes from the PNG's colours.`,
        );
      }
    } else {
      if (alpha !== 0 && alpha !== 255) {
        assetError("SPRITE_PARTIAL_TRANSPARENCY", "native game sprites cannot contain partially transparent pixels.");
      }
      if (alpha !== 0 && !SPRITE_COLORS.has(color)) {
        assetError("INVALID_SPRITE_COLOR", `native game sprite source artwork cannot contain ${color}.`);
      }
    }
  }
}
export function validateBackgroundDimensions(width, height) {
  validatePngDimensions(width, height);
  if (width < 160 || height < 144 || width % 8 !== 0 || height % 8 !== 0) {
    assetError(
      "INVALID_BACKGROUND_DIMENSIONS",
      "Backgrounds must be at least 160 × 144 and divisible into 8 × 8 tiles.",
    );
  }
}
/** Validate native background dimensions, opacity, and manual source shades. */
export function validateBackgroundPng(image, autoColor = false) {
  validatePngDimensions(image.width, image.height);
  if (image.data.length !== image.width * image.height * 4) {
    assetError("INVALID_PNG", "Decoded PNG pixels must contain exactly four RGBA bytes per pixel.");
  }
  validatePixels(image, "background", autoColor);
  validateBackgroundDimensions(image.width, image.height);
}
