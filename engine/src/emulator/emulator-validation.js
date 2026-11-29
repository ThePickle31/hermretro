// What the emulator checks before it asks the worker and after it answers: frame counts, integers, button sets, a
// step's inputs and timeline actions, a replay's and an observation's execution, the frames a step samples, a ROM's
// digest and a recording package's protection.
import { createHash } from "node:crypto";
import { lstatSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { EmulatorError } from "./emulator-errors.js";
import {
  EMULATOR_BUTTONS,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_SAMPLE_BYTES,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_EMULATOR_TIMELINE_ACTIONS,
} from "./emulator-limits.js";
const LOOK_ONLY_STEP =
  "A step advances at least one frame and samples its last; to look at the current frame without advancing, use emulator_observe, and to advance without images, set includeImages:false";
export function romDigest(validatedRom) {
  try {
    return createHash("sha256").update(readFileSync(validatedRom)).digest("hex");
  } catch (error) {
    throw new EmulatorError(`The emulator ROM could not be read: ${validatedRom}`, {
      cause: error,
    });
  }
}
export function validateReplay(result) {
  const replay = result?.replay;
  if (
    replay === null ||
    typeof replay !== "object" ||
    !["matched", "diverged"].includes(replay.status) ||
    (replay.status === "diverged") !== (replay.divergence !== undefined) ||
    !Number.isSafeInteger(replay.comparedFrames) ||
    !Number.isSafeInteger(replay.replayedActions) ||
    replay.replayedActions > replay.toActionIndex ||
    !["every-frame", "partial", "retained-frames"].includes(replay.coverage) ||
    typeof replay.deterministic !== "boolean" ||
    typeof replay.source?.recordingPath !== "string" ||
    !Number.isSafeInteger(replay.source.actionCount) ||
    replay.toActionIndex > replay.source.actionCount
  ) {
    throw new EmulatorError("The replay returned an inconsistent report");
  }
  if (!Array.isArray(result.samples) || result.samples.length < 1 || result.samples.length > 3) {
    throw new EmulatorError("The replay did not return its bounded images");
  }
  for (const sample of result.samples) {
    const bytes = typeof sample?.pngBase64 === "string" ? Buffer.from(sample.pngBase64, "base64") : Buffer.alloc(0);
    if (
      !["expected", "actual", "end"].includes(sample.role) ||
      !Number.isSafeInteger(sample.frame) ||
      bytes.length < 24 ||
      bytes.length > MAX_EMULATOR_SAMPLE_BYTES ||
      !bytes.subarray(0, 8).equals(PNG_SIGNATURE) ||
      bytes.readUInt32BE(16) !== 160 ||
      bytes.readUInt32BE(20) !== 144 ||
      createHash("sha256").update(bytes).digest("hex") !== sample.sha256
    ) {
      throw new EmulatorError("The replay returned an image that failed PNG dimension or SHA-256 verification");
    }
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
/** Where each requested sample lands: evenly spaced within its input, ending on the input's last frame. */
export function sampleFrames(startFrame, inputs) {
  const frames = [];
  let inputStart = startFrame;
  for (const [inputIndex, input] of inputs.entries()) {
    for (let index = 1; index <= input.samples; index += 1) {
      frames.push({ frame: inputStart + Math.floor((index * input.frames) / input.samples), inputIndex });
    }
    inputStart += input.frames;
  }
  return frames;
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
export function validateObservationExecution(result, step) {
  const sameButtons = (left, right) => [...left].sort().join(",") === [...right].sort().join(",");
  if (
    result === null ||
    typeof result !== "object" ||
    result.paused !== true ||
    result.clock?.mode !== "paused" ||
    !Number.isSafeInteger(result.startFrame) ||
    result.startFrame < 0 ||
    !Number.isSafeInteger(result.frame) ||
    result.frame !== result.startFrame + result.advancedFrames ||
    result.advancedFrames !== (step?.frames ?? 0)
  ) {
    throw new EmulatorError("The stepped observation returned inconsistent native-frame or paused-state evidence");
  }
  validateButtonSet(result.activeButtons);
  validateButtonSet(result.appliedButtons);
  if (
    !sameButtons(result.appliedButtons, result.activeButtons) ||
    (step !== undefined && !sameButtons(result.appliedButtons, step.inputs.at(-1).buttons))
  ) {
    throw new EmulatorError("The stepped observation returned inconsistent applied controller input");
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
