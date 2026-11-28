// A sprite drawn (sprite_preview, sprite_contact_sheet): a frame composed from its tiles, scaled, and a sheet of its
// frames with each one's label.
import {
  integer,
  asNumber,
  SPRITE_TILE_WIDTH,
  SPRITE_TILE_HEIGHT,
  asArray,
  asObject,
  CHROMA_RED,
  CHROMA_GREEN,
  CHROMA_BLUE,
  spriteError,
  SOURCE_PREVIEW_LABEL,
  loadSprite,
  PREVIEW_FRAME_SIDE,
  SHEET_FRAME_SIDE,
  MAX_PREVIEW_FRAMES,
} from "./sprites.js";
import { PNG } from "pngjs";
import path from "node:path";
import { resolveProjectPath, projectRelativePath, resourceSlug } from "../project/project-files.js";
import { mkdir, open, readFile } from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import { requirePalette, paletteProject, validColors, chromaticDisplayColor } from "./palettes.js";
function compositeFrame(source, metadata, frame) {
  const width = integer(asNumber(metadata.canvasWidth, 16), "sprite canvasWidth", 1, 256);
  const height = integer(asNumber(metadata.canvasHeight, 16), "sprite canvasHeight", 1, 256);
  // Native 8x16 metasprites use a centered X origin and positive Y points up
  // from the bottom tile row. Canvases narrower than 16 keep their X origin.
  const originX = width < 16 ? 0 : width / 2 - SPRITE_TILE_WIDTH;
  const originY = height - SPRITE_TILE_HEIGHT;
  const image = new PNG({ width, height, colorType: 6 });
  for (const tileEntry of asArray(frame.tiles, "frame tiles")) {
    const tile = asObject(tileEntry, "tile");
    for (let y = 0; y < SPRITE_TILE_HEIGHT; y += 1) {
      for (let x = 0; x < SPRITE_TILE_WIDTH; x += 1) {
        const sourceX = asNumber(tile.sliceX) + (tile.flipX === true ? SPRITE_TILE_WIDTH - x - 1 : x);
        const sourceY = asNumber(tile.sliceY) + (tile.flipY === true ? SPRITE_TILE_HEIGHT - y - 1 : y);
        const destinationX = originX + asNumber(tile.x) + x;
        const destinationY = originY - asNumber(tile.y) + y;
        if (
          sourceX < 0 ||
          sourceY < 0 ||
          sourceX >= source.width ||
          sourceY >= source.height ||
          destinationX < 0 ||
          destinationY < 0 ||
          destinationX >= width ||
          destinationY >= height
        ) {
          continue;
        }
        const readIndex = (source.width * sourceY + sourceX) * 4;
        const red = source.data[readIndex] ?? 0;
        const green = source.data[readIndex + 1] ?? 0;
        const blue = source.data[readIndex + 2] ?? 0;
        const alpha = source.data[readIndex + 3] ?? 0;
        if (alpha === 0 || (red === CHROMA_RED && green === CHROMA_GREEN && blue === CHROMA_BLUE)) continue;
        const writeIndex = (width * destinationY + destinationX) * 4;
        image.data[writeIndex] = red;
        image.data[writeIndex + 1] = green;
        image.data[writeIndex + 2] = blue;
        image.data[writeIndex + 3] = alpha;
      }
    }
  }
  return image;
}
export function scaledImage(source, scale) {
  if (scale === 1) return source;
  const image = new PNG({ width: source.width * scale, height: source.height * scale, colorType: 6 });
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const from = (source.width * Math.floor(y / scale) + Math.floor(x / scale)) * 4;
      const to = (image.width * y + x) * 4;
      source.data.copy(image.data, to, from, from + 4);
    }
  }
  return image;
}
async function writePreview(root, relativeOutput, image) {
  if (!relativeOutput || path.extname(relativeOutput).toLowerCase() !== ".png") {
    spriteError("INVALID_INPUT", "Sprite previews require a project-local .png outputPath.");
  }
  const output = await resolveProjectPath(root, relativeOutput);
  await mkdir(path.dirname(output), { recursive: true });
  await resolveProjectPath(root, path.dirname(output), { mustExist: true });
  const bytes = PNG.sync.write(image);
  const handle = await open(output, "wx", 0o600).catch((error) => {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      spriteError(
        "SPRITE_PREVIEW_OUTPUT_EXISTS",
        "The sprite preview output already exists and was preserved. Choose a new project-local .png outputPath.",
      );
    }
    throw error;
  });
  try {
    await handle.writeFile(bytes);
    await handle.sync();
  } finally {
    await handle.close();
  }
  return {
    outputPath: projectRelativePath(root, output),
    width: image.width,
    height: image.height,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    provenance: "authored-source-composite",
    emulatorFrame: false,
    label: SOURCE_PREVIEW_LABEL,
  };
}
function selectedFrame(metadata, stateIndex, animationIndex, frameIndex) {
  const state = asObject(asArray(metadata.states, "states")[stateIndex], `state ${stateIndex}`);
  const animation = asObject(
    asArray(state.animations, `state ${stateIndex} animations`)[animationIndex],
    `animation ${animationIndex}`,
  );
  return asObject(asArray(animation.frames, `animation ${animationIndex} frames`)[frameIndex], `frame ${frameIndex}`);
}
function enlargedScale(metadata, side) {
  const largest = Math.max(asNumber(metadata.canvasWidth, 16), asNumber(metadata.canvasHeight, 16));
  return Math.min(8, Math.max(1, Math.floor(side / largest)));
}
async function spriteDisplay(projectRoot, input, access) {
  let shades;
  if (input.paletteId !== undefined) {
    const palette = requirePalette(await paletteProject(projectRoot, access), input.paletteId, access);
    const colors = validColors(palette.colors);
    if (colors === undefined)
      spriteError("INVALID_PALETTE_COLORS", `Palette ${input.paletteId} does not hold four RGB colors.`);
    shades = new Map([
      ["e0f8cf", colors[0]],
      ["86c06c", colors[1]],
      ["071821", colors[3]],
    ]);
  }
  const corrected = input.colorCorrection === "chromatic";
  return {
    paint(image) {
      if (shades === undefined && !corrected) return image;
      for (let offset = 0; offset < image.data.length; offset += 4) {
        if (image.data[offset + 3] === 0) continue;
        let rgb = [image.data[offset], image.data[offset + 1], image.data[offset + 2]];
        const mapped = shades?.get(rgb.map((channel) => channel.toString(16).padStart(2, "0")).join(""));
        if (mapped !== undefined) rgb = [0, 2, 4].map((at) => Number.parseInt(mapped.slice(at, at + 2), 16));
        if (corrected) rgb = chromaticDisplayColor(...rgb);
        image.data.set(rgb, offset);
      }
      return image;
    },
    details: {
      ...(input.paletteId === undefined ? {} : { paletteId: input.paletteId }),
      colorCorrection: corrected ? "chromatic" : "none",
    },
  };
}
export async function previewSprite(projectRoot, input, access) {
  const loaded = await loadSprite(projectRoot, input, access);
  const stateIndex = integer(input.stateIndex ?? 0, "stateIndex", 0, 31);
  const animationIndex = integer(input.animationIndex ?? 0, "animationIndex", 0, 7);
  const frameIndex = integer(input.frameIndex ?? 0, "frameIndex", 0, 31);
  const scale = integer(input.scale ?? enlargedScale(loaded.metadata, PREVIEW_FRAME_SIDE), "scale", 1, 8);
  const display = await spriteDisplay(loaded.projectRoot, input, access);
  const frame = selectedFrame(loaded.metadata, stateIndex, animationIndex, frameIndex);
  const source = PNG.sync.read(
    await readFile(await resolveProjectPath(loaded.projectRoot, loaded.assetPath, { mustExist: true })),
    {
      checkCRC: true,
    },
  );
  const outputPath =
    input.outputPath ??
    `artifacts/sprite-previews/${resourceSlug(String(loaded.metadata.name), "sprite")}-s${stateIndex}-a${animationIndex}-f${frameIndex}-x${scale}-${randomUUID()}.png`;
  return {
    id: String(loaded.metadata.id),
    scale,
    ...display.details,
    ...(await writePreview(
      loaded.projectRoot,
      outputPath,
      scaledImage(display.paint(compositeFrame(source, loaded.metadata, frame)), scale),
    )),
  };
}
const FONT = {
  A: ["010", "101", "111", "101", "101"],
  C: ["111", "100", "100", "100", "111"],
  E: ["111", "100", "110", "100", "111"],
  F: ["111", "100", "110", "100", "100"],
  I: ["111", "010", "010", "010", "111"],
  M: ["101", "111", "111", "101", "101"],
  N: ["101", "111", "111", "111", "101"],
  O: ["111", "101", "101", "101", "111"],
  P: ["110", "101", "110", "100", "100"],
  R: ["110", "101", "110", "101", "101"],
  S: ["111", "100", "111", "001", "111"],
  T: ["111", "010", "010", "010", "010"],
  U: ["101", "101", "101", "101", "111"],
  V: ["101", "101", "101", "101", "010"],
  W: ["101", "101", "111", "111", "101"],
  0: ["111", "101", "101", "101", "111"],
  1: ["010", "110", "010", "010", "111"],
  2: ["111", "001", "111", "100", "111"],
  3: ["111", "001", "111", "001", "111"],
  4: ["101", "101", "111", "001", "001"],
  5: ["111", "100", "111", "001", "111"],
  6: ["111", "100", "111", "101", "111"],
  7: ["111", "001", "001", "001", "001"],
  8: ["111", "101", "111", "101", "111"],
  9: ["111", "101", "111", "001", "111"],
};
function fill(image, red, green, blue) {
  for (let offset = 0; offset < image.data.length; offset += 4) {
    image.data[offset] = red;
    image.data[offset + 1] = green;
    image.data[offset + 2] = blue;
    image.data[offset + 3] = 255;
  }
}
function drawText(image, text, originX, originY) {
  let cursor = originX;
  for (const character of text.toUpperCase()) {
    const glyph = FONT[character];
    if (glyph) {
      for (let row = 0; row < glyph.length; row += 1) {
        for (let column = 0; column < 3; column += 1) {
          if (glyph[row]?.[column] !== "1") continue;
          const x = cursor + column;
          const y = originY + row;
          if (x < 0 || y < 0 || x >= image.width || y >= image.height) continue;
          const offset = (image.width * y + x) * 4;
          image.data[offset] = 0xe0;
          image.data[offset + 1] = 0xf8;
          image.data[offset + 2] = 0xcf;
          image.data[offset + 3] = 255;
        }
      }
    }
    cursor += 4;
  }
}
function blit(source, target, originX, originY) {
  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const from = (source.width * y + x) * 4;
      if ((source.data[from + 3] ?? 0) === 0) continue;
      const to = (target.width * (originY + y) + originX + x) * 4;
      source.data.copy(target.data, to, from, from + 4);
    }
  }
}
export async function spriteContactSheet(projectRoot, input, access) {
  const loaded = await loadSprite(projectRoot, input, access);
  const stateIndex = integer(input.stateIndex ?? 0, "stateIndex", 0, 31);
  const columns = integer(input.columns ?? 4, "columns", 1, 8);
  const scale = integer(input.scale ?? enlargedScale(loaded.metadata, SHEET_FRAME_SIDE), "scale", 1, 8);
  const display = await spriteDisplay(loaded.projectRoot, input, access);
  const state = asObject(asArray(loaded.metadata.states, "states")[stateIndex], `state ${stateIndex}`);
  const frames = [];
  for (const [animationIndex, animationEntry] of asArray(state.animations, "animations").entries()) {
    const animation = asObject(animationEntry, `animation ${animationIndex}`);
    const animationFrames = asArray(animation.frames, `animation ${animationIndex} frames`).map(
      (frameEntry, frameIndex) => asObject(frameEntry, `frame ${frameIndex}`),
    );
    if (animationFrames.every((frame, frameIndex) => asArray(frame.tiles, `frame ${frameIndex} tiles`).length === 0))
      continue;
    for (const [frameIndex, frame] of animationFrames.entries()) {
      if (frames.length >= MAX_PREVIEW_FRAMES) {
        spriteError(
          "SPRITE_PREVIEW_LIMIT",
          `Sprite contact sheets are limited to ${MAX_PREVIEW_FRAMES} authored frames.`,
        );
      }
      frames.push({ animationIndex, frameIndex, frame });
    }
  }
  if (frames.length === 0)
    spriteError("SPRITE_PREVIEW_EMPTY", "The selected sprite state contains no visible authored frames.");
  const source = PNG.sync.read(
    await readFile(await resolveProjectPath(loaded.projectRoot, loaded.assetPath, { mustExist: true })),
    {
      checkCRC: true,
    },
  );
  const frameWidth = integer(asNumber(loaded.metadata.canvasWidth, 16), "sprite canvasWidth", 1, 256) * scale;
  const frameHeight = integer(asNumber(loaded.metadata.canvasHeight, 16), "sprite canvasHeight", 1, 256) * scale;
  const cellWidth = Math.max(frameWidth + 8, 52);
  const cellHeight = frameHeight + 15;
  const rows = Math.ceil(frames.length / columns);
  const image = new PNG({ width: Math.max(cellWidth * columns + 8, 92), height: rows * cellHeight + 20 });
  fill(image, 0x07, 0x18, 0x21);
  drawText(image, "SOURCE SPRITE PREVIEW", 4, 5);
  frames.forEach(({ animationIndex, frameIndex, frame }, index) => {
    const x = (index % columns) * cellWidth + 5;
    const y = Math.floor(index / columns) * cellHeight + 16;
    blit(scaledImage(display.paint(compositeFrame(source, loaded.metadata, frame)), scale), image, x, y);
    drawText(image, `A${animationIndex} F${frameIndex}`, x, y + frameHeight + 3);
  });
  return {
    id: String(loaded.metadata.id),
    scale,
    ...display.details,
    ...(await writePreview(loaded.projectRoot, input.outputPath, image)),
    frameCount: frames.length,
    frames: frames.map(({ animationIndex, frameIndex }) => ({ animationIndex, frameIndex })),
  };
}
