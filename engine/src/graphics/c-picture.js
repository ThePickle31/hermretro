import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { analyzeGraphicsImage, loadPng } from "./graphics.js";
import { MAX_PALETTES } from "./graphics-palette-packing.js";
import { C_ANALYSIS, C_TILE_LIMIT } from "./c-limits.js";
import { indexedForConverter } from "./c-picture-indexed.js";
import {
  EARLIER_KEPT,
  markOutput,
  outputFiles,
  posix,
  publishPair,
  refuseSharedName,
  replaceable,
} from "./c-picture-output.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { resolveProjectPath } from "../project/project-files.js";
import { runtimeExecutablePaths } from "../platform.js";
import { resolveToolchainRoot } from "../build/compiler-selection.js";
import { exists, resolveExistingWithinRoot, resolveOutputWithinRoot } from "../build/build-paths.js";
import { runBuildCommand } from "../build/build-command.js";
import { readCommandFailure } from "../build/build-diagnostics.js";
import { compilerEnvironment } from "../build/c-commands.js";

const TIMEOUT_MS = 60_000;
const MAP_SIDE = 32;
const SUBMAP_SIDE = 255;
const HARDWARE_OBJECTS = 40;
const ADVICE = {
  BACKGROUND_TILE_COLOR_LIMIT:
    "Redraw those tiles in at most four colours, or for a painting or photo make the picture with graphics_reduce and convert its output.",
  SPRITE_TILE_COLOR_LIMIT: "Redraw those tiles in at most three colours and transparency.",
  PALETTE_FAMILY_LIMIT:
    "Let tiles share colours so that eight palettes of four hold them all, or make the picture with graphics_reduce.",
  PARTIAL_TRANSPARENCY: "Make every pixel fully opaque or fully transparent.",
  BACKGROUND_TRANSPARENCY: "A background has no transparency: make every pixel opaque.",
  INVALID_TILE_DIMENSIONS: "Make the picture's width and height multiples of 8.",
  TILE_BUDGET_EXCEEDED: "Repeat more tiles, or make the picture with graphics_reduce and a lower maxTiles.",
};

function pictureError(code, message, resourcePath) {
  return new GameStudioProjectError(code, message, resourcePath);
}

async function findConverter(root, configuredRoot) {
  const toolchainRoot = await resolveToolchainRoot(root, configuredRoot);
  const converter = runtimeExecutablePaths(toolchainRoot).gbdkAssetConverter;
  if (!(await exists(converter))) {
    throw pictureError(
      "TOOLCHAIN_UNAVAILABLE",
      'GBDK-2020\'s png2asset is unavailable in the selected toolchain. Use toolchain_doctor with tasks:["cBuild"] to inspect setup.',
    );
  }
  return resolveExistingWithinRoot(toolchainRoot, converter);
}

function shapeArguments(input, image) {
  if (input.kind === "background") {
    if (input.frameWidth !== undefined || input.frameHeight !== undefined || input.spriteMode !== undefined) {
      throw pictureError("INVALID_INPUT", "frameWidth, frameHeight and spriteMode are for a sprite sheet.");
    }
    if (image.width > SUBMAP_SIDE * 8 || image.height > SUBMAP_SIDE * 8) {
      throw pictureError(
        "PICTURE_DOES_NOT_FIT",
        `A background is at most ${SUBMAP_SIDE} tiles (${SUBMAP_SIDE * 8} pixels) wide and tall, as far as set_bkg_submap reaches into a map; this one is ${image.width} × ${image.height} pixels. Split it into pictures of at most ${SUBMAP_SIDE * 8} pixels a side.`,
      );
    }
    return ["-map", "-use_map_attributes"];
  }
  const spriteMode = input.spriteMode ?? "8x8";
  const frameWidth = input.frameWidth ?? image.width;
  const frameHeight = input.frameHeight ?? image.height;
  const rows = spriteMode === "8x16" ? 16 : 8;
  if (frameWidth % 8 !== 0 || frameHeight % rows !== 0) {
    throw pictureError(
      "INVALID_INPUT",
      `A frame is a whole number of ${spriteMode} sprites: frameWidth a multiple of 8, frameHeight of ${rows}.`,
    );
  }
  if (image.width % frameWidth !== 0 || image.height % frameHeight !== 0) {
    throw pictureError(
      "INVALID_INPUT",
      `The sheet (${image.width} × ${image.height}) is not a whole number of ${frameWidth} × ${frameHeight} frames.`,
    );
  }
  return [`-spr${spriteMode}`, "-sw", String(frameWidth), "-sh", String(frameHeight)];
}

/** png2asset's arguments: the engine's alone, from the tool's validated input. */
export function converterArguments(name, input, image) {
  return [
    `${name}.png`,
    ...shapeArguments(input, image),
    "-keep_palette_order",
    ...(input.banked ? ["-b", "255"] : []),
    "-o",
    `${name}.c`,
  ];
}

function doesNotFit(sourcePath, analysis) {
  const errors = analysis.violations.filter((violation) => violation.severity === "error");
  const advice = [...new Set(errors.map((violation) => ADVICE[violation.code]).filter(Boolean))];
  const more = analysis.violationCount > 3 ? ` (${analysis.violationCount} problems in all)` : "";
  return pictureError(
    "PICTURE_DOES_NOT_FIT",
    `${sourcePath} cannot become C as it is: ${errors
      .slice(0, 3)
      .map((violation) => violation.message)
      .join(" ")}${more} ${advice.join(" ")}`,
    sourcePath,
  );
}

function converterFailed(sourcePath, error) {
  const { stdout, stderr } = readCommandFailure(error);
  const said = `${stdout}\n${stderr}`.trim().slice(0, 600);
  return pictureError(
    "CONVERTER_FAILED",
    `png2asset could not convert ${sourcePath}: ${error instanceof Error ? error.message : String(error)}${said ? ` ${said}` : ""} Nothing was written. graphics_analyze shows what in the picture the hardware cannot hold.`,
    sourcePath,
  );
}

function converterStopped(sourcePath, error) {
  return pictureError(
    error.buildCancelled ? "CONVERSION_CANCELLED" : "CONVERSION_TIMEOUT",
    `png2asset ${error.buildCancelled ? "was cancelled" : `ran past its ${TIMEOUT_MS / 1000} seconds`} converting ${sourcePath}. Nothing was written.`,
    sourcePath,
  );
}

/** The numbers png2asset's header gives, and from its source the most objects a frame takes. */
function convertedNumbers(header, source, name) {
  const define = (key) => Number(new RegExp(`^#define ${name}_${key} (\\d+)$`, "m").exec(header)?.[1]);
  const frames = source.matchAll(new RegExp(`${name}_metasprite\\d+\\[\\] = \\{([^}]*)\\}`, "g"));
  return {
    tiles: define("TILE_COUNT"),
    palettes: define("PALETTE_COUNT"),
    width: define("WIDTH"),
    height: define("HEIGHT"),
    frames: Number(new RegExp(`${name}_metasprites\\[(\\d+)\\]`).exec(header)?.[1]),
    objects: Math.max(0, ...[...frames].map(([, items]) => items.split("METASPR_ITEM").length - 1)),
  };
}

/** The calls that draw a background's map: all of it, or as much as the hardware's 32 by 32 map holds. */
function mapCalls(name, width, height) {
  if (width <= MAP_SIDE && height <= MAP_SIDE) {
    return `set_bkg_attributes(0, 0, ${width}, ${height}, ${name}_map_attributes); set_bkg_tiles(0, 0, ${width}, ${height}, ${name}_map);`;
  }
  const [shownWidth, shownHeight] = [Math.min(width, MAP_SIDE), Math.min(height, MAP_SIDE)];
  return `/* ${name} is ${width} by ${height} tiles and the hardware's map 32 by 32: this draws its first ${shownWidth} by ${shownHeight}, the first screen; draw the rest in strips with set_bkg_submap as the camera moves. */ set_bkg_submap_attributes(0, 0, ${shownWidth}, ${shownHeight}, ${name}_map_attributes, ${width}); set_bkg_submap(0, 0, ${shownWidth}, ${shownHeight}, ${name}_map, ${width});`;
}

/** A function making the calls; for a banked picture it sits in the fixed bank and switches to the picture's bank for
 * them and back to the caller's. */
function functionOf(name, input, signature, calls) {
  if (!input.banked) return `void ${signature} { ${calls} }`;
  return `void ${signature} NONBANKED { uint8_t saved = CURRENT_BANK; SWITCH_ROM(BANK(${name})); ${calls} SWITCH_ROM(saved); }`;
}

/** The calls as they are for a background in the fixed bank; for a banked one, its show function. */
function useOf(name, input, calls) {
  return input.banked ? functionOf(name, input, `show_${name}(void)`, calls) : calls;
}

/** The test that a sheet's tiles and palettes fit from the first tile and palette given; a single tile always does. */
function loadFits({ tiles, palettes }) {
  const tileFits = tiles > 1 ? [`first_tile <= ${C_TILE_LIMIT - tiles}`] : [];
  return [...tileFits, `first_palette <= ${MAX_PALETTES - palettes}`].join(" && ");
}

/** A sheet's load function, which puts its tiles and palettes at the first tile and palette the caller chooses and
 * does nothing when they would pass the hardware's 256 tiles or 8 palettes, and its show function, which draws a frame
 * from those and a first object slot and does nothing past the hardware's 40. */
function spriteUse(name, input, spriteMode, numbers) {
  const [tile, palette] = [`${name}_first_tile`, `${name}_first_palette`];
  const { objects } = numbers;
  return [
    `static uint8_t ${tile}, ${palette};`,
    functionOf(
      name,
      input,
      `load_${name}(uint8_t first_tile, uint8_t first_palette)`,
      `if (${loadFits(numbers)}) { ${tile} = first_tile; ${palette} = first_palette; set_sprite_palette(first_palette, ${name}_PALETTE_COUNT, ${name}_palettes); set_sprite_data(first_tile, ${name}_TILE_COUNT, ${name}_tiles); SPRITES_${spriteMode}; }`,
    ),
    functionOf(
      name,
      input,
      `show_${name}(uint16_t frame, uint8_t first, uint8_t x, uint8_t y)`,
      `if (first <= ${HARDWARE_OBJECTS - objects}) hide_sprites_range(first + move_metasprite_ex(${name}_metasprites[frame], ${tile}, ${palette}, first, x, y), first + ${objects});`,
    ),
  ].join("\n");
}

function described(name, input, numbers) {
  if (input.kind === "background") {
    const [width, height] = [numbers.width / 8, numbers.height / 8];
    return {
      mapWidth: width,
      mapHeight: height,
      symbols: {
        tiles: `${name}_tiles`,
        map: `${name}_map`,
        attributes: `${name}_map_attributes`,
        palettes: `${name}_palettes`,
      },
      use: useOf(
        name,
        input,
        `set_bkg_palette(0, ${name}_PALETTE_COUNT, ${name}_palettes); set_bkg_data(0, ${name}_TILE_COUNT, ${name}_tiles); ${mapCalls(name, width, height)}`,
      ),
    };
  }
  const spriteMode = input.spriteMode ?? "8x8";
  return {
    frames: numbers.frames,
    frameWidth: numbers.width,
    frameHeight: numbers.height,
    spriteMode,
    objects: numbers.objects,
    symbols: { tiles: `${name}_tiles`, metasprites: `${name}_metasprites`, palettes: `${name}_palettes` },
    use: spriteUse(name, input, spriteMode, numbers),
  };
}

async function stagingFolder(root) {
  const build = await resolveOutputWithinRoot(root, "build");
  await mkdir(build, { recursive: true });
  await resolveOutputWithinRoot(root, build);
  return mkdtemp(path.join(build, ".c-art-"));
}

/** Runs png2asset on the picture in the palettes the analysis packed, in the staging folder: the numbers it gives. */
async function convert(converter, staging, { name, image, kind, layout, sourcePath, args, signal }) {
  await writeFile(path.join(staging, `${name}.png`), indexedForConverter(image, kind, layout));
  try {
    await runBuildCommand(converter, args, {
      cwd: staging,
      timeoutMs: TIMEOUT_MS,
      signal,
      environment: compilerEnvironment(staging),
    });
  } catch (error) {
    throw error.buildCancelled || error.buildTimedOut
      ? converterStopped(sourcePath, error)
      : converterFailed(sourcePath, error);
  }
  const [header, source] = await Promise.all(
    [".h", ".c"].map((extension) => readFile(path.join(staging, `${name}${extension}`), "utf8").catch(() => undefined)),
  );
  if (header === undefined || source === undefined) {
    throw converterFailed(sourcePath, new Error("it wrote no .c and .h."));
  }
  return convertedNumbers(header, source, name);
}

/** A PNG in a game written in C made into C source under its src/ with GBDK's png2asset. */
export async function pictureToC(projectRoot, input, { toolchainRoot, signal } = {}) {
  const root = await realpath(projectRoot);
  const { name, files } = await outputFiles(root, input.outputPath);
  const { assetPath: sourcePath, image } = await loadPng(root, input.sourcePath);
  const args = converterArguments(name, input, image);
  const analysis = analyzeGraphicsImage(image, sourcePath, {
    ...C_ANALYSIS,
    kind: input.kind,
    spriteMode: input.spriteMode ?? "8x8",
    paletteLayout: true,
  });
  if (!analysis.valid) throw doesNotFit(sourcePath, analysis);
  const layout = analysis.paletteLayout;
  if (layout.families.length > MAX_PALETTES) {
    throw pictureError(
      "PICTURE_DOES_NOT_FIT",
      `${sourcePath}'s tiles could not be fitted into ${MAX_PALETTES} palettes of four in the time the search has. ${ADVICE.PALETTE_FAMILY_LIMIT}`,
      sourcePath,
    );
  }
  const replaced = [];
  for (const file of files) if (await replaceable(root, file, name)) replaced.push(posix(root, file));
  const converter = await findConverter(root, toolchainRoot);
  const staging = await stagingFolder(root);
  let numbers;
  let keep = false;
  try {
    await refuseSharedName(root, files[0], name);
    numbers = await convert(converter, staging, { name, image, kind: input.kind, layout, sourcePath, args, signal });
    if (numbers.tiles === 0) {
      throw pictureError(
        "PICTURE_EMPTY",
        `${sourcePath} has nothing drawn: every pixel is transparent, so png2asset made no tiles. Draw the sheet, then convert it.`,
        sourcePath,
      );
    }
    if (numbers.objects > HARDWARE_OBJECTS) {
      throw pictureError(
        "PICTURE_DOES_NOT_FIT",
        `${sourcePath}'s largest frame takes ${numbers.objects} objects, more than the ${HARDWARE_OBJECTS} the hardware has: each ${input.spriteMode ?? "8x8"} piece of a frame with anything drawn takes one. Draw smaller frames, or leave more of their pieces empty.`,
        sourcePath,
      );
    }
    if (numbers.tiles > C_TILE_LIMIT) {
      throw pictureError(
        "PICTURE_DOES_NOT_FIT",
        `${sourcePath} makes ${numbers.tiles} different tiles, more than the ${C_TILE_LIMIT} one tile map can name. ${ADVICE.TILE_BUDGET_EXCEEDED}`,
        sourcePath,
      );
    }
    await markOutput(staging, name);
    await mkdir(path.dirname(files[0]), { recursive: true });
    await resolveProjectPath(root, files[0], { allowRoot: false });
    if (signal?.aborted) throw converterStopped(sourcePath, { buildCancelled: true });
    await publishPair(root, staging, files);
  } catch (error) {
    keep = error.code === EARLIER_KEPT;
    throw error;
  } finally {
    if (!keep) await rm(staging, { recursive: true, force: true }).catch(() => {});
  }
  return {
    sourcePath,
    kind: input.kind,
    files: files.map((file) => posix(root, file)),
    replaced,
    include: `#include "${posix(path.join(root, "src"), files[1])}"`,
    tiles: numbers.tiles,
    palettes: numbers.palettes,
    banked: input.banked === true,
    ...described(name, input, numbers),
  };
}
