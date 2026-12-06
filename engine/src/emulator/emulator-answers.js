// What the emulator checks of the worker's answers: a step's or an observation's execution and its frames (each sample
// read back and checked), a replay's report, and what a step that failed tells of what ran.
import { EmulatorError, EmulatorTimelineError } from "./emulator-errors.js";
import { MAX_EMULATOR_SAMPLE_BYTES, MAX_EMULATOR_WATCH_EVENTS } from "./emulator-limits.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { createHash } from "node:crypto";
import { validateButtonSet } from "./emulator-validation.js";
import { PNG } from "pngjs";
import { openSync, constants, fstatSync, readSync, closeSync } from "node:fs";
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
/** Where each requested sample lands: evenly spaced within its input, ending on the input's last frame. A step a watch
 * stopped (`stopped`) keeps those before the frame it stopped on, and ends with that frame. */
export function sampleFrames(startFrame, inputs, stopped) {
  const frames = [];
  let inputStart = startFrame;
  for (const [inputIndex, input] of inputs.entries()) {
    for (let index = 1; index <= input.samples; index += 1) {
      const frame = inputStart + Math.floor((index * input.frames) / input.samples);
      if (stopped !== undefined && frame >= stopped.frame) break;
      frames.push({ frame, inputIndex });
    }
    if (stopped?.inputIndex === inputIndex) return [...frames, { frame: stopped.frame, inputIndex }];
    inputStart += input.frames;
  }
  return frames;
}
/** A watched step's answer (step-watch.js): the stop that ended it, on a frame of the input it names, and each logged
 * change, in frame order within the frames played. The stop, or undefined when the step played every frame. */
export function watchedStop(result, step) {
  if (step?.watch === undefined) {
    if (result?.watch !== undefined) throw new EmulatorError("The step returned a watch it did not ask for");
    return undefined;
  }
  const answer = result?.watch;
  const inputStart = (index) =>
    result.startFrame + step.inputs.slice(0, index).reduce((total, input) => total + input.frames, 0);
  const stopped = answer?.stopped;
  if (
    answer === null ||
    typeof answer !== "object" ||
    !Number.isSafeInteger(result.startFrame) ||
    (stopped !== undefined &&
      !(
        Number.isSafeInteger(stopped?.stop) &&
        stopped.stop >= 0 &&
        stopped.stop < (step.watch.stops?.length ?? 0) &&
        Number.isSafeInteger(stopped.inputIndex) &&
        stopped.inputIndex >= 0 &&
        stopped.inputIndex < step.inputs.length &&
        Number.isSafeInteger(stopped.frame) &&
        stopped.frame > inputStart(stopped.inputIndex) &&
        stopped.frame <= inputStart(stopped.inputIndex + 1)
      ))
  ) {
    throw new EmulatorError("The watched step returned an inconsistent stop");
  }
  const end = stopped?.frame ?? inputStart(step.inputs.length);
  const logs = step.watch.logs ?? [];
  if (
    !Array.isArray(answer.events) ||
    answer.events.length > MAX_EMULATOR_WATCH_EVENTS ||
    ![undefined, true].includes(answer.eventsTruncated) ||
    answer.events.some(
      (event, index) =>
        !Number.isSafeInteger(event?.frame) ||
        event.frame <= result.startFrame ||
        event.frame > end ||
        (index > 0 && event.frame < answer.events[index - 1].frame) ||
        !logs.includes(event.probe) ||
        !Number.isSafeInteger(event.value),
    )
  ) {
    throw new EmulatorError("The watched step returned inconsistent events");
  }
  return stopped;
}
export function validateObservationExecution(result, step) {
  const sameButtons = (left, right) => [...left].sort().join(",") === [...right].sort().join(",");
  const stopped = watchedStop(result, step);
  if (
    result === null ||
    typeof result !== "object" ||
    result.paused !== true ||
    result.clock?.mode !== "paused" ||
    !Number.isSafeInteger(result.startFrame) ||
    result.startFrame < 0 ||
    !Number.isSafeInteger(result.frame) ||
    result.frame !== result.startFrame + result.advancedFrames ||
    result.advancedFrames !== (stopped === undefined ? (step?.frames ?? 0) : stopped.frame - result.startFrame)
  ) {
    throw new EmulatorError("The stepped observation returned inconsistent native-frame or paused-state evidence");
  }
  validateButtonSet(result.activeButtons);
  validateButtonSet(result.appliedButtons);
  if (
    !sameButtons(result.appliedButtons, result.activeButtons) ||
    (step !== undefined &&
      !sameButtons(result.appliedButtons, step.inputs[stopped?.inputIndex ?? step.inputs.length - 1].buttons))
  ) {
    throw new EmulatorError("The stepped observation returned inconsistent applied controller input");
  }
}
export function validateObservation(paths, result, step) {
  validateObservationExecution(result, step);
  validateButtonSet(result.sampledButtons);
  if (result.width !== 160 || result.height !== 144) {
    throw new EmulatorError("The stepped observation must contain native 160×144 framebuffers");
  }
  const sameButtons = (left, right) => [...left].sort().join(",") === [...right].sort().join(",");
  const expected =
    step === undefined
      ? [{ frame: result.startFrame }]
      : sampleFrames(result.startFrame, step.inputs, watchedStop(result, step));
  const count = expected.length;
  if (!Array.isArray(result.samples) || result.samples.length !== count) {
    throw new EmulatorError("The stepped observation did not return the requested bounded samples");
  }
  for (const [index, sample] of result.samples.entries()) {
    if (
      sample === null ||
      typeof sample !== "object" ||
      sample.frame !== expected[index].frame ||
      sample.inputIndex !== expected[index].inputIndex ||
      sample.width !== 160 ||
      sample.height !== 144 ||
      typeof sample.pngBase64 !== "string" ||
      sample.pngBase64.length > Math.ceil(MAX_EMULATOR_SAMPLE_BYTES / 3) * 4 ||
      !/^[A-Za-z0-9+/]*={0,2}$/u.test(sample.pngBase64) ||
      typeof sample.sha256 !== "string" ||
      !/^[0-9a-f]{64}$/u.test(sample.sha256) ||
      typeof sample.rgbaSha256 !== "string" ||
      !/^[0-9a-f]{64}$/u.test(sample.rgbaSha256)
    ) {
      throw new EmulatorError("The stepped observation returned invalid sample metadata");
    }
    validateButtonSet(sample.sampledButtons);
    if (index === count - 1 && !sameButtons(result.sampledButtons, sample.sampledButtons)) {
      throw new EmulatorError("The observation's sampled buttons disagree with its final framebuffer sample");
    }
    if (step !== undefined && !sameButtons(sample.sampledButtons, step.inputs[sample.inputIndex].buttons)) {
      throw new EmulatorError("The sampled framebuffer does not describe the requested controller input");
    }
    const bytes = Buffer.from(sample.pngBase64, "base64");
    if (
      bytes.toString("base64") !== sample.pngBase64 ||
      bytes.length < 24 ||
      bytes.length > MAX_EMULATOR_SAMPLE_BYTES ||
      !bytes.subarray(0, 8).equals(PNG_SIGNATURE) ||
      bytes.readUInt32BE(16) !== 160 ||
      bytes.readUInt32BE(20) !== 144 ||
      createHash("sha256").update(bytes).digest("hex") !== sample.sha256
    ) {
      throw new EmulatorError("The stepped observation failed PNG dimension or SHA-256 verification");
    }
    const decoded = PNG.sync.read(bytes, { checkCRC: true });
    if (createHash("sha256").update(decoded.data).digest("hex") !== sample.rgbaSha256) {
      throw new EmulatorError("The stepped observation failed RGBA framebuffer verification");
    }
    if (sample.path !== undefined) {
      const filename = paths.resolve(sample.path, { existing: true });
      const descriptor = openSync(
        filename,
        constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0),
      );
      try {
        const before = fstatSync(descriptor);
        if (!before.isFile() || before.size > MAX_EMULATOR_SAMPLE_BYTES) {
          throw new EmulatorError("The retained stepped framebuffer exceeds its regular-file byte limit");
        }
        const buffer = Buffer.alloc(bytes.length + 1);
        let count = 0;
        while (count < buffer.length) {
          const read = readSync(descriptor, buffer, count, buffer.length - count, count);
          if (read === 0) break;
          count += read;
        }
        const after = fstatSync(descriptor);
        if (
          count !== bytes.length ||
          !buffer.subarray(0, count).equals(bytes) ||
          before.size !== after.size ||
          before.mtimeMs !== after.mtimeMs ||
          paths.resolve(sample.path, { existing: true }) !== filename
        ) {
          throw new EmulatorError("The retained stepped framebuffer differs from the returned image");
        }
      } finally {
        closeSync(descriptor);
      }
      sample.path = filename;
    }
  }
}
/** What a step that failed ran of its frames (unknown, known in part, completed, or not at all) and what of its
 * images to expect, set on the failure it is reported as: that failure and its execution. */
export function describeStepFailure(error, step, execution) {
  const failure =
    error instanceof EmulatorError
      ? error
      : new EmulatorError(error instanceof Error ? error.message : String(error), { cause: error });
  if (failure.execution?.status === "unknown") {
    execution = { ...failure.execution, requestedFrames: step?.frames };
  } else if (
    error instanceof EmulatorTimelineError &&
    Number.isSafeInteger(error.startFrame) &&
    error.startFrame >= 0 &&
    Number.isSafeInteger(error.frame) &&
    error.frame >= error.startFrame &&
    error.advancedFrames === error.frame - error.startFrame &&
    Number.isSafeInteger(step?.frames) &&
    error.advancedFrames <= step.frames
  ) {
    execution = {
      status: error.advancedFrames === step.frames ? "completed" : "known-partial",
      requestedFrames: step.frames,
      ...(step.inputs.length > 1 && Number.isSafeInteger(error.failedActionIndex)
        ? { failedInputIndex: error.failedActionIndex }
        : {}),
      startFrame: error.startFrame,
      frame: error.frame,
      advancedFrames: error.advancedFrames,
      ...(error.appliedButtons === undefined ? {} : { appliedButtons: error.appliedButtons }),
      ...(error.sampledButtons === undefined ? {} : { sampledButtons: error.sampledButtons }),
      ...(error.recordingSpan === undefined ? {} : { recordingSpan: error.recordingSpan }),
    };
  } else if (failure.execution?.status === "pre-execution-rejected") {
    execution = { status: "pre-execution-rejected", requestedFrames: step?.frames };
  }
  failure.execution = execution;
  failure.imageDelivery = {
    status:
      execution.status === "pre-execution-rejected"
        ? "not-attempted"
        : execution.status === "unknown"
          ? "unavailable"
          : "failed",
    ...(execution.status === "pre-execution-rejected"
      ? {}
      : {
          recovery:
            "Inspect emulator_status and recover images with emulator_observe or emulator_review. Do not repeat input to repair an image response.",
        }),
  };
  return { failure, execution };
}
