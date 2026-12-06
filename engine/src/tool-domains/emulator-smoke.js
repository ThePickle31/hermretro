import { z } from "zod";
import { MAX_EMULATOR_GOAL_CHECKS, MAX_EMULATOR_GOAL_STEPS } from "../emulator/emulator-limits.js";
import { readOnly } from "./annotations.js";
import { reachStep } from "./emulator-reach.js";
import { boundedPath, identifier } from "./schemas.js";

const smokeSchema = z
  .object({
    romPath: boundedPath.describe("The ROM to check, as rom_build returned it."),
    checks: z
      .array(z.object({ id: identifier, steps: z.array(reachStep).min(1).max(MAX_EMULATOR_GOAL_STEPS) }).strict())
      .max(MAX_EMULATOR_GOAL_CHECKS)
      .describe("Goal checks: reach steps played in order from power-on."),
    soak: z
      .boolean()
      .optional()
      .describe("Also play random moves from power-on and each scene the routes reach, watching for stuck games."),
  })
  .strict();

export function registerEmulatorSmokeTools(server, context) {
  const { emulator, toolResult, errorResult } = context;
  server.registerTool(
    "emulator_smoke",
    {
      title: "Check a ROM's goals on a copy",
      description:
        "Search each goal check's steps from power-on in a worker of its own, never the running session, and return each step's outcome with its margins, the soak's findings and one contact sheet.",
      inputSchema: smokeSchema,
      annotations: readOnly,
    },
    async (request, extra) => {
      try {
        const { png, ...facts } = await emulator.smoke(request, extra.signal);
        const result = toolResult(facts);
        if (png !== undefined) result.content.push({ type: "image", data: png, mimeType: "image/png" });
        return result;
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
