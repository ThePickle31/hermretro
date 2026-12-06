import { z } from "zod";
import { identifier } from "./schemas.js";
import { stepStop } from "./emulator-schemas.js";
import { changeSession } from "./annotations.js";
import { displayPng } from "../graphics/contact-sheet.js";
import { MAX_EMULATOR_REACH_AVOIDS, MAX_EMULATOR_REACH_FRAMES } from "../emulator/emulator-limits.js";
import { reach } from "../emulator/emulator-reach.js";

const pixel = z.number().int().min(0).max(2047);
export const reachStep = z
  .object({
    goal: z
      .union([
        stepStop(),
        z.object({ actor: identifier.describe("The actor's name, symbol or ID."), touches: z.literal(true) }).strict(),
        z.object({ survives: z.number().int().min(1).max(MAX_EMULATOR_REACH_FRAMES) }).strict(),
      ])
      .describe("An until condition of emulator_step, {actor, touches:true}, or {survives: frames} with no avoid met."),
    avoid: z
      .array(stepStop())
      .min(1)
      .max(MAX_EMULATOR_REACH_AVOIDS)
      .optional()
      .describe("Until conditions the route never meets, such as a life lost."),
    toward: z
      .union([z.object({ x: pixel, y: pixel }).strict(), z.enum(["left", "right", "up", "down"])])
      .optional()
      .describe("A pixel in the goal's scene or a direction to head."),
    budget: z.enum(["normal", "extended"]).optional().describe("Search time: normal 30 s (default), extended 120 s."),
  })
  .strict();
const reachSchema = reachStep
  .extend({
    margins: z.boolean().optional().describe("Measure how late the route's inputs may come (default true)."),
    includeImages: z.boolean().optional().describe("Return the last frame played (default true)."),
  })
  .strict();

export function registerEmulatorReachTools(server, context) {
  const { emulator, toolResult, errorResult } = context;
  server.registerTool(
    "emulator_reach",
    {
      title: "Reach a goal in the running game",
      description:
        "Search a copy of the running game for inputs that reach a goal while never meeting an avoid, then play them for real as ordinary recorded steps. status: reached (milestones, margins), notFound (nothing played; best progress), diverged or failed (where the play stopped). Needs source mode and a paused session.",
      inputSchema: reachSchema,
      annotations: changeSession,
    },
    async ({ includeImages = true, ...request }, extra) => {
      try {
        return await emulator.perform(async (signal) => {
          const { sample, ...facts } = await reach(emulator, request, signal);
          const png = includeImages && sample !== undefined ? framePng(sample) : undefined;
          const result = toolResult(facts);
          if (png !== undefined) result.content.push({ type: "image", data: png, mimeType: "image/png" });
          return result;
        }, extra.signal);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}

function framePng(sample) {
  try {
    return displayPng(Buffer.from(sample.pngBase64, "base64"), {}).toString("base64");
  } catch {
    return undefined;
  }
}
