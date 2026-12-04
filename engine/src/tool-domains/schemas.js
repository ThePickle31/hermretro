// The fields the tools' input schemas share: identifiers, paths, names, tile positions, dimensions, revisions, colour
// correction, image layouts, live-state selectors and a script's target. Most of the project tools in register.js, and
// the emulator's step, observe and inspect, take their input schemas from world-, asset-, graphics-, script- and
// emulator-schemas.js; the tilemap tools' are in tilemaps/tilemap-schema.js; a tool without arguments takes emptyInput,
// here; and the rest are beside their definitions.
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
export const emptyInput = z.object({}).strict();
export const identifier = utf16Max(z.string().trim().min(1), 256);
/** A path's schema, made anew: a tool that takes two paths from separate instances writes each in full, not one as a $ref. */
export function pathSchema() {
  return utf16Max(z.string().trim().min(1), 4_096).refine(
    (value) => !value.includes("\0"),
    "Paths must not contain NUL characters.",
  );
}
export const boundedPath = pathSchema();
export const boundedName = utf16Max(z.string().trim().min(1), 200);
export const direction = z.enum(["up", "down", "left", "right"]);
export const tileCoordinate = z.number().int().min(0).max(255);
export const dimension = z.number().int().min(1).max(4_096);
export const customProperties = z.record(z.string(), z.unknown());
export const revision = utf16Max(z.string().trim().min(1), 256);
export const colorCorrectionOption = z
  .enum(["none", "chromatic"])
  .describe(
    "none (default) writes the palette's exact colors; chromatic applies the color correction the hermretro player uses, an approximation of the Chromatic's screen.",
  );
export const imageLayoutSchema = z.enum(["individual", "contact-sheet"]);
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
    scriptKey: utf16Max(z.string().trim().min(1), 100).optional(),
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
