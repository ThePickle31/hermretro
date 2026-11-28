// The fields the tools' input schemas share: identifiers, paths, names, coordinates, revisions, colours, the emulator's
// buttons and frames, live-state selectors and a script's target. Each area's own schemas are in its <area>-schemas.js.
import { z } from "zod";
import { MAX_EMULATOR_FRAMES } from "../emulator/emulator.js";
export const emptyInput = z.object({}).strict();
export const identifier = z.string().trim().min(1).max(256);
/** A path's schema, made anew: a tool that takes two paths from separate instances writes each in full, not one as a $ref. */
export function pathSchema() {
  return z
    .string()
    .trim()
    .min(1)
    .max(4_096)
    .refine((value) => !value.includes("\0"), "Paths must not contain NUL characters.");
}
export const boundedPath = pathSchema();
export const boundedName = z.string().trim().min(1).max(200);
export const direction = z.enum(["up", "down", "left", "right"]);
export const coordinate = z.number().int().min(0).max(65_535);
export const tileCoordinate = z.number().int().min(0).max(255);
export const dimension = z.number().int().min(1).max(4_096);
export const customProperties = z.record(z.string(), z.unknown());
export const revision = z.string().trim().min(1).max(256);
export const paletteColor = z.string().regex(/^#?[\da-fA-F]{6}$/u);
export const colorCorrectionOption = z
  .enum(["none", "chromatic"])
  .describe(
    "none (default) writes the palette's exact colors; chromatic applies the color correction the hermretro player uses, an approximation of the Chromatic's screen.",
  );
export const emulatorButton = z.enum(["a", "b", "up", "down", "left", "right", "start", "select"]);
/** A step's frame count; the engine refuses 0 with a pointer to emulator_observe instead of a bare range error. */
export const frameCount = z.number().int().min(0).max(MAX_EMULATOR_FRAMES);
export const imageLayoutSchema = z.enum(["individual", "contact-sheet"]);
export const emulatorColorCorrection = colorCorrectionOption.describe(
  "none (default) returns the emulator's colors; chromatic shows color-hardware frames with the hermretro player's color correction, an approximation of the Chromatic's screen. A monochrome session, including a dual-mode cartridge run as DMG, keeps the emulator's colors. Sample hashes stay those of the native frames.",
);
/** The live-state selectors emulator_debug takes, shared by emulator_step's debug request. */
export const liveStateSelectors = {
  variableIds: z.array(identifier).max(32).optional(),
  variableNames: z
    .array(identifier)
    .max(32)
    .optional()
    .describe(
      "Authored variable names or symbols: an exact match first, then the full name or symbol in any case, then the symbol without var_ (has_oil). Ambiguous names list their IDs. Omit both variable lists for every variable.",
    ),
  actors: z
    .union([z.literal("all"), z.array(identifier).min(1).max(20)])
    .optional()
    .describe(
      "Current-scene actors to report live, by authored name, ID or symbol (an exact match in any scene first, then the name in any case), or 'all'. The player is always reported; an actor of another scene is listed as not in the current scene, with its scene, or with each match's ID and scene when several match.",
    ),
  includeScene: z.boolean().optional(),
};
export const scriptTarget = z
  .object({
    sceneId: identifier,
    actorId: identifier.optional(),
    triggerId: identifier.optional(),
    scriptKey: z.string().trim().min(1).max(100).optional(),
    branchPath: z
      .array(z.object({ eventId: identifier, branch: identifier }).strict())
      .max(64)
      .optional(),
  })
  .strict();
export const scriptEventTarget = scriptTarget.extend({
  eventId: identifier
    .optional()
    .describe("The event to inspect or edit, the same as eventId beside target; give one of them."),
});
