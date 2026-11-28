// What a capture must be before the preview's store keeps it: its build's and its own identity, a screenshot or
// video of a known kind and size, a PNG that reads as one, and its record within bounds.
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { PNG } from "pngjs";
export const MAX_PREVIEW_SCREENSHOT_BYTES = 8 * 1024 * 1024;
export const MAX_PREVIEW_VIDEO_BYTES = 128 * 1024 * 1024;
export const MAX_PREVIEW_CAPTURE_METADATA_BYTES = 2 * 1024 * 1024;
export const MAX_HEADER_BYTES = 4096;
export const CAPTURE_ID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
export const SHA256 = /^[a-f0-9]{64}$/;
export const FORMAT = "modretro-preview-capture";
export const PHYSICAL_FORMAT = "modretro-physical-capture";
export function physical(identity) {
  return "source" in identity;
}
export class PreviewCaptureStoreError extends Error {
  code;
  partial;
  constructor(code, message, partial, options) {
    super(message, options);
    this.code = code;
    this.partial = partial;
    this.name = "PreviewCaptureStoreError";
  }
}
export function fail(code, message) {
  throw new PreviewCaptureStoreError(code, message);
}
function buildIdentity(value) {
  if (
    !value ||
    typeof value.romSha256 !== "string" ||
    !SHA256.test(value.romSha256.toLowerCase()) ||
    typeof value.runtimeSha256 !== "string" ||
    !SHA256.test(value.runtimeSha256.toLowerCase()) ||
    typeof value.sourceRevision !== "string" ||
    !value.sourceRevision.trim() ||
    value.sourceRevision.length > 1024 ||
    !Number.isInteger(value.cartridgeType) ||
    value.cartridgeType < 0 ||
    value.cartridgeType > 255
  ) {
    fail("INVALID_IDENTITY", "Captures require the exact ROM, runtime, source revision, and cartridge type.");
  }
  return {
    romSha256: value.romSha256.toLowerCase(),
    runtimeSha256: value.runtimeSha256.toLowerCase(),
    sourceRevision: value.sourceRevision,
    cartridgeType: value.cartridgeType,
  };
}
export function captureIdentity(value) {
  if (value && physical(value)) {
    if (
      value.source !== "physical-uvc" ||
      !CAPTURE_ID.test(value.sessionId) ||
      !Number.isSafeInteger(value.generation) ||
      value.generation < 0
    ) {
      fail("INVALID_IDENTITY", "Physical captures require a local session and selection generation.");
    }
    return { source: "physical-uvc", sessionId: value.sessionId, generation: value.generation };
  }
  return buildIdentity(value);
}
export function mediaType(kind, value) {
  if (typeof value !== "string" || value.length > 200) fail("INVALID_MEDIA", "Unsupported capture MIME type.");
  const mimeType = value.trim().toLowerCase();
  if (kind === "screenshot" && mimeType === "image/png")
    return { mimeType, extension: "png", limit: MAX_PREVIEW_SCREENSHOT_BYTES };
  const video = /^(video\/(webm|mp4))(?:;\s*codecs=(?:"[a-z0-9., _-]+"|[a-z0-9.,_-]+))?$/.exec(mimeType);
  if (kind === "video" && video) return { mimeType, extension: video[2], limit: MAX_PREVIEW_VIDEO_BYTES };
  return fail("INVALID_MEDIA", "Captures must be PNG screenshots or WebM/MP4 videos.");
}
export function dimensions(width, height) {
  return (
    Number.isInteger(width) &&
    Number.isInteger(height) &&
    Number(width) > 0 &&
    Number(height) > 0 &&
    Number(width) <= 4096 &&
    Number(height) <= 4096 &&
    Number(width) * Number(height) <= 4_194_304
  );
}
export function validateHeader(kind, extension, header, size, metadata) {
  if (kind === "screenshot") {
    if (
      size < 45 ||
      header.length < 33 ||
      !header.subarray(0, 8).equals(PNG_SIGNATURE) ||
      header.readUInt32BE(8) !== 13 ||
      header.toString("ascii", 12, 16) !== "IHDR"
    )
      fail("INVALID_MEDIA", "The screenshot is not a PNG image.");
    const width = header.readUInt32BE(16),
      height = header.readUInt32BE(20);
    if (
      !dimensions(width, height) ||
      (metadata.width !== undefined && (metadata.width !== width || metadata.height !== height))
    ) {
      fail("INVALID_MEDIA", "The PNG dimensions are invalid or differ from its metadata.");
    }
    // Canvas PNGs are non-interlaced. Check this before decoding: pngjs bounds
    // its non-interlaced inflate by dimensions, but not its interlaced inflate.
    if (header[24] > 8 || header[26] !== 0 || header[27] !== 0 || header[28] !== 0)
      fail("INVALID_MEDIA", "The screenshot must be a non-interlaced PNG with at most 8 bits per channel.");
  } else if (extension === "webm") {
    if (header.length < 12 || header.readUInt32BE(0) !== 0x1a45dfa3)
      fail("INVALID_MEDIA", "The recording is not a WebM file.");
    // Inspect only the bounded EBML header, not encoded frame data. Incomplete
    // media tails from interrupted recording remain useful and are preserved.
    const vint = (offset) => {
      const first = header[offset];
      if (!first) fail("INVALID_MEDIA", "The WebM header is invalid.");
      let length = 1;
      while (length <= 8 && !(first & (0x80 >> (length - 1)))) length++;
      if (length > 8 || offset + length > header.length) fail("INVALID_MEDIA", "The WebM header is invalid.");
      let value = first & ((0x80 >> (length - 1)) - 1);
      for (let index = 1; index < length; index++) value = value * 256 + header[offset + index];
      if (!Number.isSafeInteger(value)) fail("INVALID_MEDIA", "The WebM header is too large.");
      return { value, end: offset + length };
    };
    const root = vint(4),
      end = root.end + root.value;
    if (end > header.length) fail("INVALID_MEDIA", "The WebM header exceeds its supported size.");
    let found = false;
    for (let offset = root.end; offset < end;) {
      const first = header[offset];
      let idLength = 1;
      while (idLength <= 4 && !(first & (0x80 >> (idLength - 1)))) idLength++;
      if (idLength > 4 || offset + idLength > end) fail("INVALID_MEDIA", "The WebM header is invalid.");
      const id = header.subarray(offset, offset + idLength).toString("hex");
      const item = vint(offset + idLength);
      if (item.end + item.value > end) fail("INVALID_MEDIA", "The WebM header is invalid.");
      if (id === "4282") found = header.toString("ascii", item.end, item.end + item.value) === "webm";
      offset = item.end + item.value;
    }
    if (!found) fail("INVALID_MEDIA", "The recording has no WebM document type.");
  } else {
    if (header.length < 16 || header.toString("ascii", 4, 8) !== "ftyp")
      fail("INVALID_MEDIA", "The recording is not an MP4 file.");
    const size = header.readUInt32BE(0);
    if (size < 16 || size > header.length || size % 4 !== 0) fail("INVALID_MEDIA", "The MP4 header is invalid.");
    const brands = [header.toString("ascii", 8, 12)];
    for (let offset = 16; offset < size; offset += 4) brands.push(header.toString("ascii", offset, offset + 4));
    if (!brands.some((brand) => /^(?:isom|iso[2-9]|mp4[12]|avc1|av01|dash|M4V |MSNV|cmf[cs])$/.test(brand)))
      fail("INVALID_MEDIA", "Unsupported MP4 file type.");
  }
}
export function validatePng(bytes, metadata) {
  if (bytes.length > MAX_PREVIEW_SCREENSHOT_BYTES) fail("TOO_LARGE", "The PNG screenshot exceeds 8 MiB.");
  validateHeader("screenshot", "png", bytes.subarray(0, MAX_HEADER_BYTES), bytes.length, metadata);
  let palette = false,
    data = false,
    ended = false,
    count = 0;
  for (let offset = 8; offset < bytes.length;) {
    if (++count > 4096 || offset + 12 > bytes.length)
      fail("INVALID_MEDIA", "The PNG chunks are incomplete or too numerous.");
    const size = bytes.readUInt32BE(offset),
      type = bytes.toString("ascii", offset + 4, offset + 8),
      end = offset + size + 12;
    if (end > bytes.length || (type === "IHDR" && offset !== 8))
      fail("INVALID_MEDIA", "The PNG chunk layout is invalid.");
    if (type === "PLTE") {
      if (palette || data || size > 768 || size % 3 !== 0) fail("INVALID_MEDIA", "The PNG palette is invalid.");
      palette = true;
    }
    if (type === "tRNS" && size > 256) fail("INVALID_MEDIA", "The PNG transparency palette is too large.");
    if (type === "IDAT") data = true;
    if (type === "IEND") {
      if (!data || size !== 0 || end !== bytes.length) fail("INVALID_MEDIA", "The PNG ending is invalid.");
      ended = true;
    }
    offset = end;
  }
  if (!ended) fail("INVALID_MEDIA", "The PNG screenshot has no complete ending.");
  try {
    PNG.sync.read(bytes, { checkCRC: true });
  } catch {
    fail("INVALID_MEDIA", "The PNG screenshot is incomplete or corrupt.");
  }
}
/** Snapshot plain JSON without invoking getters/toJSON or accepting lossy values. */
export function metadataSnapshot(value) {
  let nodes = 0,
    textSize = 0;
  const active = new Set();
  const visit = (item, depth) => {
    if (++nodes > 100_000 || depth > 32) fail("INVALID_METADATA", "Capture metadata is too complex.");
    if (item === null || typeof item === "boolean") return;
    if (typeof item === "string") {
      textSize += Buffer.byteLength(item);
      if (textSize > MAX_PREVIEW_CAPTURE_METADATA_BYTES) fail("TOO_LARGE", "Capture metadata exceeds 2 MiB.");
      return;
    }
    if (typeof item === "number" && Number.isFinite(item)) return;
    if (
      !item ||
      typeof item !== "object" ||
      active.has(item) ||
      (!Array.isArray(item) && Object.getPrototypeOf(item) !== Object.prototype && Object.getPrototypeOf(item) !== null)
    )
      fail("INVALID_METADATA", "Capture metadata must contain plain JSON values.");
    active.add(item);
    const keys = Object.keys(item);
    if (
      Object.getOwnPropertySymbols(item).length ||
      Object.getOwnPropertyNames(item).length !== keys.length + (Array.isArray(item) ? 1 : 0) ||
      (Array.isArray(item) && (keys.length !== item.length || keys.some((key, index) => key !== String(index))))
    )
      fail("INVALID_METADATA", "Capture metadata must contain plain JSON values.");
    for (const key of keys) {
      const property = Object.getOwnPropertyDescriptor(item, key);
      if (!("value" in property)) fail("INVALID_METADATA", "Capture metadata cannot contain accessors.");
      textSize += Buffer.byteLength(key);
      if (textSize > MAX_PREVIEW_CAPTURE_METADATA_BYTES) fail("TOO_LARGE", "Capture metadata exceeds 2 MiB.");
      visit(property.value, depth + 1);
    }
    active.delete(item);
  };
  if (!value || typeof value !== "object" || Array.isArray(value))
    fail("INVALID_METADATA", "Capture metadata must be a JSON object.");
  visit(value, 0);
  const text = JSON.stringify(value);
  if (Buffer.byteLength(text) > MAX_PREVIEW_CAPTURE_METADATA_BYTES)
    fail("TOO_LARGE", "Capture metadata exceeds 2 MiB.");
  return JSON.parse(text);
}
