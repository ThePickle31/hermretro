// The inputs of the graphics tools: palettes made and assigned, backgrounds painted, a scene's graphics analysed
// and previewed.
import { z } from "zod";
import { boundedName, boundedPath, colorCorrectionOption, identifier, tileCoordinate } from "./schemas.js";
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
