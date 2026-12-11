import { z } from "zod";
import { boundedName, boundedPath, colorCorrectionOption, identifier, tileCoordinate } from "./schemas.js";
// A 24 MB PNG, the largest the engine reads, in base64.
const SOURCE_PNG_BASE64 = 32 * 1024 * 1024;
const paletteColor = z.string().regex(/^#?[\da-fA-F]{6}$/u);
const paletteColors = z
  .array(paletteColor)
  .min(3)
  .max(4)
  .describe(
    "Four colors, lightest to darkest; or three for a sprite palette (lightest, middle, darkest), stored as entries 0, 1 and 3 because sprites never show entry 2. Three colors in an update keep the palette's entry 2.",
  );
export const graphicsSchemas = {
  paletteCreate: z.object({ name: boundedName, colors: paletteColors, id: identifier.optional() }).strict(),
  paletteUpdate: z
    .object({
      paletteId: identifier,
      name: boundedName.optional(),
      colors: paletteColors.optional(),
      updateDefaultColors: z.boolean().optional(),
    })
    .strict(),
  scenePaletteAssign: z
    .object({
      sceneId: identifier,
      target: z.enum(["background", "sprite"]),
      slot: z.number().int().min(0).max(7),
      paletteId: identifier,
      allowUiSlot: z.boolean().optional(),
    })
    .strict(),
  backgroundPalettePaint: z
    .object({
      backgroundId: identifier,
      sceneId: identifier.optional(),
      edits: z
        .array(
          z
            .object({
              x: tileCoordinate,
              y: tileCoordinate,
              width: z.number().int().min(1).max(255).optional(),
              height: z.number().int().min(1).max(255).optional(),
              slot: z.number().int().min(0).max(7),
            })
            .strict(),
        )
        .min(1)
        .max(1_024),
    })
    .strict(),
  graphicsReduce: z
    .object({
      sourcePath: boundedPath
        .optional()
        .describe("The picture: a PNG in the project, at most 4096 pixels a side, 4194304 pixels and 24 MB."),
      sourcePng: z
        .string()
        .max(SOURCE_PNG_BASE64)
        .optional()
        .describe(
          "Instead of sourcePath, a picture from outside the project: the PNG's bytes in base64, within the same limits. It is kept in the project as <outputPath without .png>.source.png.",
        ),
      outputPath: boundedPath.describe(
        "A new PNG in the project, outside assets/, project/ and build/ (in a game written in C, outside src/ and build/).",
      ),
      width: z.number().int().min(160).max(2040).optional().describe("Pixels, a multiple of 8; default 160."),
      height: z.number().int().min(144).max(2040).optional().describe("Pixels, a multiple of 8; default 144."),
      palettes: z
        .number()
        .int()
        .min(1)
        .max(8)
        .optional()
        .describe(
          "Default 7, which leaves the scene's eighth palette to text; 8 only for a scene that shows none. A game written in C defaults to 8.",
        ),
      maxTiles: z
        .number()
        .int()
        .min(8)
        .max(384)
        .optional()
        .describe(
          "Different tiles kept; default the project's background budget (384 in color, 192 in mixed, 256 in a game written in C).",
        ),
    })
    .strict(),
  graphicsToC: z
    .object({
      sourcePath: boundedPath.describe("The picture: a PNG in the game, such as assets/title.png."),
      outputPath: boundedPath.describe(
        "A .c file under src/, such as src/art/title.c. Its .h goes beside it, and its name (letters, digits and _) names the symbols: title_tiles, title_map and the rest.",
      ),
      kind: z
        .enum(["background", "sprite"])
        .describe(
          "background: a picture shown as tiles (a screen, a title, a level's backdrop); sprite: a sheet of frames for moving objects.",
        ),
      frameWidth: z
        .number()
        .int()
        .min(8)
        .max(128)
        .optional()
        .describe("sprite only: one frame's width in pixels, a multiple of 8; default the whole sheet."),
      frameHeight: z
        .number()
        .int()
        .min(8)
        .max(128)
        .optional()
        .describe("sprite only: one frame's height in pixels, a multiple of 8 (16 for 8x16); default the whole sheet."),
      spriteMode: z
        .enum(["8x8", "8x16"])
        .optional()
        .describe("sprite only: the hardware sprite size the game sets (SPRITES_8x8 or SPRITES_8x16); default 8x8."),
      banked: z
        .boolean()
        .optional()
        .describe(
          "true puts the data in a switchable ROM bank, and use is then a function show_<name> in the fixed bank that switches to that bank and back, safe to call from banked code. Default false: the fixed bank, 16 KiB shared with the code.",
        ),
    })
    .strict(),
  sceneGraphicsAnalyze: z
    .object({
      sceneId: identifier,
      detail: z.enum(["summary", "tiles"]).optional(),
      tileOffset: z.number().int().min(0).max(65_535).optional(),
      tileLimit: z.number().int().min(1).max(512).optional(),
      includeStaticOam: z.boolean().optional(),
    })
    .strict(),
  sceneGraphicsPreview: z
    .object({
      sceneId: identifier.optional(),
      sceneIds: z.array(identifier).min(1).max(16).optional(),
      outputPath: boundedPath,
      displayMode: z.enum(["color", "mono"]).optional(),
      colorCorrection: colorCorrectionOption.optional(),
      columns: z.number().int().min(1).max(8).optional(),
      magnification: z
        .number()
        .int()
        .min(1)
        .max(4)
        .optional()
        .describe("Integer enlargement; defaults to 2, or 1 when the enlarged image would be too large."),
    })
    .strict(),
};
