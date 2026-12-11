import { z } from "zod";
import { identifier, imageLayoutSchema, liveStateSelectors, colorCorrectionOption } from "./schemas.js";
import {
  MAX_EMULATOR_INSPECTION_BYTES,
  MAX_EMULATOR_OAM_OBJECTS,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_WATCH_STOPS,
} from "../emulator/emulator-limits.js";
const emulatorButton = z.enum(["a", "b", "up", "down", "left", "right", "start", "select"]);
/** A step's frame count; the engine refuses 0 with a pointer to emulator_observe instead of a bare range error. */
const frameCount = z.number().int().min(0).max(MAX_EMULATOR_FRAMES);
export const emulatorColorCorrection = colorCorrectionOption.describe(
  "none (default) returns the emulator's colors; chromatic shows color-hardware frames with the hermretro player's color correction, an approximation of the Chromatic's screen. A monochrome session, including a dual-mode cartridge run as DMG, keeps the emulator's colors. Sample hashes stay those of the native frames.",
);
const emulatorButtonSet = z
  .array(emulatorButton)
  .max(8)
  .refine((buttons) => new Set(buttons).size === buttons.length, "Buttons must be unique.");
const variableValue = z.number().int().min(-32768).max(32767);
const PLAYER_PIXELS = 2047;
const STOP_COMPARISONS = {
  scene: [],
  dialogue: [],
  variable: ["equals", "notEquals", "below", "above", "changes"],
  player: ["below", "above"],
};
function validateStepStop(stop, context) {
  const subjects = Object.keys(STOP_COMPARISONS).filter((key) => key in stop);
  const compared = STOP_COMPARISONS.variable.filter((key) => key in stop);
  const allowed = STOP_COMPARISONS[subjects[0]] ?? [];
  if (
    subjects.length !== 1 ||
    compared.length !== Math.min(allowed.length, 1) ||
    !compared.every((key) => allowed.includes(key))
  ) {
    context.addIssue({
      code: "custom",
      message:
        "An until condition is {scene}, {dialogue:'shown'}, {variable, and one of equals, notEquals, below, above, changes:true} or {player:'x'|'y', and below or above}.",
    });
  } else if (stop.player !== undefined && !(stop[compared[0]] >= 0 && stop[compared[0]] <= PLAYER_PIXELS)) {
    context.addIssue({ code: "custom", message: `A player position is 0 to ${PLAYER_PIXELS} pixels.` });
  }
}
const stepStop = z
  .object({
    scene: identifier.optional(),
    dialogue: z.literal("shown").optional(),
    variable: identifier.optional(),
    player: z.enum(["x", "y"]).optional(),
    equals: variableValue.optional(),
    notEquals: variableValue.optional(),
    below: variableValue.optional(),
    above: variableValue.optional(),
    changes: z.literal(true).optional(),
  })
  .strict()
  .superRefine(validateStepStop);
const stepWatch = z
  .object({
    scene: z.literal(true).optional(),
    variableNames: z.array(identifier).min(1).max(8).optional(),
  })
  .strict()
  .refine((watch) => watch.scene || watch.variableNames, "Watch the scene, variables or both.");
const emulatorImageOptions = {
  includeImages: z.boolean().optional(),
  imageLayout: imageLayoutSchema.optional(),
  scale: z
    .number()
    .int()
    .min(1)
    .max(4)
    .optional()
    .describe(
      "Enlarge returned images 1–4× with square pixels (contact sheets default to 2×); the sample hashes detail:'full' returns stay those of the native frames.",
    ),
  colorCorrection: emulatorColorCorrection.optional(),
  detail: z
    .enum(["compact", "full"])
    .optional()
    .describe(
      "compact (default): frame, buttons, each sample's frame and, for a recorded step that succeeds, recordingSpan with its session, branch and action indices. full returns every field the engine reports, such as the ROM, runtime, clock, recording state, each sample's hash and retained path, the recording's path, the span's frames and pins, and a contact sheet's layout.",
    ),
};
export const emulatorSchemas = {
  emulatorStep: z
    .object({
      buttons: emulatorButtonSet
        .optional()
        .describe("With frames, for one held set: the complete set of held buttons; [] is neutral."),
      frames: frameCount
        .optional()
        .describe(
          "With buttons: native frames to advance, at least 1. To look without advancing, use emulator_observe.",
        ),
      sampleCount: z
        .number()
        .int()
        .min(0)
        .max(MAX_EMULATOR_STEP_SAMPLES)
        .optional()
        .describe(
          "With buttons and frames: evenly spaced samples ending on the last frame, at least 1; defaults to 1. For no images, set includeImages:false.",
        ),
      inputs: z
        .array(
          z
            .object({
              buttons: emulatorButtonSet.describe("The complete set of held buttons for this input; [] is neutral."),
              frames: frameCount.describe("Native frames to hold this set, at least 1."),
              sample: z
                .boolean()
                .optional()
                .describe("Also sample this input's last frame; the last input is always sampled."),
            })
            .strict(),
        )
        .max(MAX_EMULATOR_STEP_INPUTS)
        .optional()
        .describe(
          "Instead of buttons and frames: ordered inputs run in this one call, at most 3,600 frames and 8 samples in all. Press, wait, press again: [{buttons:['a'],frames:2},{buttons:[],frames:30},{buttons:['a'],frames:2}].",
        ),
      debug: z
        .object({
          ...liveStateSelectors,
          variableNames: liveStateSelectors.variableNames.describe(
            "Authored variable names or symbols, matched as emulator_debug matches them. Only the variables named here or in variableIds are reported.",
          ),
        })
        .strict()
        .optional()
        .describe(
          "Also return the live state on the last frame, as emulator_debug reads it: live (the player, ui with the dialogue or menu and the buttons input accepts, scripts), the scene unless includeScene:false, and the actors and variables named. {} asks for live and the scene. Needs source mode; a refusal comes back in debug, and the step still ran. If the emulator stopped during the read, session.status is lost.",
        ),
      until: z
        .array(stepStop)
        .min(1)
        .max(MAX_EMULATOR_WATCH_STOPS)
        .optional()
        .describe(
          "Stop on the first frame one of these becomes true, and sample that frame; the inputs after it are not played. One already true when the step starts must become true again. stopped names which, by its index, and the frame. Each is one of {scene:'changes' or the name or symbol of the scene that starts}, {dialogue:'shown'} (its window up with its text drawn), {variable:name or symbol, and one of equals, notEquals, below, above a value, or changes:true}, {player:'x' or 'y', and below or above a pixel from 0 to 2047}. Needs source mode.",
        ),
      watch: stepWatch
        .optional()
        .describe(
          "Report what changed during the step in events, each with its frame: scene:true for each scene that starts, variableNames for each change of those variables, or both; the first 32 (eventsTruncated:true after). Needs source mode.",
        ),
      ...emulatorImageOptions,
    })
    .strict(),
  emulatorObserve: z.object(emulatorImageOptions).strict(),
  emulatorInspect: z
    .object({
      view: z
        .enum(["oam", "memory", "vram"])
        .describe("oam reads hardware sprite objects; memory and vram read a bounded byte range."),
      visibleOnly: z.boolean().optional().describe("oam only: filter out objects not visible on screen."),
      limit: z
        .number()
        .int()
        .min(1)
        .max(MAX_EMULATOR_OAM_OBJECTS)
        .optional()
        .describe("oam only: maximum objects to return."),
      includeScanlineSummary: z
        .boolean()
        .optional()
        .describe(
          "oam only: include peak sprite count, peak scanlines, and the count of scanlines over the hardware limit.",
        ),
      region: z
        .enum(["vram", "wram", "oam", "hram"])
        .optional()
        .describe("Required for memory and vram; the vram view requires region vram."),
      offset: z
        .number()
        .int()
        .min(0)
        .max(65_535)
        .optional()
        .describe(
          "Required for memory and vram: zero-based byte offset within the region, not an absolute CPU address.",
        ),
      length: z
        .number()
        .int()
        .min(1)
        .max(MAX_EMULATOR_INSPECTION_BYTES)
        .optional()
        .describe("Required for memory and vram: byte count; the full range must fit within the region."),
      bank: z
        .number()
        .int()
        .min(0)
        .max(7)
        .optional()
        .describe(
          "memory/vram only: optional for VRAM (0–1) or WRAM (0–7). A banked WRAM range must fit within 4 KiB.",
        ),
      symbol: z
        .string()
        .regex(/^[A-Za-z_][A-Za-z0-9_]{0,99}$/)
        .optional()
        .describe(
          "memory only, a game written in C: the C variable of this name, in place of region, offset and bank, while the emulator runs the selected game's last build. length is 1 to 256 bytes, and 1 or 2 also gives value (unsigned, little-endian). Work RAM, high RAM or cartridge RAM only, not a banked symbol.",
        ),
    })
    .strict(),
};
