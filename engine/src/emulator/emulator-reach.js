import {
  EMULATOR_BUTTONS,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_REACH_BUDGET_MS,
  MAX_EMULATOR_REACH_FRAMES,
  MAX_EMULATOR_REACH_INPUTS,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_WATCH_EVENTS,
} from "./emulator-limits.js";
import { EmulatorError } from "./emulator-errors.js";
import { PlaytestError } from "./playtest-errors.js";

const BUDGETS_MS = { normal: 30_000, extended: MAX_EMULATOR_REACH_BUDGET_MS };

export async function reach(emulator, { goal, avoid, toward, budget = "normal", margins = true }, signal) {
  const compiled = await emulator.reachGoal({ goal, avoid, toward });
  const { service } = emulator;
  const { romSha256, frame } = await service.status();
  const plan = { ...compiled.plan, romSha256, frame, budgetMs: BUDGETS_MS[budget], margins };
  const answer = await search(service, plan, signal);
  if (answer.outcome === "refused") throw new PlaytestError(answer.code, answer.message);
  if (answer.outcome === "scratchFailed") throw new PlaytestError("REACH_SEARCH_FAILED", answer.message);
  const effort = { search: { ms: answer.searchMs, emulatedFrames: answer.emulatedFrames } };
  if (answer.outcome === "notFound")
    return {
      status: "notFound",
      reason: answer.reason,
      frame,
      advancedFrames: 0,
      best: best(answer.best, compiled),
      ...effort,
    };
  const played = await play(service, compiled, plan, answer.inputs, signal);
  return {
    ...played,
    route: { frames: answer.frames, inputs: answer.inputs.length },
    ...(played.status === "reached" && answer.margins
      ? { margins: routeMargins(answer.margins, compiled, frame) }
      : {}),
    ...effort,
  };
}

async function search(service, plan, signal) {
  if (signal.aborted) throw new PlaytestError("EMULATOR_OPERATION_CANCELLED", "The reach was cancelled.");
  const cancel = () => void service.control({ action: "cancel" }).catch(() => undefined);
  signal.addEventListener("abort", cancel, { once: true });
  try {
    const answer = await service.reachPlan(plan);
    if (answer?.outcome === "found" && !playableRoute(answer, plan))
      throw new EmulatorError("The reach's search returned a route it cannot play");
    return answer;
  } finally {
    signal.removeEventListener("abort", cancel);
  }
}

function playableRoute({ inputs, frames }, plan) {
  return (
    Array.isArray(inputs) &&
    inputs.length <= MAX_EMULATOR_REACH_INPUTS &&
    inputs.every(
      ({ buttons, frames: length }) => Number.isSafeInteger(length) && length > 0 && validButtons(buttons),
    ) &&
    frames === totalFrames(inputs) &&
    frames <= (plan.survives ?? MAX_EMULATOR_REACH_FRAMES)
  );
}

function validButtons(buttons) {
  return Array.isArray(buttons) && buttons.every((button) => EMULATOR_BUTTONS.includes(button));
}

function totalFrames(inputs) {
  return inputs.reduce((total, input) => total + input.frames, 0);
}

export function routeSteps(inputs) {
  const steps = [];
  let step = [];
  let frames = 0;
  for (const { buttons, frames: length } of inputs) {
    for (let left = length; left > 0;) {
      if (step.length === MAX_EMULATOR_STEP_INPUTS || frames === MAX_EMULATOR_FRAMES) {
        steps.push(step);
        [step, frames] = [[], 0];
      }
      const part = Math.min(left, MAX_EMULATOR_FRAMES - frames);
      step.push({ buttons, frames: part });
      frames += part;
      left -= part;
    }
  }
  return step.length ? [...steps, step] : steps;
}

async function play(service, compiled, plan, inputs, signal) {
  const end = plan.frame + totalFrames(inputs);
  const played = { start: plan.frame, frame: plan.frame, spans: [], milestones: [], truncated: false };
  const steps = routeSteps(inputs);
  for (const [index, step] of steps.entries()) {
    let result;
    try {
      result = await service.playStep({ inputs: step }, signal, plan.watch);
    } catch (error) {
      confirm(played, error?.execution);
      return outcome("failed", played, stepFailure(error, played, !service.active));
    }
    record(played, result, compiled);
    const diverged = divergence(result, { compiled, plan, end, last: index === steps.length - 1 });
    if (diverged !== undefined) return outcome("diverged", played, { diverged });
  }
  return outcome("reached", played);
}

function record(played, result, compiled) {
  confirm(played, result);
  played.milestones.push(...compiled.milestones(result.watch.events));
  played.truncated ||= result.watch.eventsTruncated === true;
  played.sample = result.samples.at(-1);
}

function confirm(played, { frame, confirmedPrefix, recordingSpan } = {}) {
  played.frame = frame ?? confirmedPrefix?.frame ?? played.frame;
  if (recordingSpan !== undefined) played.spans.push(recordingSpan);
}

function divergence(result, { compiled, plan, end, last }) {
  const stopped = result.watch.stopped;
  if (stopped !== undefined && stopped.stop < plan.avoids)
    return { reason: "avoid", frame: stopped.frame, plannedFrame: end, avoid: compiled.avoid(stopped.stop) };
  if (stopped !== undefined && stopped.frame !== end)
    return { reason: "goalEarly", frame: stopped.frame, plannedFrame: end };
  if (last && stopped === undefined && plan.survives === undefined)
    return { reason: "goalMissed", frame: result.frame, plannedFrame: end };
  return undefined;
}

function stepFailure(error, played, lost) {
  const code = typeof error?.code === "string" ? error.code : "EMULATOR_STEP_FAILED";
  const message = (error instanceof Error ? error.message : String(error)).slice(0, 2_000);
  return {
    failure: { code, error: message },
    ...(error?.execution === undefined ? {} : { execution: error.execution }),
    ...(lost ? { session: lostSession(played.spans.length > 0) } : {}),
  };
}

function lostSession(recorded) {
  return {
    status: "lost",
    recording: recorded ? "interrupted" : "none",
    recovery: recorded
      ? "The recording kept the steps that ran (recordingSpan) and ends interrupted. emulator_run starts a new session."
      : "emulator_run starts a new session.",
  };
}

function outcome(status, { start, frame, spans, milestones, truncated, sample }, details = {}) {
  const cut = milestones.length > MAX_EMULATOR_WATCH_EVENTS;
  const last = milestones.filter((milestone) => milestone.frame === frame);
  return {
    status,
    frame,
    advancedFrames: frame - start,
    ...(spans.length ? { recordingSpan: joinedSpan(spans) } : {}),
    milestones: cut ? [...milestones.slice(0, MAX_EMULATOR_WATCH_EVENTS - last.length), ...last] : milestones,
    ...(cut || truncated ? { milestonesTruncated: true } : {}),
    ...details,
    ...(sample?.frame === frame ? { sample } : {}),
  };
}

function joinedSpan(spans) {
  const { toActionIndex, toFrame, prefixPin } = spans.at(-1);
  return {
    ...spans[0],
    toActionIndex,
    toFrame,
    prefixPin,
    emptyInterval: spans.every((span) => span.emptyInterval),
  };
}

export function best({ scene, frame, player }, compiled) {
  return { ...compiled.scene(scene), frames: frame, ...(player === undefined ? {} : { player }) };
}

export function routeMargins({ survivalRate, trials, complete, narrowestWindow, failures }, compiled, start) {
  return {
    ...(survivalRate === undefined ? {} : { survivalRate }),
    trials,
    complete,
    ...(narrowestWindow === undefined
      ? {}
      : {
          narrowestWindow: {
            frames: narrowestWindow.frames,
            frame: start + narrowestWindow.frame,
            ...compiled.scene(narrowestWindow.scene),
          },
        }),
    failures: failures.map(({ scene, x, y, stop, count }) => ({
      ...compiled.scene(scene),
      ...(x === null ? {} : { x, y }),
      avoid: compiled.avoid(stop),
      count,
    })),
  };
}
