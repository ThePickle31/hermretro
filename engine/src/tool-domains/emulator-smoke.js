import { z } from "zod";
import { readOnly } from "./annotations.js";
import { boundedPath } from "./schemas.js";

const REMOVED =
  "Goal checks and the soak were removed from this engine: restart Hermes to load hermretro's update, then bind each goal check to a recording.";

const smokeSchema = z
  .object({
    romPath: boundedPath.describe("The ROM a gateway from before the update asked about."),
    checks: z.array(z.unknown()).describe("Ignored."),
    soak: z.boolean().optional().describe("Ignored."),
  })
  .strict();

export function registerEmulatorSmokeTools(server, context) {
  const { errorResult } = context;
  server.registerTool(
    "emulator_smoke",
    {
      title: "Goal checks (removed)",
      description:
        "Answers that goal checks and the soak were removed, so a gateway from before the update keeps its replay results.",
      inputSchema: smokeSchema,
      annotations: readOnly,
    },
    async () => errorResult(Object.assign(new Error(REMOVED), { code: "GOAL_CHECKS_REMOVED" })),
  );
}
