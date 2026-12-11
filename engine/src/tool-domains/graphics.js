import { z } from "zod";
import { analyzeGraphics } from "../graphics/graphics.js";
import { C_ANALYSIS } from "../graphics/c-limits.js";
import { pictureToC } from "../graphics/c-picture.js";
import { reduceCPictureFile, reducePictureFile } from "../assets/picture-reduce.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { graphicsSchemas } from "./graphics-schemas.js";
import { boundedPath, dimension } from "./schemas.js";
import { readOnly, updateExisting } from "./annotations.js";

function cGame(action) {
  return (project) => {
    if (project.format !== "c") {
      throw new GameStudioProjectError(
        "NOT_C_GAME",
        "The selected game is a GB Studio project, not one written in C: bring its pictures in with asset_import.",
        project.projectPath,
      );
    }
    return action(project);
  };
}

function analyzeCGraphics(projectRoot, assetPath, options) {
  if (options.colorMode !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C is always a colour game, so colorMode does not apply.",
    );
  }
  return analyzeGraphics(projectRoot, assetPath, { ...options, ...C_ANALYSIS });
}

export function registerGraphicsTools(server, context) {
  const { safely, configuredToolchain, selectedProject, runRead, runMutation, runProjectRead, runProjectMutation } =
    context;
  const isC = async () => (await selectedProject()).format === "c";
  server.registerTool(
    "graphics_analyze",
    {
      title: "Analyze Game Boy pixel art",
      description:
        "Inspect a real project PNG for dimensions, distinct/flipped tiles, 15-bit GBC colors, palette families, quantization, viewport usage, hardware budgets, and precise violations. In a game written in C the budget is the hardware's: 256 tiles, what one tile map names (sprites counted as 8 x 8 tiles), flips allowed, colours raw 15-bit, and colorMode does not apply.",
      inputSchema: z
        .object({
          assetPath: boundedPath,
          kind: z.enum(["background", "sprite", "tileset"]).optional(),
          colorMode: z.enum(["mono", "mixed", "color"]).optional(),
          allowFlipDeduplication: z.boolean().optional(),
          viewportWidth: dimension.optional(),
          viewportHeight: dimension.optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async ({ assetPath, ...options }) =>
      safely(async () =>
        (await isC())
          ? runProjectRead(cGame((project) => analyzeCGraphics(project.projectRoot, assetPath, options)))
          : runRead((project) => analyzeGraphics(project.projectRoot, assetPath, options)),
      ),
  );
  server.registerTool(
    "graphics_reduce",
    {
      title: "Fit a picture to the Game Boy Color",
      description:
        "Redraw a picture (a painting, a photo, a large drawing) as a new PNG that imports as a background with automatic palettes: cropped to the target's shape and scaled, every 8 x 8 tile in at most four colors, palettes as GB Studio groups them, and the tile budget met by redrawing the tiles cheapest to lose as their nearest neighbors. Nothing is written over. Returns the import's analysis of the result. The same picture always gives the same result. Not for sprites, and not for a monochrome project. In a game written in C: raw 15-bit colors (no color correction), 8 palettes by default, at most 256 tiles (what one tile map names), the output outside src/ and build/; make its C with graphics_to_c.",
      inputSchema: graphicsSchemas.graphicsReduce,
      annotations: updateExisting,
    },
    async (input) =>
      safely(async () =>
        (await isC())
          ? runProjectMutation(cGame((project) => reduceCPictureFile(project.projectRoot, input)))
          : runMutation((project, access) => reducePictureFile(project.projectRoot, input, access)),
      ),
  );
  server.registerTool(
    "graphics_to_c",
    {
      title: "Make a picture into C for a game written in C",
      description:
        "Convert a PNG in a game written in C into C source under its src/ with GBDK's png2asset: a background becomes tiles, a tile map, its CGB color attributes and palettes; a sprite sheet becomes tiles, metasprites (one a frame) and palettes. Writes <name>.c and <name>.h, whose symbols are named after the file; it replaces only its own earlier output of that name and refuses any other file. Every tile in at most four colors (a sprite's three and transparency), at most eight palettes and 256 tiles, a background at most 255 tiles a side, a sprite frame at most the hardware's 40 objects: a picture past them is refused with the tiles that are, and graphics_reduce redraws a painting to fit; a sheet with nothing drawn is refused. A sprite's transparent pixels are fully transparent ones or GB Studio's transparent green, #65ff00. Returns the files, the tiles and palettes, the map's size in tiles or the frames and the most objects (OAM slots) a frame takes, the symbols and use, how to load them; a sprite sheet's use is two functions, load_<name>, which loads its tiles and palettes from a first tile and palette the caller chooses, and show_<name>, which draws a frame with them from a first OAM slot, hides the rest of the sheet's slots and draws nothing when they would pass the 40th, so several sheets share the screen at their own tiles, palettes and slots; a map wider or taller than the hardware's 32 by 32 has its first 32 by 32 drawn by use. Not for a GB Studio project.",
      inputSchema: graphicsSchemas.graphicsToC,
      annotations: updateExisting,
    },
    async (input, extra) =>
      safely(() =>
        runProjectMutation(
          cGame((project) =>
            pictureToC(project.projectRoot, input, { toolchainRoot: configuredToolchain, signal: extra.signal }),
          ),
        ),
      ),
  );
}
