import { pattern } from "./native-sprite-metadata.js";
import { nativeSpriteAnimationIndices } from "./sprite-analysis.js";
import { resourceSlug, stableResourceId, writeProjectJsonAtomic } from "../project/project-files.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { findAssetMetadata } from "../assets/asset-common.js";
export const SOURCE_PREVIEW_LABEL =
  "Authored sprite source composite; not an emulator framebuffer or gameplay capture.";
export const MAX_PREVIEW_FRAMES = 32;
export const SPRITE_TILE_WIDTH = 8;
export const SPRITE_TILE_HEIGHT = 16;
export const CHROMA_RED = 0x65;
export const CHROMA_GREEN = 0xff;
export const CHROMA_BLUE = 0x00;
const MAX_METASPRITE_FRAME_SIZE = 128;
const MAX_METASPRITE_FRAMES = 32;
const MAX_FRAME_OBJECTS = 40;
const MAX_SCANLINE_SPRITE_OBJECTS = 10;
const MAX_SPRITE_OBJECTS = 96;
const MAX_COLOR_SPRITE_OBJECTS = 192;
export const PREVIEW_FRAME_SIDE = 128;
export const SHEET_FRAME_SIDE = 64;
export function spriteError(code, message) {
  throw new GameStudioProjectError(code, message);
}
export function asObject(value, label) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    spriteError("INVALID_SPRITE_RESOURCE", `Sprite ${label} must be a JSON object.`);
  }
  return value;
}
export function asArray(value, label) {
  if (!Array.isArray(value)) spriteError("INVALID_SPRITE_RESOURCE", `Sprite ${label} must be an array.`);
  return value;
}
export function asNumber(value, fallback = 0) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
export function integer(value, name, minimum, maximum) {
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
    spriteError("INVALID_INPUT", `${name} must be an integer between ${minimum} and ${maximum}.`);
  }
  return value;
}
function nestedId(rootId, ...parts) {
  return stableResourceId("sprite", rootId, ...parts.map(String));
}
function objectTile(rootId, animationIndex, frameIndex, tileIndex, placement, paletteIndex) {
  return {
    id: nestedId(rootId, "tile", animationIndex, frameIndex, tileIndex),
    x: placement.x,
    y: placement.y,
    sliceX: placement.sliceX,
    sliceY: placement.sliceY,
    flipX: false,
    flipY: false,
    palette: 0,
    paletteIndex,
    objPalette: "OBP0",
    priority: false,
  };
}
function simpleFrame(sliceX) {
  return sliceX === undefined
    ? []
    : [0, 1].map((tileIndex) => ({
        x: tileIndex * SPRITE_TILE_WIDTH,
        y: 0,
        sliceX: sliceX + tileIndex * SPRITE_TILE_WIDTH,
        sliceY: 0,
      }));
}
function simpleProfile(profile) {
  if (profile === "static" || profile === "static16x16") {
    return {
      width: 16,
      animationType: "fixed",
      flipLeft: false,
      boundsY: -8,
      boundsHeight: 16,
      slices: [[0], [undefined], [undefined], [undefined], [undefined], [undefined], [undefined], [undefined]],
    };
  }
  if (profile === "directional" || profile === "directional48x16") {
    return {
      width: 48,
      animationType: "multi",
      flipLeft: true,
      boundsY: -8,
      boundsHeight: 16,
      slices: [[32], [undefined], [16], [0], [undefined], [undefined], [undefined], [undefined]],
    };
  }
  if (profile === "directional_animated" || profile === "directional_animated96x16") {
    return {
      width: 96,
      animationType: "multi_movement",
      flipLeft: true,
      boundsY: 0,
      boundsHeight: 8,
      slices: [[64], [undefined], [32], [0], [80, 64], [undefined], [48, 32], [16, 0]],
    };
  }
  return spriteError("UNSUPPORTED_SPRITE_PROFILE", `Unsupported or unproven sprite profile ${String(profile)}.`);
}
function simpleLayout(input) {
  const profile = simpleProfile(input.profile);
  if (input.width !== profile.width || input.height !== 16) {
    spriteError(
      "INVALID_SPRITE_DIMENSIONS",
      `Sprite profile ${input.profile} requires exactly ${profile.width} × 16 source pixels.`,
    );
  }
  const cellBounds = input.gridSize === 16 && input.sceneType === "TOPDOWN";
  return {
    animationType: profile.animationType,
    flipLeft: profile.flipLeft,
    canvasWidth: 16,
    canvasHeight: 16,
    bounds: { x: 0, y: cellBounds ? -8 : profile.boundsY, width: 16, height: cellBounds ? 16 : profile.boundsHeight },
    animations: profile.slices.map((frames) => frames.map(simpleFrame)),
    diagnostics: [],
  };
}
function metaspriteLayout(input) {
  const { frameWidth, frameHeight, image } = input;
  if (frameWidth === undefined || frameHeight === undefined) {
    spriteError("INVALID_INPUT", "The metasprite profile requires sprite.frameWidth and sprite.frameHeight.");
  }
  integer(frameWidth, "frameWidth", SPRITE_TILE_WIDTH, MAX_METASPRITE_FRAME_SIZE);
  integer(frameHeight, "frameHeight", SPRITE_TILE_HEIGHT, MAX_METASPRITE_FRAME_SIZE);
  if (frameWidth % SPRITE_TILE_WIDTH !== 0 || frameHeight % SPRITE_TILE_HEIGHT !== 0) {
    spriteError(
      "INVALID_SPRITE_DIMENSIONS",
      "Metasprite frames are built from 8 × 16 tiles: frameWidth must be a multiple of 8 and frameHeight a multiple of 16.",
    );
  }
  if (
    input.height !== frameHeight ||
    input.width % frameWidth !== 0 ||
    input.width / frameWidth > MAX_METASPRITE_FRAMES
  ) {
    spriteError(
      "INVALID_SPRITE_DIMENSIONS",
      `A metasprite sheet is one row of 1–${MAX_METASPRITE_FRAMES} frames of ${frameWidth} × ${frameHeight}: its height must be ${frameHeight} and its width a multiple of ${frameWidth}.`,
    );
  }
  const originX = Math.max(0, frameWidth / 2 - SPRITE_TILE_WIDTH);
  const frames = [];
  let widestRow = 0;
  for (let frameIndex = 0; frameIndex < input.width / frameWidth; frameIndex += 1) {
    const tiles = [];
    for (let row = 0; row < frameHeight / SPRITE_TILE_HEIGHT; row += 1) {
      let rowObjects = 0;
      for (let column = 0; column < frameWidth / SPRITE_TILE_WIDTH; column += 1) {
        const sliceX = frameIndex * frameWidth + column * SPRITE_TILE_WIDTH;
        const sliceY = row * SPRITE_TILE_HEIGHT;
        if (!/[^0]/.test(pattern(image, sliceX, sliceY))) continue;
        rowObjects += 1;
        tiles.push({
          x: column * SPRITE_TILE_WIDTH - originX,
          y: frameHeight - SPRITE_TILE_HEIGHT - sliceY,
          sliceX,
          sliceY,
        });
      }
      widestRow = Math.max(widestRow, rowObjects);
    }
    if (tiles.length > MAX_FRAME_OBJECTS) {
      spriteError(
        "METASPRITE_OBJECT_LIMIT",
        `Frame ${frameIndex} needs ${tiles.length} hardware objects; one frame can use at most ${MAX_FRAME_OBJECTS}.`,
      );
    }
    frames.push(tiles);
  }
  return {
    animationType: "fixed",
    flipLeft: false,
    canvasWidth: frameWidth,
    canvasHeight: frameHeight,
    bounds: { x: -originX, y: SPRITE_TILE_WIDTH - frameHeight, width: frameWidth, height: frameHeight },
    animations: [frames, ...Array.from({ length: 7 }, () => [[]])],
    diagnostics:
      widestRow > MAX_SCANLINE_SPRITE_OBJECTS
        ? [
            {
              code: "METASPRITE_SCANLINE_WIDTH",
              severity: "warning",
              message: `A frame puts ${widestRow} objects side by side in one row; the hardware draws at most ${MAX_SCANLINE_SPRITE_OBJECTS} per scanline, so parts of it will disappear.`,
            },
          ]
        : [],
  };
}
function spriteObjectCount(image, animations) {
  const objects = new Set();
  for (const frames of animations) {
    for (const tiles of frames) {
      for (const { sliceX, sliceY } of tiles) {
        const rows = pattern(image, sliceX, sliceY).match(/.{8}/g);
        if (!rows.some((row) => /[^0]/.test(row))) continue;
        const mirrored = rows.map((row) => [...row].reverse().join(""));
        objects.add(
          [rows, mirrored, [...rows].reverse(), [...mirrored].reverse()]
            .map((orientation) => orientation.join(""))
            .sort()[0],
        );
      }
    }
  }
  return objects.size;
}
// Animations as their frames' tile placements.
function tilePlacements(animations) {
  return animations.map((animation) =>
    asArray(asObject(animation, "animation").frames, "frames").map((frame) =>
      asArray(asObject(frame, "frame").tiles, "tiles"),
    ),
  );
}
// The animations of a sprite's record that GB Studio compiles: a state's type picks its slots, and the rest are kept
// in the record without ever showing.
function compiledAnimations(metadata) {
  return asArray(metadata.states, "states").flatMap((state) => {
    const animations = asArray(asObject(state, "state").animations, "animations");
    const mapped = nativeSpriteAnimationIndices(state.animationType, Boolean(state.flipLeft));
    return mapped.known ? mapped.indices.flatMap((index) => animations[index] ?? []) : animations;
  });
}
/** The distinct tiles every frame in a sprite's record takes from an image, counted as an import counts them. */
export function spriteTileCount(image, metadata) {
  const animations = asArray(metadata.states, "states").flatMap((state) =>
    asArray(asObject(state, "state").animations, "animations"),
  );
  return spriteObjectCount(image, tilePlacements(animations));
}
/** The distinct tiles the sprite's compiled frames take from an image: what a scene has to hold. */
export function compiledTileCount(image, metadata) {
  return spriteObjectCount(image, tilePlacements(compiledAnimations(metadata)));
}
// A sprite PNG's pixel is ink unless it is clear or the transparent green.
function isInk(image, x, y) {
  const at = (y * image.width + x) * 4;
  const [r, g, b, a] = image.data.subarray(at, at + 4);
  return a !== 0 && !(r === 0x65 && g === 0xff && b === 0);
}
/** Whether a redraw adds ink where none of the sprite's compiled frames takes a tile, so it would not show. */
export function addsInkOutsideFrames(image, previous, metadata, tileHeight) {
  const taken = new Uint8Array(image.width * image.height);
  for (const { sliceX, sliceY } of tilePlacements(compiledAnimations(metadata)).flat(2)) {
    for (let y = sliceY; y < Math.min(sliceY + tileHeight, image.height); y += 1) {
      taken.fill(1, y * image.width + sliceX, y * image.width + Math.min(sliceX + 8, image.width));
    }
  }
  const changed = (at) => !image.data.subarray(at * 4, at * 4 + 4).equals(previous.data.subarray(at * 4, at * 4 + 4));
  return taken.some(
    (covered, at) => !covered && changed(at) && isInk(image, at % image.width, Math.floor(at / image.width)),
  );
}
/** Refuse a sprite with more distinct tiles than a scene of the project's colour mode can hold. */
export function assertSpriteTileLimit(numTiles, colorMode) {
  const maxObjects = colorMode === "color" ? MAX_COLOR_SPRITE_OBJECTS : MAX_SPRITE_OBJECTS;
  if (numTiles > maxObjects) {
    spriteError(
      "SPRITE_TILE_LIMIT",
      `The sprite needs ${numTiles} distinct 8 × 16 tiles after GB Studio's flip deduplication; a ${colorMode === "color" ? "Color Only" : "Color + Monochrome or Monochrome"} scene holds at most ${maxObjects}, fewer beside a large background.`,
    );
  }
}
function replaceNestedIds(value, assetId, trail = "root") {
  if (Array.isArray(value)) return value.map((entry, index) => replaceNestedIds(entry, assetId, `${trail}.${index}`));
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [
      key,
      key === "id" && trail !== "root" ? nestedId(assetId, trail) : replaceNestedIds(child, assetId, `${trail}.${key}`),
    ]),
  );
}
function withPaletteIndex(metadata, paletteIndex) {
  for (const state of asArray(metadata.states, "states")) {
    for (const animation of asArray(asObject(state, "state").animations, "animations")) {
      for (const frame of asArray(asObject(animation, "animation").frames, "frames")) {
        for (const tile of asArray(asObject(frame, "frame").tiles, "tiles"))
          asObject(tile, "tile").paletteIndex = paletteIndex;
      }
    }
  }
  return metadata;
}
export async function createSpriteResource(projectRoot, input, access) {
  const paletteIndex = input.paletteIndex === undefined ? undefined : integer(input.paletteIndex, "paletteIndex", 0, 7);
  if ((input.frameWidth !== undefined || input.frameHeight !== undefined) && input.profile !== "metasprite") {
    spriteError("INVALID_INPUT", "frameWidth and frameHeight apply to the metasprite profile only.");
  }
  if (input.profile === "template") {
    if (!input.templateAssetId) {
      spriteError("SPRITE_TEMPLATE_REQUIRED", "The template profile requires an existing templateAssetId.");
    }
    const template = await findAssetMetadata(projectRoot, { assetId: input.templateAssetId }, access);
    if (template.metadata._resourceType !== "sprite") {
      spriteError("INVALID_SPRITE_TEMPLATE", "A sprite template must refer to an existing sprite asset.");
    }
    if (template.metadata.width !== input.width || template.metadata.height !== input.height) {
      spriteError("SPRITE_TEMPLATE_DIMENSIONS", "Sprite source dimensions must match the selected native template.");
    }
    const metadata = {
      ...replaceNestedIds(template.metadata, input.id),
      id: input.id,
      name: input.name,
      symbol: `sprite_${resourceSlug(input.name, "sprite")}`,
      filename: input.filename,
      width: input.width,
      height: input.height,
      checksum: input.checksum,
    };
    return {
      metadata: paletteIndex === undefined ? metadata : withPaletteIndex(metadata, paletteIndex),
      diagnostics: [],
    };
  }
  if (input.spriteMode === "8x8") {
    spriteError(
      "SPRITE_MODE_UNSUPPORTED",
      "Generated sprite profiles build 8 × 16 objects, but this project's sprite mode is 8 × 8, where GB Studio would compile only the top half of each. Set the project's sprite mode to 8 × 16, or use the template profile with a sprite made for 8 × 8.",
    );
  }
  const layout = input.profile === "metasprite" ? metaspriteLayout(input) : simpleLayout(input);
  const numTiles = spriteObjectCount(input.image, layout.animations);
  assertSpriteTileLimit(numTiles, input.colorMode);
  const metadata = {
    _resourceType: "sprite",
    id: input.id,
    name: input.name,
    symbol: `sprite_${resourceSlug(input.name, "sprite")}`,
    states: [
      {
        id: nestedId(input.id, "state", 0),
        name: "",
        animationType: layout.animationType,
        flipLeft: layout.flipLeft,
        animations: layout.animations.map((frames, animationIndex) => ({
          id: nestedId(input.id, "animation", animationIndex),
          frames: frames.map((tiles, frameIndex) => ({
            id: nestedId(input.id, "frame", animationIndex, frameIndex),
            tiles: tiles.map((placement, tileIndex) =>
              objectTile(input.id, animationIndex, frameIndex, tileIndex, placement, paletteIndex ?? 0),
            ),
          })),
        })),
      },
    ],
    numTiles,
    canvasOriginX: 0,
    canvasOriginY: 0,
    canvasWidth: layout.canvasWidth,
    canvasHeight: layout.canvasHeight,
    boundsX: layout.bounds.x,
    boundsY: layout.bounds.y,
    boundsWidth: layout.bounds.width,
    boundsHeight: layout.bounds.height,
    animSpeed: 15,
    filename: input.filename,
    width: input.width,
    height: input.height,
    checksum: input.checksum,
  };
  return { metadata, diagnostics: layout.diagnostics };
}
export async function loadSprite(projectRoot, input, access) {
  const assetId = input.spriteId ?? input.assetId;
  if (input.spriteId && input.assetId && input.spriteId !== input.assetId) {
    spriteError("INVALID_INPUT", "spriteId and assetId must identify the same sprite.");
  }
  const loaded = await findAssetMetadata(projectRoot, { assetId, assetPath: input.assetPath }, access);
  if (loaded.metadata._resourceType !== "sprite") {
    spriteError("INVALID_SPRITE_RESOURCE", `Asset ${loaded.assetPath} is not a native game sprite.`);
  }
  return loaded;
}
function summarizeSprite(metadata, assetPath, includeFrames = false) {
  const states = asArray(metadata.states, "states").map((entry, stateIndex) => {
    const state = asObject(entry, `state ${stateIndex}`);
    return {
      id: String(state.id),
      name: String(state.name ?? ""),
      animationType: String(state.animationType),
      flipLeft: state.flipLeft === true,
      animations: asArray(state.animations, `state ${stateIndex} animations`).map((animationEntry, animationIndex) => {
        const animation = asObject(animationEntry, `animation ${animationIndex}`);
        const frames = asArray(animation.frames, `animation ${animationIndex} frames`);
        const result = {
          id: String(animation.id),
          index: animationIndex,
          frameCount: frames.length,
        };
        if (includeFrames) {
          result.frames = frames.map((frameEntry, frameIndex) => {
            const frame = asObject(frameEntry, `frame ${frameIndex}`);
            const tiles = asArray(frame.tiles, `frame ${frameIndex} tiles`);
            return {
              id: String(frame.id),
              tileCount: tiles.length,
              tiles: tiles.map((tileEntry, tileIndex) => {
                const tile = asObject(tileEntry, `tile ${tileIndex}`);
                return {
                  id: String(tile.id),
                  x: asNumber(tile.x),
                  y: asNumber(tile.y),
                  sliceX: asNumber(tile.sliceX),
                  sliceY: asNumber(tile.sliceY),
                  flipX: tile.flipX === true,
                  flipY: tile.flipY === true,
                  palette: asNumber(tile.palette),
                  paletteIndex: asNumber(tile.paletteIndex),
                  objPalette: String(tile.objPalette ?? "OBP0"),
                  priority: tile.priority === true,
                };
              }),
            };
          });
        }
        return result;
      }),
    };
  });
  return {
    id: String(metadata.id),
    kind: "sprite",
    name: String(metadata.name),
    assetPath,
    metadataPath: `${assetPath}.gbsres`,
    width: asNumber(metadata.width),
    height: asNumber(metadata.height),
    checksum: String(metadata.checksum),
    numTiles: asNumber(metadata.numTiles),
    canvas: {
      originX: asNumber(metadata.canvasOriginX),
      originY: asNumber(metadata.canvasOriginY),
      width: asNumber(metadata.canvasWidth, 16),
      height: asNumber(metadata.canvasHeight, 16),
    },
    bounds: {
      x: asNumber(metadata.boundsX),
      y: asNumber(metadata.boundsY),
      width: asNumber(metadata.boundsWidth),
      height: asNumber(metadata.boundsHeight),
    },
    animSpeed: asNumber(metadata.animSpeed),
    states,
  };
}
export async function inspectSprite(projectRoot, input, access) {
  const loaded = await loadSprite(projectRoot, input, access);
  return summarizeSprite(loaded.metadata, loaded.assetPath, input.includeFrames);
}
export async function updateSprite(projectRoot, input, access) {
  const loaded = await loadSprite(projectRoot, input, access);
  const updated = structuredClone(loaded.metadata);
  if (input.name !== undefined) {
    const name = input.name.trim();
    if (!name) spriteError("INVALID_INPUT", "Sprite names cannot be empty.");
    updated.name = name;
    updated.symbol = `sprite_${resourceSlug(name, "sprite")}`;
  }
  if (input.animSpeed !== undefined) updated.animSpeed = integer(input.animSpeed, "animSpeed", 0, 255);
  if (input.boundsX !== undefined) updated.boundsX = integer(input.boundsX, "boundsX", -128, 127);
  if (input.boundsY !== undefined) updated.boundsY = integer(input.boundsY, "boundsY", -128, 127);
  if (input.boundsWidth !== undefined) updated.boundsWidth = integer(input.boundsWidth, "boundsWidth", 1, 255);
  if (input.boundsHeight !== undefined) updated.boundsHeight = integer(input.boundsHeight, "boundsHeight", 1, 255);
  if (input.flipLeft !== undefined || input.animationType !== undefined) {
    const stateIndex = integer(input.stateIndex ?? 0, "stateIndex", 0, 31);
    const states = asArray(updated.states, "states");
    const state = asObject(states[stateIndex], `state ${stateIndex}`);
    if (input.flipLeft !== undefined) state.flipLeft = input.flipLeft;
    if (input.animationType !== undefined) {
      if (!["fixed", "multi", "multi_movement"].includes(input.animationType)) {
        spriteError("INVALID_INPUT", "animationType must be fixed, multi, or multi_movement.");
      }
      state.animationType = input.animationType;
    }
  }
  await writeProjectJsonAtomic(loaded.projectRoot, loaded.metadataPath, updated);
  return summarizeSprite(updated, loaded.assetPath, input.includeFrames);
}
