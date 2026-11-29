// What the emulator checks before it asks the worker: frame counts, integers, button sets, a step's inputs and timeline
// actions, an inspection's bounds, a recording review's options, a clip's frames, a replay's options and an input, a
// ROM's digest and a recording package's protection. What it checks of the worker's answers is in emulator-answers.js.
import { createHash } from "node:crypto";
import { lstatSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import { EmulatorError } from "./emulator-errors.js";
import {
  EMULATOR_BUTTONS,
  EMULATOR_CLOCK_HZ,
  EMULATOR_DOTS_PER_FRAME,
  MAX_EMULATOR_BRANCH_ID_LENGTH,
  MAX_EMULATOR_CHECKPOINT_LABEL_LENGTH,
  MAX_EMULATOR_CLIP_CUTS,
  MAX_EMULATOR_CLIP_FRAMES,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_INSPECTION_BYTES,
  MAX_EMULATOR_MONTAGE_SECONDS,
  MAX_EMULATOR_OAM_OBJECTS,
  MAX_EMULATOR_OUTCOME_REASON_LENGTH,
  MAX_EMULATOR_RECORDING_BYTES,
  MAX_EMULATOR_RECORDING_EVENTS,
  MAX_EMULATOR_RECORDING_FRAMES,
  MAX_EMULATOR_REVIEW_ACTIONS,
  MAX_EMULATOR_REVIEW_IMAGES,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_EMULATOR_TIMELINE_ACTIONS,
  MAX_EMULATOR_TIMELINE_CHECKPOINTS,
} from "./emulator-limits.js";
const LOOK_ONLY_STEP =
  "A step advances at least one frame and samples its last; to look at the current frame without advancing, use emulator_observe, and to advance without images, set includeImages:false";
export function digestRom(validatedRom) {
  try {
    return createHash("sha256").update(readFileSync(validatedRom)).digest("hex");
  } catch (error) {
    throw new EmulatorError(`The emulator ROM could not be read: ${validatedRom}`, {
      cause: error,
    });
  }
}
/** A step's ordered inputs as the worker runs them; the single buttons/frames form is one input. */
export function stepInputs(options) {
  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new EmulatorError("A stepped action requires an options object");
  }
  let inputs;
  if (options.inputs !== undefined) {
    if (Object.keys(options).length !== 1) {
      throw new EmulatorError("A stepped action takes an inputs list alone, without buttons, frames or sampleCount");
    }
    if (!Array.isArray(options.inputs) || options.inputs.length > MAX_EMULATOR_STEP_INPUTS) {
      throw new EmulatorError(`A stepped action requires 1–${MAX_EMULATOR_STEP_INPUTS} inputs`);
    }
    if (options.inputs.every((input) => input?.frames === 0)) {
      throw new EmulatorError(LOOK_ONLY_STEP);
    }
    inputs = options.inputs.map((input, index) => {
      if (
        input === null ||
        typeof input !== "object" ||
        Array.isArray(input) ||
        Object.keys(input).some((key) => !["buttons", "frames", "sample"].includes(key))
      ) {
        throw new EmulatorError(`Step input ${index} requires only buttons, frames, and optional sample`);
      }
      if (input.sample !== undefined && typeof input.sample !== "boolean") {
        throw new EmulatorError(`Step input ${index} sample must be a boolean`);
      }
      validateButtonSet(input.buttons);
      validateFrames(input.frames);
      return {
        buttons: [...input.buttons],
        frames: input.frames,
        samples: input.sample === true || index === options.inputs.length - 1 ? 1 : 0,
      };
    });
  } else {
    if (Object.keys(options).some((key) => !["buttons", "frames", "sampleCount"].includes(key))) {
      throw new EmulatorError("A stepped action requires buttons, frames, and optional sampleCount, or an inputs list");
    }
    if (
      (options.frames === undefined && options.buttons === undefined) ||
      options.frames === 0 ||
      options.sampleCount === 0
    ) {
      throw new EmulatorError(LOOK_ONLY_STEP);
    }
    validateButtonSet(options.buttons);
    validateFrames(options.frames);
    const sampleCount = options.sampleCount ?? 1;
    validateInteger(sampleCount, "Step sample count", 1, MAX_EMULATOR_STEP_SAMPLES);
    inputs = [
      { buttons: [...options.buttons], frames: options.frames, samples: Math.min(sampleCount, options.frames) },
    ];
  }
  const frames = inputs.reduce((total, input) => total + input.frames, 0);
  if (frames > MAX_EMULATOR_FRAMES) {
    throw new EmulatorError(
      `One stepped action advances at most ${MAX_EMULATOR_FRAMES} frames in all; continue in another call`,
    );
  }
  if (inputs.reduce((total, input) => total + input.samples, 0) > MAX_EMULATOR_STEP_SAMPLES) {
    throw new EmulatorError(
      `One stepped action returns at most ${MAX_EMULATOR_STEP_SAMPLES} samples, the last frame included; mark fewer inputs with sample:true`,
    );
  }
  return { inputs, frames };
}
export function validateButtonSet(buttons) {
  if (
    !Array.isArray(buttons) ||
    buttons.length > EMULATOR_BUTTONS.length ||
    buttons.some((button) => !EMULATOR_BUTTONS.includes(button)) ||
    new Set(buttons).size !== buttons.length
  ) {
    throw new EmulatorError("Buttons must be a complete unique set of Game Boy buttons; use [] for neutral input");
  }
}
export function validateInteger(value, name, minimum, maximum) {
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
    throw new EmulatorError(`${name} must be an integer between ${minimum} and ${maximum}`);
  }
}
export function assertRecordingPackageProtection(recordingRoot) {
  try {
    for (const name of [".gitignore", ".npmignore"]) {
      const path = resolve(recordingRoot, name);
      const entry = lstatSync(path);
      if (
        entry.isSymbolicLink() ||
        !entry.isFile() ||
        entry.size !== 2 ||
        !readFileSync(path).equals(Buffer.from("*\n"))
      ) {
        throw new Error("recording package-protection marker changed");
      }
    }
  } catch (error) {
    throw new EmulatorError("The recording directory's package-protection markers are missing or changed", {
      cause: error,
    });
  }
}
export function validateFrames(frames, minimum = 1) {
  if (!Number.isSafeInteger(frames) || frames < minimum || frames > MAX_EMULATOR_FRAMES) {
    throw new EmulatorError(`Emulator frame counts must be integers between ${minimum} and ${MAX_EMULATOR_FRAMES}`);
  }
}
export function validateTimelineActions(actions, options) {
  if (
    !Array.isArray(actions) ||
    (options.requireActions && actions.length === 0) ||
    actions.length > MAX_EMULATOR_TIMELINE_ACTIONS
  ) {
    throw new EmulatorError(
      `An emulator timeline permits at most ${MAX_EMULATOR_TIMELINE_ACTIONS} actions${options.requireActions ? " and requires at least one action" : ""}`,
    );
  }
  let advancedFrames = 0;
  for (const [index, action] of actions.entries()) {
    if (action === null || typeof action !== "object") {
      throw new EmulatorError(`Emulator timeline action ${index} must be an object`);
    }
    switch (action.type) {
      case "hold":
      case "tap":
        if (!EMULATOR_BUTTONS.includes(action.button)) {
          throw new EmulatorError(`Unknown Game Boy input button in timeline action ${index}`);
        }
        validateFrames(action.frames);
        advancedFrames += action.frames;
        if (action.settleFrames !== undefined) {
          validateFrames(action.settleFrames, 0);
          advancedFrames += action.settleFrames;
        }
        break;
      case "step":
        validateFrames(action.frames);
        advancedFrames += action.frames;
        break;
      case "press":
      case "release":
        if (!EMULATOR_BUTTONS.includes(action.button)) {
          throw new EmulatorError(`Unknown Game Boy input button in timeline action ${index}`);
        }
        break;
      case "set_buttons":
      case "hold_buttons":
        if (
          !Array.isArray(action.buttons) ||
          action.buttons.length > EMULATOR_BUTTONS.length ||
          action.buttons.some((button) => !EMULATOR_BUTTONS.includes(button)) ||
          new Set(action.buttons).size !== action.buttons.length
        ) {
          throw new EmulatorError(`Timeline action ${index} requires a unique bounded Game Boy button set`);
        }
        if (action.type === "hold_buttons") {
          validateFrames(action.frames);
          advancedFrames += action.frames;
          if (action.settleFrames !== undefined) {
            validateFrames(action.settleFrames, 0);
            advancedFrames += action.settleFrames;
          }
        }
        break;
      default:
        throw new EmulatorError(`Unknown emulator timeline action at index ${index}`);
    }
    if (advancedFrames > MAX_EMULATOR_FRAMES) {
      throw new EmulatorError(`An emulator timeline may advance at most ${MAX_EMULATOR_FRAMES} total frames`);
    }
  }
}
/** An inspection's view and its bounds: an OAM listing, or a memory or VRAM range inside one region and bank. */
export function checkInspection(options) {
  if (options === null || typeof options !== "object") {
    throw new EmulatorError("Emulator inspection requires a bounded inspection view");
  }
  switch (options.view) {
    case "oam": {
      if (
        options.limit !== undefined &&
        (!Number.isSafeInteger(options.limit) || options.limit < 1 || options.limit > MAX_EMULATOR_OAM_OBJECTS)
      ) {
        throw new EmulatorError(`OAM inspection limits must be integers between 1 and ${MAX_EMULATOR_OAM_OBJECTS}`);
      }
      for (const value of [options.visibleOnly, options.includeScanlineSummary]) {
        if (value !== undefined && typeof value !== "boolean") {
          throw new EmulatorError("OAM inspection flags must be boolean values");
        }
      }
      break;
    }
    case "memory":
    case "vram": {
      if (!["vram", "wram", "oam", "hram"].includes(options.region)) {
        throw new EmulatorError("Memory inspection requires a named VRAM, WRAM, OAM, or HRAM region");
      }
      if (options.view === "vram" && options.region !== "vram") {
        throw new EmulatorError("The VRAM inspection view only permits the VRAM region");
      }
      if (!Number.isSafeInteger(options.offset) || options.offset < 0) {
        throw new EmulatorError("Memory inspection offsets must be non-negative integers");
      }
      if (
        !Number.isSafeInteger(options.length) ||
        options.length < 1 ||
        options.length > MAX_EMULATOR_INSPECTION_BYTES
      ) {
        throw new EmulatorError(`Memory inspections must return between 1 and ${MAX_EMULATOR_INSPECTION_BYTES} bytes`);
      }
      const regionSize = { vram: 0x2000, wram: 0x2000, oam: 0xa0, hram: 0x7f }[options.region];
      if (options.offset + options.length > regionSize) {
        throw new EmulatorError(`The requested byte range exceeds the ${options.region} region`);
      }
      if (options.bank !== undefined) {
        if (!Number.isSafeInteger(options.bank) || options.bank < 0) {
          throw new EmulatorError("Memory bank selections must be non-negative integers");
        }
        if (options.region !== "vram" && options.region !== "wram") {
          throw new EmulatorError("Only VRAM and WRAM regions support bank selection");
        }
        const maximumBank = options.region === "vram" ? 1 : 7;
        if (options.bank > maximumBank) {
          throw new EmulatorError(`The ${options.region} bank must be between 0 and ${maximumBank}`);
        }
        if (options.region === "wram" && options.offset + options.length > 0x1000) {
          throw new EmulatorError("A banked WRAM inspection must remain inside one 4 KiB bank");
        }
      }
      break;
    }
    default:
      throw new EmulatorError("Unsupported emulator inspection view");
  }
}
/** A recording review's options: its exact session and branch, an action interval and frame bounds it may read, a prefix
 * pin, and how many images (4 unless asked): that image count. */
export function checkReviewOptions(options) {
  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new EmulatorError("Recording review requires an options object");
  }
  const allowed = new Set([
    "recordingPath",
    "sessionId",
    "branchId",
    "fromActionIndex",
    "toActionIndex",
    "fromFrame",
    "toFrame",
    "prefixPin",
    "maxImages",
  ]);
  if (Object.keys(options).some((key) => !allowed.has(key))) throw new EmulatorError("Unknown recording review option");
  if (typeof options.sessionId !== "string" || !/^[0-9a-f]{32}$/u.test(options.sessionId)) {
    throw new EmulatorError("Recording review requires an exact sessionId");
  }
  if (
    typeof options.branchId !== "string" ||
    options.branchId.length > MAX_EMULATOR_BRANCH_ID_LENGTH ||
    !/^branch-[0-9]{4,}$/u.test(options.branchId)
  ) {
    throw new EmulatorError("Recording review requires an exact branchId");
  }
  // Imported prefixes can contain more normalized actions than this journal
  // has events. Bound the requested delta, not its absolute branch indices.
  validateInteger(options.fromActionIndex, "fromActionIndex", 0, Number.MAX_SAFE_INTEGER);
  validateInteger(options.toActionIndex, "toActionIndex", 0, Number.MAX_SAFE_INTEGER);
  if (
    options.toActionIndex < options.fromActionIndex ||
    options.toActionIndex - options.fromActionIndex > MAX_EMULATOR_REVIEW_ACTIONS
  ) {
    throw new EmulatorError(
      `Review requires an ordered interval of at most ${MAX_EMULATOR_REVIEW_ACTIONS} normalized actions; narrow the interval`,
    );
  }
  if ((options.fromFrame === undefined) !== (options.toFrame === undefined)) {
    throw new EmulatorError("Review frame bounds must be supplied together");
  }
  if (options.fromFrame !== undefined && options.toFrame !== undefined) {
    validateInteger(options.fromFrame, "fromFrame", 0, MAX_EMULATOR_RECORDING_FRAMES);
    validateInteger(options.toFrame, "toFrame", 0, MAX_EMULATOR_RECORDING_FRAMES);
    if (options.toFrame < options.fromFrame || options.toFrame - options.fromFrame > MAX_EMULATOR_FRAMES) {
      throw new EmulatorError(
        `Review requires an ordered interval of at most ${MAX_EMULATOR_FRAMES} native frames; narrow the interval`,
      );
    }
  }
  if (options.prefixPin !== undefined) {
    const pin = options.prefixPin;
    if (
      pin === null ||
      typeof pin !== "object" ||
      Array.isArray(pin) ||
      Object.keys(pin).length !== 4 ||
      Object.keys(pin).some((key) => !["eventCount", "eventDigest", "byteLength", "sha256"].includes(key))
    ) {
      throw new EmulatorError("A recording prefix pin requires eventCount, eventDigest, byteLength, and sha256");
    }
    validateInteger(pin.eventCount, "Prefix event count", 1, MAX_EMULATOR_RECORDING_EVENTS);
    validateInteger(pin.byteLength, "Prefix byte length", 1, MAX_EMULATOR_RECORDING_BYTES);
    if (
      typeof pin.eventDigest !== "string" ||
      !/^[0-9a-f]{64}$/u.test(pin.eventDigest) ||
      typeof pin.sha256 !== "string" ||
      !/^[0-9a-f]{64}$/u.test(pin.sha256)
    ) {
      throw new EmulatorError("Recording prefix digests must be lowercase SHA-256 values");
    }
  }
  const maxImages = options.maxImages === undefined ? 4 : options.maxImages;
  validateInteger(maxImages, "Review image limit", 1, MAX_EMULATOR_REVIEW_IMAGES);
  return maxImages;
}
/** A clip's frames: a start and an end within the recording, a frame limit, or a montage of ordered cuts within the
 * montage's seconds of game time. */
export function checkClipFrames(options) {
  for (const [name, value] of [
    ["Clip start frame", options.startFrame],
    ["Clip end frame", options.endFrame],
  ]) {
    if (value !== undefined) validateInteger(value, name, 0, MAX_EMULATOR_RECORDING_FRAMES);
  }
  if (options.maxFrames !== undefined)
    validateInteger(options.maxFrames, "Clip frame limit", 1, MAX_EMULATOR_CLIP_FRAMES);
  if (options.startFrame !== undefined && options.endFrame !== undefined && options.endFrame < options.startFrame) {
    throw new EmulatorError("Clip endFrame must not precede startFrame");
  }
  if (options.cuts !== undefined) {
    if (options.startFrame !== undefined || options.endFrame !== undefined) {
      throw new EmulatorError("Clip cuts cannot be combined with startFrame or endFrame");
    }
    if (!Array.isArray(options.cuts) || options.cuts.length < 1 || options.cuts.length > MAX_EMULATOR_CLIP_CUTS) {
      throw new EmulatorError(`A montage requires 1–${MAX_EMULATOR_CLIP_CUTS} ordered cuts`);
    }
    let periods = 0;
    for (const cut of options.cuts) {
      if (
        cut === null ||
        typeof cut !== "object" ||
        Array.isArray(cut) ||
        Object.keys(cut).some((key) => !["startFrame", "endFrame"].includes(key))
      ) {
        throw new EmulatorError("Each montage cut requires only startFrame and endFrame");
      }
      validateInteger(cut.startFrame, "Cut start frame", 0, MAX_EMULATOR_RECORDING_FRAMES);
      validateInteger(cut.endFrame, "Cut end frame", cut.startFrame, MAX_EMULATOR_RECORDING_FRAMES);
      periods += cut.endFrame - cut.startFrame + 1;
    }
    if (periods * EMULATOR_DOTS_PER_FRAME > MAX_EMULATOR_MONTAGE_SECONDS * EMULATOR_CLOCK_HZ) {
      throw new EmulatorError(
        `A montage may contain at most ${MAX_EMULATOR_MONTAGE_SECONDS} seconds of native game time`,
      );
    }
  }
}
/** A replay's options are those it takes, its session ID exact when given. */
export function checkReplayOptions(options) {
  if (
    options === null ||
    typeof options !== "object" ||
    Array.isArray(options) ||
    Object.keys(options).some(
      (key) =>
        !["recordingPath", "sessionId", "branchId", "toActionIndex", "onDivergence", "recording", "symbols"].includes(
          key,
        ),
    )
  ) {
    throw new EmulatorError(
      "Replay accepts recordingPath, sessionId, branchId, toActionIndex, onDivergence, recording and symbols",
    );
  }
  if (
    options.sessionId !== undefined &&
    (typeof options.sessionId !== "string" || !/^[0-9a-f]{32}$/u.test(options.sessionId))
  ) {
    throw new EmulatorError("Replay sessionId must be a recording's 32-character session id");
  }
}
/** An input's button and action, and a frame count only for a tap. */
export function checkInput(button, action, frames) {
  if (!EMULATOR_BUTTONS.includes(button)) {
    throw new EmulatorError(`Unknown Game Boy input button: ${String(button)}`);
  }
  if (action !== "press" && action !== "release" && action !== "tap") {
    throw new EmulatorError(`Unknown Game Boy input action: ${String(action)}`);
  }
  if (frames !== undefined) {
    validateFrames(frames);
  }
  if (frames !== undefined && action !== "tap") {
    throw new EmulatorError("A frame count is only supported for tap input actions");
  }
}
/** A timeline's checkpoints: 1 to 64, each with its actions and a .png output inside the project, the actions together
 * a timeline the emulator plays: the checkpoints as they are sent. */
export function checkTimelineCheckpoints(paths, checkpoints) {
  if (!Array.isArray(checkpoints) || checkpoints.length < 1 || checkpoints.length > MAX_EMULATOR_TIMELINE_CHECKPOINTS) {
    throw new EmulatorError(
      `An emulator capture timeline requires between 1 and ${MAX_EMULATOR_TIMELINE_CHECKPOINTS} checkpoints`,
    );
  }
  const actions = [];
  const validatedCheckpoints = checkpoints.map((checkpoint, index) => {
    if (checkpoint === null || typeof checkpoint !== "object" || !Array.isArray(checkpoint.actions)) {
      throw new EmulatorError(`Emulator checkpoint ${index} requires an actions array`);
    }
    actions.push(...checkpoint.actions);
    const outputPath = paths.resolve(checkpoint.outputPath, { existing: false });
    if (extname(outputPath).toLowerCase() !== ".png") {
      throw new EmulatorError("Emulator timeline screenshots must use the .png extension");
    }
    return { actions: checkpoint.actions, outputPath };
  });
  validateTimelineActions(actions, { requireActions: false });
  return validatedCheckpoints;
}
/** A checkpoint's label, when given: a string of at most the label length. */
export function checkCheckpointLabel(label) {
  if (label !== undefined && (typeof label !== "string" || label.length > MAX_EMULATOR_CHECKPOINT_LABEL_LENGTH)) {
    throw new EmulatorError(
      `Checkpoint labels must contain at most ${MAX_EMULATOR_CHECKPOINT_LABEL_LENGTH} characters`,
    );
  }
}
/** A recording stop's outcome and its reason, each when given: an outcome the worker records, a reason of at most the
 * reason length. */
export function checkRecordingOutcome(options) {
  if (options.outcome !== undefined && !["passed", "failed", "needs-review", "cancelled"].includes(options.outcome)) {
    throw new EmulatorError("Unknown recording outcome");
  }
  if (
    options.reason !== undefined &&
    (typeof options.reason !== "string" || options.reason.length > MAX_EMULATOR_OUTCOME_REASON_LENGTH)
  ) {
    throw new EmulatorError(
      `Recording outcome reason must contain at most ${MAX_EMULATOR_OUTCOME_REASON_LENGTH} characters`,
    );
  }
}
