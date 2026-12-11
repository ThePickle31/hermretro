import { mkdir, realpath, rm } from "node:fs/promises";
import path from "node:path";
import { PNG } from "pngjs";
import { exclusiveWrite, importAnalysis } from "./asset-imports.js";
import { decodePng, loadPng } from "../graphics/graphics.js";
import { paletteProject } from "../graphics/palettes.js";
import { reducePicture } from "../graphics/reduce.js";
import { projectColorMode } from "../graphics/sprite-analysis.js";
import { C_ANALYSIS, C_TILE_LIMIT } from "../graphics/c-limits.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { resolveProjectPath } from "../project/project-files.js";
export const MAX_REDUCED_PIXELS = 512 * 256;
const TILE_LIMITS = { mixed: 192, color: 384 };
const C_TARGET = {
  name: "game written in C",
  tileLimit: C_TILE_LIMIT,
  palettes: 8,
  shown: false,
  keptFolders: ["src", "build"],
  keptAdvice: "write the picture under assets/ or art/ and make its C with graphics_to_c.",
  analysis: C_ANALYSIS,
};
function reduceError(code, message) {
  throw new GameStudioProjectError(code, message);
}
/** The picture to reduce: a PNG in the project, or one from outside it given as its bytes. */
async function loadSource(projectRoot, input) {
  if ((input.sourcePath === undefined) === (input.sourcePng === undefined)) {
    reduceError("INVALID_INPUT", "Give the picture as sourcePath or as sourcePng, one of them.");
  }
  if (input.sourcePath !== undefined) {
    return loadPng(projectRoot, input.sourcePath);
  }
  const content = Buffer.from(input.sourcePng, "base64");
  return { content, image: decodePng(content, "sourcePng") };
}
/** New files only, and all of them or none. */
async function writeNew(files) {
  const created = [];
  try {
    for (const [filename, content] of files) {
      await exclusiveWrite(filename, content, created);
    }
  } catch (error) {
    await Promise.allSettled(created.map((filename) => rm(filename, { force: true })));
    throw error;
  }
}
/** What a GB Studio project's settings make of a reduced picture: its tile budget, palettes and colour correction. */
async function studioTarget(projectRoot, access) {
  const settings = (await paletteProject(projectRoot, access)).settings;
  const colorMode = projectColorMode(settings);
  if (TILE_LIMITS[colorMode] === undefined) {
    reduceError(
      "REDUCE_NEEDS_COLOR",
      "A monochrome project has no automatic palettes: draw its art in the four shades.",
    );
  }
  return {
    name: `${colorMode} project`,
    tileLimit: TILE_LIMITS[colorMode],
    palettes: 7,
    shown: settings.colorCorrection !== "none",
    keptFolders: ["assets", "project", "build"],
    keptAdvice: "write the picture under art/ and bring it in with asset_import.",
    analysis: { colorMode },
  };
}
/**
 * A picture redrawn as a new PNG that imports as a background with automatic palettes. One given as its bytes is
 * kept beside it, as `<output>.source.png`.
 */
export async function reducePictureFile(projectRoot, input, access) {
  return reduceToFile(projectRoot, input, await studioTarget(projectRoot, access));
}
/** The same for a game written in C: raw 15-bit colours, eight palettes and the tiles one tile map can name. */
export function reduceCPictureFile(projectRoot, input) {
  return reduceToFile(projectRoot, input, C_TARGET);
}
async function reduceToFile(projectRoot, input, target) {
  const { tileLimit } = target;
  const width = input.width ?? 160;
  const height = input.height ?? 144;
  const palettes = input.palettes ?? target.palettes;
  const maxTiles = input.maxTiles ?? tileLimit;
  if (width % 8 !== 0 || height % 8 !== 0) {
    reduceError("INVALID_REDUCE_SIZE", "width and height must be multiples of 8.");
  }
  if (width * height > MAX_REDUCED_PIXELS) {
    reduceError("INVALID_REDUCE_SIZE", `width × height may be at most ${MAX_REDUCED_PIXELS} pixels.`);
  }
  if (maxTiles > tileLimit) {
    reduceError("INVALID_REDUCE_SIZE", `A ${target.name}'s background holds at most ${tileLimit} tiles.`);
  }
  if (path.extname(input.outputPath).toLowerCase() !== ".png") {
    reduceError("INVALID_REDUCE_PATH", "outputPath must use the .png extension.");
  }
  const source = await loadSource(projectRoot, input);
  const outputPath = await resolveProjectPath(projectRoot, input.outputPath, { allowRoot: false });
  const folder = path.relative(await realpath(projectRoot), outputPath).split(path.sep)[0];
  if (target.keptFolders.includes(folder.toLowerCase())) {
    reduceError("INVALID_REDUCE_PATH", `outputPath must be outside ${folder}/: ${target.keptAdvice}`);
  }
  const reduced = reducePicture(source.image, {
    width,
    height,
    palettes,
    maxTiles,
    shown: target.shown,
  });
  await mkdir(path.dirname(outputPath), { recursive: true });
  const confirmedOutput = await resolveProjectPath(projectRoot, outputPath, { allowRoot: false });
  const keptSource = confirmedOutput.replace(/\.png$/i, ".source.png");
  const png = new PNG({ width, height });
  png.data = reduced.image.data;
  await writeNew([
    ...(source.content === undefined ? [] : [[keptSource, source.content]]),
    [confirmedOutput, PNG.sync.write(png)],
  ]);
  return {
    outputPath: confirmedOutput,
    width,
    height,
    source: {
      path:
        source.assetPath ??
        path
          .relative(await realpath(projectRoot), keptSource)
          .split(path.sep)
          .join("/"),
      width: source.image.width,
      height: source.image.height,
      crop: reduced.crop,
    },
    palettes: reduced.palettes,
    mergedTiles: reduced.mergedTiles,
    analysis: importAnalysis(reduced.image, input.outputPath, "background", target.analysis),
  };
}
